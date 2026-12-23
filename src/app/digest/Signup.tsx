"use client";

import { useActionState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { subscribe } from "./actions";

export default function Signup() {
  const path = usePathname();
  // Offer email only on the hub and article pages, never on topic archives.
  if (!/^\/blog(?:\/[^/]+)?$/.test(path)) return null;
  return (
    <div className={path === "/blog" ? "mx-auto max-w-6xl px-5 pb-16 sm:px-8" : "mx-auto max-w-3xl px-5 pb-16 sm:px-8"}>
      <SignupForm key={path} />
    </div>
  );
}

function SignupForm() {
  const [state, submit, pending] = useActionState(subscribe, "");
  return (
    <section aria-labelledby="digest-heading" className="rounded-2xl bg-[var(--lav)] p-6 sm:p-9">
      <div className="flex items-center gap-2 text-xs font-data">
        <Mail size={17} aria-hidden="true" /> Weekly digest
      </div>
      <h2 id="digest-heading" className="mt-4 font-serif text-3xl sm:text-4xl text-balance">A marketing challenge every Monday</h2>
      <p className="mt-3 max-w-xl leading-relaxed">Get one guide, three short lessons, a tool and a tip to help you try it. No account needed.</p>
      {state === "submitted" ? (
        <div role="status" className="mt-5 max-w-xl">
          <p className="font-semibold">Check your inbox</p>
          <p className="mt-1 text-sm">If you’re new, confirm your email within 24 hours. Already confirmed? You’re all set. If nothing arrives, check spam or try again in 30 minutes.</p>
        </div>
      ) : (
        <form action={submit} className="mt-6 max-w-xl">
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="flex-1 min-w-0">
              <span className="sr-only">Email for the weekly digest</span>
              <input name="email" type="email" autoComplete="email" placeholder="Your email address" required maxLength={254}
                className="w-full bg-[var(--card)] px-4 py-3 rounded-lg border border-[var(--border)]" />
            </label>
            <button disabled={pending} className="bg-[var(--accent)] text-[var(--accent-foreground)] rounded-lg text-sm font-medium px-5 py-3 disabled:opacity-60">
              {pending ? "Requesting…" : "Get the weekly digest"}
            </button>
          </div>
          <p className="mt-3 text-sm">We’ll send a confirmation link first. Unsubscribe from any issue. See the{" "}
            <Link href="/privacy" className="underline underline-offset-4">privacy page</Link>.
          </p>
          {state && <p role="alert" className="mt-3 text-sm font-medium">
            {state === "invalid" ? "Please enter a valid email address."
              : state === "limited" ? "Too many requests. Please try again in 15 minutes."
              : "Signups are temporarily unavailable. Please try again later."}
          </p>}
        </form>
      )}
    </section>
  );
}
