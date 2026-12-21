"""Local narration for the Academy's Markdown blog. See docs/BLOG_AUDIO_RESEARCH.md."""

import argparse
import hashlib
import json
import re
import shutil
import time
from itertools import groupby
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path("scratch/blog-audio")
VOICE = "af_heart"
MODEL = "kokoro-v1.0.int8.onnx"
RATE = 24000
INTRO_FRAMES = round(RATE * .18)

# In print the quotation marks tell you where the customer's words end.
# Give the questions their own sentences when speaking.
SPOKEN_QUOTES = {
    "“How big is an A5 flyer?” takes a moment to answer.":
        "How big is an A5 flyer? You can answer that in a moment.",
    "“Will the printer cut off the phone number on my flyer?” is a different problem.":
        "But what if they ask, will the printer cut off the phone number on my flyer?",
}


def spoken(line):
    for written, narration_text in SPOKEN_QUOTES.items():
        line = line.replace(written, narration_text)
    line = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", line)
    line = re.sub(r"^[-#> ]+", "", line).replace("**", "").strip()
    line = re.sub(r"^(\d+)\. ", r"Step \1. ", line)
    line = re.sub(r"Days (\d+)–(\d+) · ", r"Days \1 through \2. ", line)
    line = re.sub(r"₹([\d,]+)", lambda m: m[1].replace(",", "") + " rupees", line)
    line = re.sub(r"\b(US|GEO|URL|SEO|HTML|KDD)\b", lambda m: " ".join(m[1]), line)
    line = re.sub(r"\b202([456])\b", r"twenty twenty \1", line)
    for a, b in {
        "’": "'", "“": "", "”": "", " · ": ", ", " — ": ", ", "%": " percent",
        "______": "blank", "URLs": "U R Ls", "JSON-LD": "Jason L D",
        "FAQ": "list of frequently asked questions", "Analytics 101": "Analytics one oh one",
        "December 1,": "December first,", "30-Day": "thirty day", "28-day": "twenty eight day",
        "68,879": "sixty eight thousand eight hundred and seventy nine",
        "10,000": "ten thousand", "8,000": "eight thousand",
    }.items():
        line = line.replace(a, b)
    if re.search(r"[\[\]|<>*#{}]|https?://", line):
        raise ValueError("Review unsupported markup: " + line)
    return line + ("." if line and line[-1] not in ".!?" else "")


def change(before_after):
    before, after = before_after.split(" → ")
    start, end = (int(value.replace(",", "")) for value in (before, after))
    if start == end:
        return f"stayed at {before}"
    return f"{'fell' if end < start else 'rose'} from {before} to {after}"


def day_task(day, task):
    # Keep the day audible while connecting related tasks across the week.
    lead = {
        "2": "On day two", "4": "For day four", "6": "On day six",
        "7": "To wrap up the week on day seven",
        "9": "On day nine", "10": "Then, on day ten",
        "12": "For day twelve", "14": "On day fourteen",
        "16": "On day sixteen", "18": "For day eighteen",
        "20": "On day twenty", "21": "To finish the week on day twenty one",
        "23": "On day twenty three", "24": "Next, on day twenty four",
        "26": "For day twenty six", "28": "On day twenty eight",
        "30": "And finally, on day thirty",
    }.get(day)
    if lead:
        return f"{lead}, {task[0].lower() + task[1:]}"
    return f"Day {day}. {task}"


def table_row(header, cells):
    # Preserve the role of each column instead of reading a stream of numbers.
    expected = 2 if header in ("Day", "What appeared", "Auditor label") else 3
    if len(cells) != expected or not all(cells):
        raise ValueError(f"Review table under {header}: {cells}")
    a, b, *rest = cells
    c = rest[0] if rest else ""
    if header == "Day":
        return day_task(a, b)
    if header.startswith("If the role"):
        return f"If the role asks you to {a.lower()}, show {b[0].lower() + b[1:]}. {c}"
    if header == "Element":
        return f"For the {a.lower()}, the first draft reads, {b.rstrip('.')}. The proposed revision reads, {c}"
    if header == "Group":
        return f"{a}. The customer needs {b.lower()}. {c}"
    if header == "Auditor label":
        return f"{a}. {b}"
    if header == "Query":
        return f"{a}? The customer needs {b.lower()}. {c} could be enough."
    if header == "Page":
        return f"{a}. Clicks {change(b)}. Quote requests {change(c)}."
    raise ValueError("Add spoken wording for " + header)


def table(lines):
    rows = [[v.strip() for v in line.strip("|").split("|")] for line in lines]
    header = rows[0][0]
    if len(rows) < 3 or "---" not in rows[1][0]:
        raise ValueError("Review table under " + header)
    if header == "What appeared":
        labels, counts = zip(*rows[2:], strict=True)
        if labels != ("Name and link", "Name only", "Link only", "Neither", "**Total**"):
            raise ValueError("Review the answer categories before recording")
        both, name, link, neither, total = [int(n.strip("*")) for n in counts]
        if both + name + link + neither != total:
            raise ValueError("Answer counts do not add up")
        yield f"Let's break down those {total} answers. {both} included both the name and the link. {name} gave just the name."
        yield f"Another {link} linked to the shop without naming it. The remaining {neither} did neither."
    else:
        for cells in rows[2:]:
            yield table_row(header, cells)


def describe_flow(match):
    """Read the blog's single-block step diagrams without evaluating MDX."""
    flow = re.fullmatch(
        r'<LessonFlow\s+title="([^"]+)"\s+icon="\w+"\s+blocks=\{\[\s*\{\s*'
        r'steps:\s*\[(.*?)\],\s*symbols:\s*\[[\w", ]*\],\s*'
        r'(?:loopTo:\s*\d+,\s*)?\},\s*\]\}\s*(?:caption="([^"]+)"\s*)?/>',
        match[0], re.DOTALL,
    )
    if not flow:
        raise ValueError("Review the LessonFlow before recording")
    title, rows, caption = flow.groups()
    steps = json.loads("[" + rows.strip().removesuffix(",") + "]")
    lines = [title]
    for action, detail in steps:
        lines.append(f"{action}. {detail}")
    if caption:
        lines.append(caption)
    return "\n".join(lines)


def narration(source):
    meta, body = source.split("};", 1)
    yield spoken(json.loads(meta.split("=", 1)[1] + "}")["title"]), "title"
    # Keep callout text and diagram steps in the current chapter. Only
    # Markdown headings create seek points. Unknown JSX still fails in spoken().
    body = re.sub(r'^<Callout type="tip" title="([^"]+)">\n(.*?)^</Callout>$',
                  r"\1\n\2", body, flags=re.MULTILINE | re.DOTALL)
    body = re.sub(r"^<LessonFlow\s.*?^/>$", describe_flow, body, flags=re.MULTILINE | re.DOTALL)
    for is_table, lines in groupby(body.splitlines(), key=lambda line: line.startswith("|")):
        if is_table:
            for row in table(lines):
                yield spoken(row), "row"
            continue
        for line in lines:
            day = re.fullmatch(r"\*\*Day (\d+)\.\*\* (.+)", line)
            if day:
                yield spoken(day_task(*day.groups())), "row"
                continue
            text = spoken(line)
            if text:
                yield text, "heading" if line.startswith("#") else "body"


def passages(folder, script):
    for i, (line, kind) in enumerate(script):
        speed = .92 if kind in ("title", "heading") else .95
        key = hashlib.sha256(f"{MODEL}/{VOICE}/{speed}/{line}".encode()).hexdigest()[:16]
        following = script[i+1][1] if i+1 < len(script) else "end"
        if following in ("heading", "end"):
            gap = .76
        elif folder.name == "30-day-marketing-roadmap" and kind == "row":
            # Give calculations and longer tasks more breathing room.
            gap = .78 if "percent" in line or len(line.split()) >= 20 else .46
        else:
            gap = .54 if kind in ("title", "heading", "row") else .40
        yield line, kind, speed, folder / (key + ".wav"), round(RATE * gap)


def render(k, path):
    source = path.read_text(encoding="utf-8")
    folder = ROOT / path.stem
    folder.mkdir(exist_ok=True)
    script = list(narration(source))
    (folder / "script.json").write_text(json.dumps(script, indent=1, ensure_ascii=False), encoding="utf-8")
    pieces = [np.zeros(INTRO_FRAMES, dtype=np.float32)]
    for i, (line, _, speed, clip, pause) in enumerate(passages(folder, script)):
        start = time.time()
        if clip.exists():
            samples, rate = sf.read(clip, dtype="float32")
        else:
            samples, rate = k.create(line, voice=VOICE, speed=speed, lang="en-us")
        if rate != RATE or not np.isfinite(samples).all() or len(samples) < RATE * .45:
            raise ValueError(line)
        if not clip.exists():
            sf.write(clip, samples, RATE)
        print(path.stem, i+1, len(script), round(len(samples)/rate, 2), round(time.time()-start, 2), clip.stem, flush=True)
        pieces.extend([samples, np.zeros(pause, dtype=np.float32)])
    wav = ROOT / (path.stem + ".wav")
    sf.write(wav, np.concatenate(pieces), RATE)
    (folder / "source.sha256").write_text(hashlib.sha256(source.encode()).hexdigest())


def chapters(path, frames):
    source = path.read_text(encoding="utf-8")
    headings = iter(re.findall(r"^#{2,6} (.+)$", source, re.MULTILINE))
    timeline = [{"title": "Introduction", "start": 0}]
    offset = INTRO_FRAMES
    for line, kind, _, clip, pause in passages(ROOT / path.stem, list(narration(source))):
        if kind == "heading":
            title = next(headings)
            if spoken(title) != line:
                raise ValueError(f"Check chapter heading: {line}")
            # Start slightly before the first consonant, inside the section gap.
            timeline.append({"title": title, "start": round(offset / RATE - .12, 2)})
        offset += sf.info(clip).frames + pause
    if offset != frames or next(headings, None) is not None:
        raise ValueError(f"Re-render before indexing chapters: {path.stem}")
    return timeline


def publish(path):
    """Install a locally mastered MP3 only when the text and duration match."""
    slug = path.stem
    source_hash = (ROOT / slug / "source.sha256").read_text()
    if hashlib.sha256(path.read_text(encoding="utf-8").encode()).hexdigest() != source_hash:
        raise ValueError(f"Article changed since rendering: {slug}")
    mp3 = ROOT / f"{slug}.mp3"
    wav = ROOT / f"{slug}.wav"
    info = sf.info(mp3)
    if (mp3.stat().st_mtime_ns < wav.stat().st_mtime_ns or info.format != "MP3"
            or abs(info.duration - sf.info(wav).duration) > .25 or info.duration < 1):
        raise ValueError(f"Check the MP3 against the latest WAV: {slug}")
    target = Path("public/audio/blog")
    target.mkdir(parents=True, exist_ok=True)
    index = Path("src/lib/blog-audio.json")
    rows = [row for row in json.loads(index.read_text(encoding="utf-8")) if row["slug"] != slug]
    rows.append({
        "slug": slug, "seconds": round(info.duration),
        "chapters": chapters(path, sf.info(wav).frames),
        "sourceHash": source_hash, "audioHash": hashlib.sha256(mp3.read_bytes()).hexdigest(),
    })
    shutil.copyfile(mp3, target / mp3.name)
    index.write_text(json.dumps(sorted(rows, key=lambda row: row["slug"]), indent=2, ensure_ascii=False) + "\n",
                     encoding="utf-8", newline="\n")
    print(f"Installed {slug}, {info.duration:.2f} seconds")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", nargs="*", help="Article slugs. Defaults to all posts.")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--publish", action="store_true", help="Copy mastered MP3s into public/audio/blog.")
    mode.add_argument("--preview", action="store_true", help="Print the script without running the model.")
    args = parser.parse_args()
    files = sorted(Path("src/content/blog").glob("*.mdx"), key=lambda p: p.stat().st_size)
    if args.slugs:
        files = [file for file in files if file.stem in args.slugs]
        if len(files) != len(set(args.slugs)):
            parser.error("Unknown article slug")
    if args.preview:
        for file in files:
            for line, kind in narration(file.read_text(encoding="utf-8")):
                print(f"[{kind}] {line}")
        raise SystemExit
    if args.publish:
        for file in files:
            publish(file)
        raise SystemExit
    options = ort.SessionOptions()
    options.intra_op_num_threads = 5
    options.inter_op_num_threads = 1
    session = ort.InferenceSession(str(ROOT / MODEL), sess_options=options, providers=["CPUExecutionProvider"])
    engine = Kokoro.from_session(session, str(ROOT / "voices-v1.0.bin"))
    for file in files:
        render(engine, file)
