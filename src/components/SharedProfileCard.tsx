import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SharedProfile } from "@/lib/sharing";

export default function SharedProfileCard({ profile }: { profile: SharedProfile }) {
  return (
    <article className="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
      <header className="p-6 sm:p-9 bg-[var(--lav)]">
        <p className="font-data text-xs tracking-wide">Marketing Academy · Learner profile</p>
        <h2 className="mt-6 text-4xl sm:text-5xl font-serif leading-tight [overflow-wrap:anywhere]">{profile.displayName}</h2>
        <p className="mt-2 text-sm font-data break-all">@{profile.username}</p>
      </header>
      <div className="p-6 sm:p-9 space-y-8">
        {profile.skills.length > 0 && (
          <section>
            <h3 className="font-semibold mb-3">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {profile.skills.map(skill => <li key={skill} className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm">{skill}</li>)}
            </ul>
          </section>
        )}
        {profile.projects.length > 0 && (
          <section>
            <h3 className="font-semibold">Practice projects</h3>
            <p className="text-sm mt-1 mb-3 text-[var(--muted-foreground)]">Each link opens the original project brief.</p>
            {profile.projects.map(p => (
              <Link key={p.id} href={"/projects/" + p.category + "/" + p.id}
                className="flex justify-between items-center gap-4 py-4 border-t border-[var(--border)] hover:underline">
                {p.title}<ArrowUpRight size={17} aria-hidden="true" className="shrink-0" />
              </Link>
            ))}
          </section>
        )}
        <p className="text-sm text-[var(--muted-foreground)]">The learner chose this name and self-reported the skills and project completions shown here.</p>
      </div>
    </article>
  );
}
