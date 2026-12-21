# Lesson narration

**Local status on 21 December 2026.** Both queues are paused. Nine recordings are available in both local worktrees, eight SEO lessons and one Fundamentals lesson. The remaining 633 lessons have no local MP3. All 642 library jobs and 38 SEO jobs match their sources. The worker files and models remain in the original workspace. Run the commands there and check the process before trusting an old progress timestamp.

The resumable SEO batch covers only the 38 SEO lessons. Both commands below use `--category seo`. The renderer rejects a queue containing another category and stops when this queue finishes. Earlier recordings and cached clips from other categories stay on disk.

The local worker uses the same American English Kokoro Heart voice as the blog. It runs on the CPU at 0.95 speed for body passages and 0.92 for titles and headings. It needs no API key or network connection after setup. Keep the computer awake during a run. Sleep suspends work. A shutdown or restart requires resuming the queue.

## Check a run

From the Marketing Academy root in PowerShell, read the live counters and any errors.

```powershell
Get-Content -Raw scratch/lesson-audio/progress.json
Get-Content -Raw scratch/lesson-audio/errors.json
```

The progress file shows the worker PID, current lesson, passage, completed count and state. Mastering can take several minutes with the same timestamp. The worker writes `scratch/lesson-audio/report.json` at the end, after checking current source hashes, script hashes, chapter order and MP3 hashes. Confirm that the state is `complete` and that the completed count equals the queue size. An earlier run’s report can remain on disk during a new run.

Individual lesson files live in `public/audio/lessons/<category>/<slug>.mp3` with adjacent JSON metadata. This directory is ignored by Git. Back it up separately if moving machines. The local site can serve it without an external audio service. A remote deployment needs the matching media and metadata available at build time and the same public URLs at runtime. Rebuild a static site after adding recordings.

## Prepare and resume

1. Use the Python 3.12 environment and model files from the [blog setup](BLOG_AUDIO_RESEARCH.md#local-workflow). Use a local FFmpeg installation and the FFmpeg skill. If the skill is outside `$HOME/.codex/skills/ffmpeg-skill`, set `FFMPEG_SKILL_DIR` to its root. The worker calls `probe.py`, `loudness.py` and `check.py` from its scripts directory.
2. With no worker active, prepare a fresh queue after editing lessons or changing the speech rules. To resume an interrupted run with the same queue, skip preparation.

```powershell
node --import tsx scripts/prepare-lesson-audio.mjs --category seo
```

3. Start or resume from the repository root. Choose a fresh log name for each run. A file lock prevents a second renderer using the same queue. To run in the foreground, use `& $python -u scripts/narrate-lessons.py --category seo`.

```powershell
$python = (Resolve-Path 'scratch/blog-audio/.venv/Scripts/python.exe').Path
$log = "scratch/lesson-audio/run-$(Get-Date -Format yyyyMMdd-HHmmss)"
Start-Process -FilePath $python -ArgumentList '-u','scripts/narrate-lessons.py','--category','seo' -WorkingDirectory (Get-Location).Path -WindowStyle Hidden -RedirectStandardOutput "$log.log" -RedirectStandardError "$log-errors.log" -PassThru
```

To pause after the current lesson, create an empty `scratch/lesson-audio/pause` file. Wait for `paused`, then rename that file before restarting. The worker reuses finished recordings and cached speech. A failed lesson gets one retry at the end. Inspect its error and per-lesson script before retrying. To check the queue without rendering, run `& $python scripts/narrate-lessons.py --verify --category seo`. This writes `scratch/lesson-audio/verification.json` and exits nonzero if any recording is missing, stale or invalid.

## How a lesson becomes audio

- `scripts/prepare-lesson-audio.mjs` follows canonical curriculum entries. The 13 cross-listed paths use their source recording, for 642 unique lessons at launch.
- `scripts/lesson-speech.mjs` parses MDX, reads visible link text, turns diagrams and tables into spoken passages and includes case studies. Interactive controls, graded answers, code listings and resource directories stay on the page. Check the spoken wording when adding custom components or formulas.
- `scripts/narrate-lessons.py` saves each lesson's `script.json`, reusable clips and final `check.json` under `scratch/lesson-audio/<category>/<slug>/`. It measures the actual samples before every level-two heading for chapter starts. Bump `RECIPE` when changing the model, synthesis speeds or pauses. New passage text automatically gets its own cache key.
- Mastering targets −16 LUFS and −2 dB true peak. The checker allows peaks up to −1.5 dBTP after MP3 encoding. The checker flags 24 kHz and absent subtitles. This is the model's native sample rate and the written lesson remains alongside the recording. The timeline is stored in JSON.
- `src/lib/lesson-audio.ts` checks source freshness before showing `src/components/NarrationPlayer.tsx`. Skipping a recording keeps the lesson readable. The player requests audio only when the listener starts playback, including by selecting a chapter.

Automated checks validate the files. Listen to samples of new formats, names, formulas and examples for pronunciation and meaning. For the full run, allow several days of CPU time and roughly 40 GB for the clip cache and MP3s. Actual usage depends on the lesson text and number of retakes.
