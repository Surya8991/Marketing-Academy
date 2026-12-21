"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ListMusic, Pause, Play, RotateCcw } from "lucide-react";

type NarrationProps = {
  kind: "article" | "lesson";
  src: string;
  seconds: number;
  chapters: { title: string; start: number }[];
};

function clock(seconds: number) {
  const value = Math.floor(seconds);
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}

export default function NarrationPlayer({ kind, src, seconds, chapters }: NarrationProps) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [position, setPosition] = useState(0);
  const [speed, setSpeed] = useState(1);
  const key = "ma_article_audio_" + src;
  const savedAt = useRef(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(key));
      if (saved > 0 && saved < seconds - 2) setPosition(saved);
    } catch { /* Listening also works with storage disabled. */ }
  }, [key, seconds]);

  function remember(time: number) {
    savedAt.current = time;
    try {
      if (time < 1 || time >= seconds - 2) localStorage.removeItem(key);
      else localStorage.setItem(key, String(Math.floor(time)));
    } catch { /* Optional on-device resume. */ }
  }

  async function play(from: number) {
    const audio = player.current;
    if (!audio) return;
    setFailed(false);
    if (audio.error) audio.load();
    try {
      if (Math.abs(audio.currentTime - from) > .01) audio.currentTime = from;
      audio.playbackRate = speed;
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  function toggle() {
    const audio = player.current;
    if (audio && !audio.paused) audio.pause();
    else void play(audio?.ended || position >= seconds ? 0 : position);
  }

  function seek(time: number) {
    const next = Math.max(0, Math.min(time, seconds));
    if (player.current) player.current.currentTime = next;
    setPosition(next);
    remember(next);
  }

  const action = playing ? "Pause narration" : position ? "Resume narration" : `Listen to this ${kind}`;
  const current = chapters.findLastIndex(chapter => chapter.start <= position);
  return (
    <section aria-label={kind === "lesson" ? "Lesson audio" : "Article audio"} className="my-7 rounded-2xl border border-border bg-card px-4 py-3.5 sm:px-5 print:hidden">
      <audio ref={player} src={src} preload="none"
        onPlay={() => setPlaying(true)}
        onPause={event => {
          setPlaying(false);
          remember(event.currentTarget.currentTime);
        }}
        onEnded={() => { setPlaying(false); setPosition(0); remember(0); }}
        onError={() => { setPlaying(false); setFailed(true); }}
        onTimeUpdate={event => {
          const audio = event.currentTarget;
          if (audio.ended) return;
          setPosition(audio.currentTime);
          if (Math.abs(audio.currentTime - savedAt.current) >= 5) remember(audio.currentTime);
        }}
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button type="button" onClick={toggle}
          aria-label={action}
          className="flex items-center gap-3 text-left rounded-full hover:text-accent">
          <span className="grid place-items-center rounded-full bg-accent text-accent-foreground size-11 shrink-0">
            {playing ? <Pause aria-hidden size={17} fill="currentColor" /> : <Play aria-hidden size={17} fill="currentColor" className="ml-0.5" />}
          </span>
          <span className="text-sm font-semibold">
            {action}
            <span className="block text-xs font-normal text-muted-foreground mt-0.5">AI narration · Kokoro</span>
          </span>
        </button>
        <div className="flex items-center gap-2 ml-auto">
          <button type="button" onClick={() => seek(position - 10)} aria-label="Rewind 10 seconds"
            title="Rewind 10 seconds" className="relative grid place-items-center size-10 rounded-full hover:bg-muted">
            <RotateCcw aria-hidden size={24} strokeWidth={1.5} />
            <span aria-hidden className="absolute text-[9px] pt-0.5 font-semibold">10</span>
          </button>
          <select aria-label="Playback speed" className="rounded-lg border border-border bg-card text-sm font-medium px-2 py-2 cursor-pointer"
            value={speed} onChange={event => {
              const rate = Number(event.target.value);
              setSpeed(rate);
              if (player.current) player.current.playbackRate = rate;
            }}>
            {[0.75, 1, 1.25, 1.5, 1.75, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
          </select>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-3 text-xs tabular-nums text-muted-foreground">
        <span>{clock(position)}</span>
        <input type="range" min={0} max={seconds} step={1} value={Math.floor(position)}
          aria-label="Narration position" aria-valuetext={`${clock(position)} of ${clock(seconds)}`}
          className="h-6 flex-1 min-w-0 cursor-pointer accent-[var(--accent)]"
          onChange={event => seek(Number(event.target.value))} />
        <span>{clock(seconds)}</span>
      </div>
      {chapters.length > 1 && (
        <details className="group mt-2 border-t border-border pt-1">
          <summary className="flex items-center gap-2 min-h-10 cursor-pointer text-sm list-none [&::-webkit-details-marker]:hidden">
            <ListMusic aria-hidden size={17} className="shrink-0" />
            <span className="font-semibold">Chapters</span>
            <span className="text-muted-foreground truncate">{chapters[current]?.title}</span>
            <ChevronDown aria-hidden size={16} className="ml-auto shrink-0 group-open:rotate-180" />
          </summary>
          <ol className="space-y-0.5 max-h-80 overflow-y-auto overscroll-contain">
            {chapters.map(({ title, start }, index) => (
              <li key={start}>
                <button type="button" aria-label={`Play ${title} at ${clock(start)}`}
                  aria-current={index === current ? "true" : undefined}
                  className="flex w-full items-baseline gap-3 text-sm text-left rounded-lg px-2 py-2.5 hover:bg-muted aria-current:bg-muted aria-current:font-medium"
                  onClick={() => void play(start)}>
                  <span className="text-xs tabular-nums text-accent">{clock(start)}</span>
                  <span>{title}</span>
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      {failed && <p role="alert" className="text-sm mt-2">Playback failed. Try again or <a className="underline" href={src}>open the MP3</a>.</p>}
      <noscript><a href={src} className="underline">Listen to the MP3</a></noscript>
    </section>
  );
}
