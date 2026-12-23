import type { Metadata } from "next";
import Link from "next/link";
import { HubBreadcrumb } from "@/components/JsonLd";
import PageMasthead from "@/components/PageMasthead";
import { AUTHOR, AUTHOR_PROFILES } from "@/lib/author";
import { pageShare } from "@/lib/site";

const title = "Privacy";
const linkedIn = AUTHOR_PROFILES.find(profile => profile.label === "LinkedIn")!.url;

export const metadata: Metadata = {
  title,
  ...pageShare(
    "/privacy",
    "What Marketing Academy stores in your browser and account, how it uses email and Google Analytics, and how to export or delete your data.",
    title,
  ),
};

export default function Privacy() {
  return (
    <>
      <HubBreadcrumb name={title} path="/privacy" />
      <PageMasthead left="Marketing Academy · Privacy" right="Your data and controls" />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h1 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.1] text-balance">
          {title}
        </h1>
        <p className="mt-6 mb-10 text-lg leading-relaxed text-muted-foreground">
          You can use every lesson without an account. This page explains what the site stores,
          who handles it for us and how to remove it.
        </p>
        <div className="prose prose-slate max-w-none">
          <p>Last updated: 23 December 2026.</p>

          <h2>Without an account</h2>
          <p>
            Your progress, quiz results, bookmarks, notes, XP and settings are kept in your browser’s
            local storage on your device. We don’t receive a copy, though analytics records
            some learning events, described below.
          </p>

          <h2>With an account</h2>
          <p>
            You sign in with a link sent to your email address. We store your email address,
            sign-in sessions, email preferences and a synced copy of your progress data.
          </p>
          <p>
            The synced copy includes your lesson notes and any name, role or goal you enter in Settings.
          </p>

          <h2>Shared profile</h2>
          <p>
            Nothing is public unless you publish a profile. The public page shows the handle, display name,
            projects and skills you chose, and you can make it private again at any time.
          </p>

          <h2>GEO audit tool</h2>
          <p>
            This tool needs an account. We fetch the page you submit, then send its address and text to
            Google’s Gemini API to score it.
          </p>
          <p>
            We keep a counter of recent attempts for each account to limit use. We don’t store the
            address or the page text.
          </p>

          <h2>Weekly digest without an account</h2>
          <p>
            If you subscribe as a guest, we store your email address and the dates needed to run the
            subscription. We delete that record when you unsubscribe.
          </p>
          <p>
            A confirmation link expires after a day. Requests that were never confirmed are deleted
            in the next weekly run after that.
          </p>

          <h2>Email</h2>
          <p>
            Account holders get sign-in links, a welcome message and a confirmation if they delete their account.
            Mail is sent through Gmail.
          </p>
          <p>
            Streak reminders, resume-learning nudges and the account weekly digest are off by default.
            You turn them on in Settings, and every one has an unsubscribe link.
          </p>

          <h2>Analytics</h2>
          <p>
            We use Google Analytics 4 on academy.suryalokesh.com. It isn’t loaded if your browser sends
            Do Not Track.
          </p>
          <p>
            It records page views and a few learning events: lesson viewed, lesson completed, quiz passed,
            project completed and sign-in link sent. It also measures scrolls, outbound clicks,
            site searches and file downloads.
          </p>
          <p>
            Visitors in the EEA, the UK and Switzerland get no analytics cookies, but Google Analytics still
            receives usage data without them. Advertising storage and ad personalisation are switched
            off for everyone.
          </p>

          <h2>Cookies and offline copies</h2>
          <p>
            We use cookies to sign you in securely and keep you signed in. Google Analytics sets its own
            cookies, except where described above.
          </p>
          <p>
            A service worker also saves pages in your browser so the site loads faster and works offline.
          </p>

          <h2>Who processes data for us</h2>
          <ul>
            <li>Vercel hosts the site.</li>
            <li>Turso hosts the database.</li>
            <li>Google provides Gmail for sending mail, Analytics, and Gemini for the GEO audit tool.</li>
          </ul>

          <h2>Your controls</h2>
          <p>
            In <Link href="/settings">Settings</Link> you can export, import or reset the progress saved
            in your browser. If you’re signed in, you can also change your email preferences there.
          </p>
          <p>
            Settings links to your account page, where you can sign out other sessions or delete your account.
            Deleting it removes your account, sessions, synced progress and shared profile from our database.
          </p>
          <p>
            Deleting an account doesn’t clear the copy in your browser. Clear your browser’s site data
            to remove that, with or without an account.
          </p>

          <h2>Contact</h2>
          <p>
            For questions or deletion requests, message {AUTHOR.name} on
            {" "}<a href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a> or open an issue on
            {" "}<a href="https://github.com/Surya8991/Marketing-Academy/issues" target="_blank" rel="noopener noreferrer">GitHub</a>.
            GitHub issues are public, so leave personal details out of them.
          </p>
        </div>
      </article>
    </>
  );
}
