# Audio for Marketing Academy articles

Research and implementation · 16 December 2026

**The five blog articles use local Kokoro narration.** Each reader offers “Listen to this article” below the byline. Playback starts on demand. The reader keeps the article visible and saves playback position on the device. This feature covers the blog only.

## Local workflow

The [generator](../scripts/narrate-blog.py) runs Kokoro on the CPU. After comparing Heart and Emma, we chose American English Heart (`af_heart`) at 0.95 speed for prose and 0.92 for headings. It pauses between paragraphs, reads link labels and turns tables into spoken sentences. No synthesis service, Gemini connection or API key is involved. The model, intermediate clips and scripts stay under ignored `scratch/blog-audio/`. The site serves only the finished MP3s.

From the project root, set up Python 3.12 with [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) once. Download `kokoro-v1.0.int8.onnx` and `voices-v1.0.bin` from the [v1.0 release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) into `scratch/blog-audio/`.

```powershell
uv venv --python 3.12 scratch/blog-audio/.venv
$python = "scratch/blog-audio/.venv/Scripts/python.exe"
uv pip install --python $python kokoro-onnx==0.6.1 soundfile==0.14.0
$post = "measure-ai-search-visibility"
& $python scripts/narrate-blog.py --preview $post
& $python scripts/narrate-blog.py $post
```

1. Review the preview for acronyms, local names, numbers and table meanings. Add handling for new table layouts in `table_row`. The generator supports the current posts’ Markdown conventions. Check new MDX components explicitly.
2. Listen to `scratch/blog-audio/<slug>.wav`. The generator reuses unchanged passages on subsequent runs. Omit the slug to regenerate all articles.
3. Master the WAV locally as a mono 24 kHz, 80 kbps constant bitrate MP3 with the same name in the same folder. Target −16 LUFS integrated and −2 dB true peak. Verify the encoded file, including peaks after compression. With the local FFmpeg skill installed, use its two-pass normalizer and check the result.

```powershell
$tools = "$HOME/.codex/skills/ffmpeg-skill/scripts"
$base = "scratch/blog-audio/$post"
& $python "$tools/probe.py" "$base.wav" --json-brief
& $python "$tools/loudness.py" "$base.wav" -I -16 --tp -2 --sample-rate 24000 --audio-bitrate 80k -o "$base.mp3" --dry-run
& $python "$tools/loudness.py" "$base.wav" -I -16 --tp -2 --sample-rate 24000 --audio-bitrate 80k -o "$base.mp3"
& $python "$tools/check.py" "$base.mp3" --platform custom --lufs -16 --tp -1.5
```

4. Once reviewed, run `& $python scripts/narrate-blog.py --publish $post` to install the file **locally** and update [the index](../src/lib/blog-audio.json). Run `node --import tsx --test tests/blog-audio.test.ts`. Ship the index and corresponding MP3 together. There is no model installation or synthesis step in the Next.js build.

The reader compares the article’s SHA-256 after normalizing line endings. Editing MDX, including metadata, hides old audio until regeneration. The MP3 hash versions the browser URL and saved position. New posts can ship without narration.

### Takeaways and step diagrams

The December 21 refresh covers all five articles. The generator reads the title and bullets of a tip callout and the title, step text and optional caption of a single-block LessonFlow. Icons and layout settings stay silent. Only Markdown headings create chapter markers. Run the preview before recording because unsupported markup stops the generator.

The local masters passed the duration, identity, speech loudness and peak checks. The general delivery checker warns about the lack of embedded subtitles and the 24 kHz sample rate. These files follow the Academy’s mono speech format and the full article remains visible next to the player.

## What the evidence supports

- [The Guardian](https://help.theguardian.com/article/how-can-i-listen-to-articles) puts listening in the article header. [The New York Times](https://thenewyorktimeshelpcenter.helpjuice.com/24318293692180-Articles-Read-by-an-Automated-Voice) describes a play control at the top of both web and app articles. This gives readers a familiar place to look. Neither example establishes the best placement for this audience.
- [The Financial Times product team](https://medium.com/ft-product-technology/5-reasons-why-audio-articles-are-great-for-driving-user-engagement-1a827856bd9a) reported that about 12% of its app users tried article audio. Of those who tried it, 30% listened more regularly. Those percentages describe different groups. They cannot predict plays per visit on an educational website.
- A [2023 meta-analysis of audio-assisted reading](https://files.eric.ed.gov/fulltext/EJ1403866.pdf) found no reliable average comprehension benefit when readers set their own pace. The strongest reason to offer the feature is flexibility for learners who prefer listening or need a break from the screen.
- [Google’s speakable documentation](https://developers.google.com/search/docs/appearance/structured-data/speakable) covers a limited English-language news feature for US Google Home users. There is no basis here for promising higher search rankings or AI citations. Keep the full article and its existing metadata.

## How much audio would we need?

I parsed the [five published MDX posts](../src/content/blog) as Markdown with MDX and table support. Counts include each title, headings, visible body text, link labels and table cells. They exclude metadata exports, link targets and page navigation. The estimate uses 150 words per minute. Actual recordings will vary with pauses, pronunciation and table narration.

| Article | Words | Characters | Tables | Estimated minutes |
|---|---:|---:|---:|---:|
| [30-day roadmap](../src/content/blog/30-day-marketing-roadmap.mdx) | 1,150 | 6,711 | 4 | 7.7 |
| [Marketing portfolio](../src/content/blog/marketing-portfolio-without-experience.mdx) | 953 | 5,631 | 2 | 6.4 |
| [AI search visibility](../src/content/blog/measure-ai-search-visibility.mdx) | 991 | 5,783 | 2 | 6.6 |
| [GEO audit](../src/content/blog/run-a-geo-audit.mdx) | 1,041 | 6,070 | 1 | 6.9 |
| [Zero-click content](../src/content/blog/zero-click-content-strategy.mdx) | 1,055 | 6,196 | 2 | 7.0 |
| **All five** | **5,190** | **30,391** | **11** | **34.6** |

The finished recordings total about **34 minutes 50 seconds**. At 80 kbps mono the five MP3s use about 20.9 MB. A thousand complete plays of an average post would transfer about 4.2 GB before caching. The narrator speaks the information in the tables and adapts quotations for listening, so the recording can differ slightly from the written wording.

The player’s **Chapters** list starts with the introduction and follows the article headings. The generator measures the saved voice clips and pauses to calculate each start time, then checks the total against the WAV. Keep the clips until publishing finishes. Selecting a chapter plays it immediately and keeps the chosen speed. The roadmap varies its day introductions and allows extra time after calculations and longer tasks.

## Best fit with no API bill

The Kokoro-82M [model weights](https://huggingface.co/hexgrad/Kokoro-82M) and [reference code](https://github.com/hexgrad/kokoro) use Apache 2.0. The following comparison records the options considered before implementation.

1. Listen to the [published Heart samples](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/SAMPLES.md) or use the [official demo](https://huggingface.co/spaces/hexgrad/Kokoro-TTS) with public text. Compare American English `af_heart` and British English `bf_emma`. The [voice guide](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) flags rushing with long passages. Generate a few sentences at a time.
2. If Indian English is important, compare Mary and Thoma from [AI4Bharat Indic Parler-TTS](https://huggingface.co/ai4bharat/indic-parler-tts). It explicitly supports Indian English, Hindi, Tamil and Telugu. The Apache 2.0 weights require accepting access conditions and sharing Hugging Face account information. Regional-language audio also needs a reviewed translation.
3. Run the chosen model on the publishing machine after the initial download. Join the reviewed segments and encode one MP3 per article. Serve only the audio to readers. Regenerate changed articles only. No per-character fee or recurring synthesis subscription is needed. Local compute, storage and traffic still count.

Use the same public test passage for both voices, adapted from the [AI search visibility article](../src/content/blog/measure-ai-search-visibility.mdx).

> Imagine you rent bicycles in Bengaluru. Out of 24 answers, nine mentioned your shop, and six cited your website. The mention rate was 37.5%. The citation rate was 25%. Four answers did both. How many answers mentioned or cited the shop? Eleven, or about 46%.

Check Bengaluru, the two percentages, pauses around the question, and whether listeners can explain why the answer is eleven. Then compare a full article for pacing and fatigue. Use [Qwen3-TTS 0.6B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice) as a second English model if the smaller Kokoro voices fall short.

## Hosted options and browser speech

These are estimates in USD for one pass through 30,391 characters before script edits, markup, retakes, taxes or delivery. No samples were generated or quality-ranked.

| Option | Cost for this blog | Practical trade-off |
|---|---|---|
| [Google Cloud Chirp 3 HD](https://cloud.google.com/text-to-speech/pricing) | $0.91 at $30 per million characters | First voice to audition. The published monthly allowance covers one million characters. |
| [Google Neural2](https://cloud.google.com/text-to-speech/pricing) | $0.49 at $16 per million | Same published allowance. Compare clarity on numbers and acronyms. |
| [Google WaveNet](https://cloud.google.com/text-to-speech/pricing) | $0.12 at $4 per million | Four million characters in the published monthly allowance. |
| [ElevenLabs Starter](https://elevenlabs.io/pricing) | $6 monthly at the regular monthly rate, including 30,000 credits | At one credit per character, the baseline exceeds the allowance by 391 credits. A half-credit API model fits. Check the selected model and retakes. |
| [Browser speech synthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices) | No hosted synthesis bill for the Academy | Voice availability depends on the visitor’s device. A fixed recording gives everyone the same reviewed version. |

[Google requires billing](https://cloud.google.com/text-to-speech/pricing) even within its monthly allowances. With sufficient unused allowance, the estimated Google synthesis charge is $0. Audition [Indian English Chirp 3 HD Aoede and Neural2 A](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types) against the same 45-second passage. Choose by listener preference and pronunciation accuracy.

I would avoid building a new pipeline around [edge-tts](https://github.com/rany2/edge-tts), a community client for Edge’s online voice service. [OpenAI’s deprecation notice](https://developers.openai.com/api/docs/deprecations) also schedules the older speech models, including gpt-4o-mini-tts, for shutdown on 6 January 2027. Its [replacement uses a different API workflow](https://developers.openai.com/api/docs/guides/text-to-speech).

## Original pilot design

1. Start with the portfolio article and the AI search visibility article. The first tests conversational guidance. The second tests calculations, local names and percentages. For the portfolio table, a spoken row could read “If the job involves writing landing pages, revise the opening screen and explain which customer question you chose to answer first.” Preserve the numbers and meaning in every row.
2. Generate a reviewed MP3 once per revision. Check the joins and listen through the full result before publication. If using Google instead, every current script exceeds [Google’s 5,000-byte synchronous request limit](https://docs.cloud.google.com/text-to-speech/quotas). Split at paragraph boundaries and count UTF-8 bytes including [pronunciation markup](https://docs.cloud.google.com/text-to-speech/docs/ssml).
3. In the [article reader](../src/app/blog/%5Bslug%5D/page.tsx), place a play button, “Listen to this article”, actual duration and “AI narration” after the byline. On play, reveal pause, seek and speed controls. Keep controls keyboard accessible. Load media on demand and avoid autoplay. See [MDN audio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio) and [W3C audio controls](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html).
4. Keep the complete written article visible and identify the recording as its audio version. If the recording adds information, supply the same information in text. See [W3C prerecorded audio guidance](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html).
5. Store a content hash, voice, script version, audio URL and measured duration. Hide stale audio if its source changes until the new recording passes review. Keep resume position local to the device and key it to the audio version. Never send visitor data to the narrator.

## Decision after the pilot

Review after four weeks, extending the pilot if traffic is too low to interpret. Count eligible article visits, first successful playback per visit, 30 seconds heard, 75% heard, playback errors and clicks into related lessons. Count distinct media time heard so scrubbing to the end cannot register as completion. Compare mobile and desktop separately.

Check whether people keep listening after the first 30 seconds and whether they still reach the lesson links. Ask a few listeners to explain one table in their own words. If starts are healthy but listening drops at a table, revise the narration there. If few readers start despite seeing the control, pause expansion. Use a randomized comparison if a causal estimate of lesson clicks is needed. Listener and reader behavior alone cannot establish that audio caused a difference.
