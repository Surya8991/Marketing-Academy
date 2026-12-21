"""Offline Kokoro queue. Run from the repository root after prepare-lesson-audio.mjs."""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import traceback
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path("scratch/lesson-audio")
MODEL = Path("scratch/blog-audio/kokoro-v1.0.int8.onnx")
VOICES = MODEL.with_name("voices-v1.0.bin")
TOOLS = Path(os.getenv("FFMPEG_SKILL_DIR", Path.home() / ".codex/skills/ffmpeg-skill")) / "scripts"
PUBLIC = Path("public/audio/lessons")
RATE = 24000
VOICE = "af_heart"
RECIPE = "heart-v1"
FLAGS = getattr(subprocess, "CREATE_NO_WINDOW", 0)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    # A Windows reader may briefly hold the previous progress file open.
    for attempt in range(5):
        try:
            os.replace(tmp, path)
            break
        except PermissionError:
            if attempt == 4:
                raise
            time.sleep(.2)


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def make_engine():
    options = ort.SessionOptions()
    options.intra_op_num_threads = 5
    options.inter_op_num_threads = 1
    options.add_session_config_entry("session.intra_op.allow_spinning", "0")
    session = ort.InferenceSession(str(MODEL), sess_options=options, providers=["CPUExecutionProvider"])
    return Kokoro.from_session(session, str(VOICES))


def tool(name, *args):
    proc = subprocess.run([sys.executable, TOOLS / (name + ".py"), *args], capture_output=True,
                          creationflags=FLAGS, timeout=1900)
    if proc.returncode:
        raise RuntimeError(f"{name}: {proc.stderr[-600:]!r} {proc.stdout[-500:]!r}")
    return json.loads(proc.stdout)


def master(folder, wav):
    mp3 = folder / "lesson.mp3"
    probe = tool("probe", wav, "--json-brief")
    args = [wav, "-I", "-16", "--tp", "-2", "--sample-rate", "24000", "--audio-bitrate",
            "80k", "-o", mp3, "--overwrite"]
    plan = tool("loudness", *args, "--dry-run", "--json")
    if not plan["dry_run"] or probe["duration"] < 10:
        raise ValueError("Invalid mastering plan")
    result = tool("loudness", *args, "--json-brief")
    identity = result["output_identity"]
    check = tool("check", mp3, "--platform", "custom", "--lufs", "-16", "--tp", "-1.5",
                 "--expect-identity", f"{identity['size']}:{identity['mtime_ns']}", "--json-brief")
    write(folder / "check.json", check)
    info = sf.info(mp3)
    if (not check["ok"] or info.samplerate != RATE or info.channels != 1 or info.format != "MP3"
            or abs(info.duration - sf.info(wav).duration) > .25):
        raise RuntimeError("Failed final audio check. See " + str(folder / "check.json"))
    return mp3, info.duration


def speech(engine, passage, cache):
    text = passage["text"]
    speed = .92 if passage["kind"] in ("title", "heading") else .95
    digest = sha(f"{RECIPE}/{VOICE}/{speed}/{text}".encode())
    clip = cache / (digest[:24] + ".wav")
    if clip.exists():
        try:
            samples, rate = sf.read(clip, dtype="float32")
            if rate == RATE and len(samples) >= RATE * .15:
                return samples
        except sf.LibsndfileError:
            pass
    for pace in [speed, .90]:
        samples, rate = engine.create(text, voice=VOICE, speed=pace, lang="en-us")
        if (rate == RATE and len(samples) > RATE * max(.15, len(text.split()) / 9)
                and np.isfinite(samples).all() and np.max(np.abs(samples)) > .01):
            tmp = clip.with_suffix(".part")
            sf.write(tmp, samples, RATE, format="WAV", subtype="FLOAT")
            os.replace(tmp, clip)
            return samples
    raise ValueError("Incomplete passage: " + text[:150])


def valid_source(job):
    path = Path("src/content") / (job["key"] + ".mdx")
    return sha(path.read_text(encoding="utf-8").encode()) == job["sourceHash"]


def signature(job):
    return sha((RECIPE + json.dumps(job["script"], sort_keys=True)).encode())


def current(job):
    meta = PUBLIC / (job["key"] + ".json")
    if not meta.exists():
        return False
    data = load(meta)
    audio = meta.with_suffix(".mp3")
    chapters = data["chapters"]
    starts = [ch["start"] for ch in chapters]
    return (data["sourceHash"] == job["sourceHash"] and data["scriptHash"] == signature(job)
            and [p["chapter"] for p in job["script"] if "chapter" in p] == [ch["title"] for ch in chapters]
            and starts and starts[0] == 0 and sorted(set(starts)) == starts and starts[-1] < data["seconds"]
            and audio.exists() and data["audioHash"] == sha(audio.read_bytes()))


def generate(engine, job, status):
    key = job["key"]
    folder = ROOT / key
    cache = folder / "clips"
    cache.mkdir(parents=True, exist_ok=True)
    script = job["script"]
    write(folder / "script.json", script)
    chapters = []
    wav = folder / "lesson.wav"
    with sf.SoundFile(wav, "w", RATE, 1, subtype="FLOAT") as output:
        output.write(np.zeros(round(.18 * RATE)))
        for i, part in enumerate(script):
            status("speaking", passage=i+1, passages=len(script))
            if "chapter" in part:
                start = round(output.tell()/RATE - .12, 2) if i else 0
                chapters.append({"title": part["chapter"], "start": start})
            output.write(speech(engine, part, cache))
            if i+1 == len(script) or script[i+1]["kind"] == "heading":
                gap = .76
            elif part["kind"] != "body":
                gap = .54
            elif part["text"].endswith("?"):
                gap = .52
            else:
                gap = .40
            output.write(np.zeros(round(gap * RATE)))
    status("mastering")
    mp3, duration = master(folder, wav)
    if not valid_source(job):
        raise ValueError("Source changed before publication")
    dest = PUBLIC / (key + ".mp3")
    dest.parent.mkdir(parents=True, exist_ok=True)
    meta = {"seconds": round(duration), "chapters": chapters, "sourceHash": job["sourceHash"],
            "scriptHash": signature(job), "audioHash": sha(mp3.read_bytes())}
    # A single filesystem rename makes the complete media available before its index.
    os.replace(mp3, dest)
    write(dest.with_suffix(".json"), meta)
    # Retain per-passage cache for edits, not the duplicate assembled WAV.
    wav.unlink()
    return duration


def run(jobs, verify, category):
    started = time.time()
    done, errors = [], {}
    engine = None
    def status(state, **extra):
        write(ROOT / "progress.json", {"pid": os.getpid(), "category": category, "state": state, "started": started,
            "updated": time.time(), "total": len(jobs), "completed": len(done),
            "failed": len(errors), "current": key, **extra})
    pending = list(jobs)
    for job in pending:
        key = job["key"]
        if not re.fullmatch(r"[a-z0-9-]+/[a-z0-9-]+", key):
            raise ValueError("Unexpected lesson id")
        try:
            if not valid_source(job):
                raise ValueError("Stale script. Rebuild queue before resuming.")
            if current(job):
                done.append(key)
                continue
            if verify:
                errors[key] = "Recording missing or out of date"
                continue
            if shutil.disk_usage(ROOT).free < 5 * 1024**3:
                raise SystemExit("Insufficient space. Free disk space and resume.")
            if engine is None:
                status("loading model")
                engine = make_engine()
            duration = generate(engine, job, status)
            done.append(key)
            print(time.ctime(), key, round(duration, 2), "seconds", len(done), "/", len(jobs), flush=True)
        except Exception as exc:
            if not verify and key not in errors:
                # One retry after the rest of the queue, using the passage cache.
                pending.append(job)
            errors[key] = str(exc)
            traceback.print_exc()
            write(ROOT / "errors.json", errors)
        if not verify:
            if key in done and key in errors:
                del errors[key]
                write(ROOT / "errors.json", errors)
            status("between lessons")
            if (ROOT / "pause").exists():
                status("paused")
                return
    if not verify:
        status("verifying")
        for job in jobs:
            key = job["key"]
            if key not in done:
                continue
            try:
                if not valid_source(job) or not current(job):
                    raise ValueError("Source, chapters or MP3 changed during the run")
            except Exception as exc:
                errors[key] = str(exc)
                done.remove(key)
        write(ROOT / "errors.json", errors)
    report = {"category": category, "completed": done, "errors": errors, "total": len(jobs)}
    write(ROOT / ("verification.json" if verify else "report.json"), report)
    if not verify:
        key = None
        status("needs review" if errors else "complete")
    print("Verified",len(done),"of",len(jobs), "Failures:",len(errors),flush=True)
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--verify", action="store_true")
    cli.add_argument("--category", help="Refuse to run if the queue contains any other category.")
    options = cli.parse_args()
    queue = load(ROOT / "queue.json")
    if not queue or len(set(job["key"] for job in queue)) != len(queue):
        raise ValueError("Empty or duplicate queue")
    categories = {job["key"].split("/")[0] for job in queue}
    if options.category is not None and categories != {options.category}:
        cli.error("Queue does not match the requested category. Prepare it with --category first.")
    if not options.verify:
        if not all((TOOLS / f"{name}.py").is_file() for name in ("probe", "loudness", "check")):
            raise SystemExit("Missing local mastering tools. Set FFMPEG_SKILL_DIR.")
        lock = (ROOT / "worker.lock").open("a+b")
        if os.name == "nt":
            import msvcrt
            msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        write(ROOT / "errors.json", {})
    run(queue, options.verify, next(iter(categories)) if len(categories) == 1 else "all")
