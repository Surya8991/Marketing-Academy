import type { Metadata } from "next";
import Link from "next/link";
import ConfirmDigest from "./ConfirmDigest";

export const metadata: Metadata = {
  title: "Confirm your weekly digest",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ConfirmPage() {
  return (
    <div className="max-w-xl mx-auto px-5 py-16 sm:py-24">
      <p className="font-data text-sm">Marketing Academy · Weekly digest</p>
      <ConfirmDigest />
      <Link className="inline-block mt-8 text-[var(--accent)] underline" href="/blog">Browse all articles</Link>
    </div>
  );
}
