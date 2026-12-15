"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import SharedProfileCard from "@/components/SharedProfileCard";
import { MAX_PICKS, projectSelection, type PracticeProject, type ProfileSelection } from "@/lib/sharing";
import type { ownerProfile } from "@/server/sharing";
import { changeSharing } from "./actions";

const button = "inline-flex justify-center items-center rounded-full px-5 py-3 text-sm font-medium border border-[var(--border)] hover:border-[var(--accent)] disabled:opacity-50";
const primary = button + " bg-[var(--accent)] text-[var(--accent-foreground)]";
const field = "block mt-2 w-full px-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg font-normal";
const muted = "text-sm text-[var(--muted-foreground)]";

function SharingLinks({ username }: { username: string }) {
  const [message, setMessage] = useState("");
  const path = "/u/" + username;
  // A profile link should stay on the host where the owner published it.
  const url = () => new URL(path, window.location.origin).href;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setMessage("Link copied.");
    } catch {
      setMessage("Copy this link manually: " + url());
    }
  }
  return (
    <div className="space-y-3">
      <a className="underline underline-offset-4 break-all" target="_blank" rel="noopener noreferrer" href={path}>View public profile · {path}</a>
      <div className="flex gap-2 flex-wrap">
        <button type="button" className={button} onClick={copy}>Copy link</button>
        {[
          ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
          ["WhatsApp", "https://wa.me/?text="],
        ].map(([name, base]) => (
          <button type="button" key={name} className={button}
            onClick={() => window.open(base + encodeURIComponent(url()), "_blank", "noopener,noreferrer")}>
            {name}
          </button>
        ))}
      </div>
      <p role="status" className={muted + " break-all"}>{message}</p>
    </div>
  );
}

function Choices({ legend, choices, picked, onPick }: {
  legend: string;
  choices: { value: string; label: string }[];
  picked: string[];
  onPick: (ids: string[]) => void;
}) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend} <span className={muted}>({picked.length}/{MAX_PICKS})</span></legend>
      <div className="mt-3 grid sm:grid-cols-2 max-h-72 overflow-y-auto gap-x-6 border-y border-[var(--border)]">
        {choices.map(({ value, label }) => {
          const checked = picked.includes(value);
          return (
            <label key={value} className="flex items-start gap-3 px-1 py-3 text-sm has-disabled:opacity-50">
              <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
                checked={checked} disabled={!checked && picked.length >= MAX_PICKS}
                onChange={() => onPick(checked ? picked.filter(id => id !== value) : [...picked, value])} />
              {label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

type Props = {
  editor: string;
  profile: Awaited<ReturnType<typeof ownerProfile>>;
  projects: PracticeProject[];
  skills: string[];
};

export default function SharingEditor({ editor, profile, projects, skills }: Props) {
  const saved = profile?.selection;
  const [draft, setDraft] = useState<ProfileSelection>({
    username: profile?.username ?? "",
    displayName: saved?.displayName ?? "",
    projects: saved?.projects.filter(id => projects.some(p => p.id === id)) ?? [],
    skills: saved?.skills ?? [],
  });
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const focusTarget = useRef<HTMLHeadingElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const editing = useRef(false);
  const live = profile?.published;
  useEffect(() => {
    if (editing.current) focusTarget.current?.focus();
  }, [preview]);
  useEffect(() => {
    if (profile) status.current?.focus();
  }, [profile]);
  function save(data: ProfileSelection | null) {
    setError("");
    start(async () => {
      try {
        const problem = await changeSharing(editor, profile?.revision ?? null, data);
        if (problem) setError(problem);
      } catch {
        setError("Could not confirm the change. Reload to check your current sharing settings.");
      }
    });
  }

  return (
    <div className="max-w-3xl mx-auto py-10 sm:py-16 px-5 space-y-8">
      <Link href="/profile" className="text-sm text-[var(--accent)] hover:underline">← My profile</Link>
      <header>
        <h1 className="font-serif text-4xl sm:text-5xl mt-6 mb-3">Profile sharing</h1>
        <p>Your dashboard stays private. You decide which name, projects and skills appear on a separate page.</p>
      </header>
      <section className="p-5 rounded-xl border border-[var(--border)] bg-[var(--card)] space-y-3">
        <h2 ref={status} tabIndex={-1} className="font-semibold scroll-mt-24 focus:outline-none">{live ? "Your shared page is public" : "Your profile is private"}</h2>
        {live ? (
          <>
            <p className={muted}>Anyone with the link can see the published version. Changes stay on this device until you publish again.</p>
            <SharingLinks username={profile.username} />
            <button type="button" className={button} disabled={pending} onClick={() => save(null)}>Make private</button>
          </>
        ) : (
          <p className={muted}>{profile ? "Your link is inactive. Publishing again will reopen the same address." : "Only you can see your preview. Nothing is shared automatically."}</p>
        )}
      </section>
      {preview ? (
        <div className="space-y-5">
          <h2 ref={focusTarget} tabIndex={-1} className="font-serif text-3xl scroll-mt-24 focus:outline-none">Preview</h2>
          <SharedProfileCard profile={projectSelection(draft, projects)} />
          <p className={muted}>Anyone with the link can view this page and save a copy. Making it private later stops new visits. Your address stays reserved for this account.</p>
          <div className="flex gap-3 flex-wrap">
            <button className={button} disabled={pending} onClick={() => { setPreview(false); setError(""); }}>Back to editing</button>
            <button className={primary} disabled={pending} onClick={() => save(draft)}>
              {live ? "Publish changes" : "Publish profile"}
            </button>
          </div>
        </div>
      ) : (
        <form className="space-y-7" onSubmit={e => {
          e.preventDefault();
          if (!draft.projects.length && !draft.skills.length) {
            setError("Choose at least one skill or completed project to preview.");
            return;
          }
          setError("");
          editing.current = true;
          setDraft({ ...draft, displayName: draft.displayName.trim() });
          setPreview(true);
        }}>
          <h2 ref={focusTarget} tabIndex={-1} className="font-serif text-3xl scroll-mt-24 focus:outline-none">Choose what to share</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="font-medium">Display name
              <input required maxLength={60} autoComplete="off" pattern="[\p{L}\p{N}][\p{L}\p{M}\p{N} .’'\-]*"
                title="Start with a letter or number. You can also use spaces, periods, apostrophes and hyphens."
                className={field} value={draft.displayName} onChange={e => setDraft({ ...draft, displayName: e.target.value })} />
              <span className={muted}>A nickname is fine.</span>
            </label>
            <label className="font-medium">Public address
              <input required minLength={3} maxLength={32} pattern="[a-z0-9]+(-[a-z0-9]+)*"
                readOnly={!!profile} className={field} placeholder="your-handle" autoComplete="off"
                value={draft.username} onChange={e => setDraft({ ...draft, username: e.target.value.toLowerCase() })} />
              <span className={muted + " break-all"}>/u/{draft.username || "your-handle"} · {profile ? "Reserved for you" : "3–32 lowercase letters, digits or hyphens. Fixed after publication."}</span>
            </label>
          </div>
          {projects.length ? (
            <Choices legend="Completed practice projects" choices={projects.map(p => ({ value: p.id, label: p.title }))}
              picked={draft.projects} onPick={ids => setDraft({ ...draft, projects: ids })} />
          ) : (
            <p className={muted}>No synced projects yet. Complete a <Link href="/projects" className="underline">practice project</Link> and reload after sync, or start with skills.</p>
          )}
          <Choices legend="Skills" choices={skills.map(value => ({ value, label: value }))}
            picked={draft.skills} onPick={ids => setDraft({ ...draft, skills: ids })} />
          <button className={primary} disabled={pending} type="submit">Preview profile</button>
        </form>
      )}
      {error && <p role="alert" className="text-[var(--danger)]">{error}</p>}
    </div>
  );
}
