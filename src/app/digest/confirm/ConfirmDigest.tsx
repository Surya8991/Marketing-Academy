"use client";

import { useActionState, useEffect, useState } from "react";
import { confirm } from "../actions";

export default function ConfirmDigest() {
  const [state, submit, pending] = useActionState(confirm, "");
  const [token, setToken] = useState<string>();
  useEffect(() => {
    // The token stays in the fragment until an explicit POST. Email link
    // previews and ordinary GETs cannot confirm a subscription.
    setToken(window.location.hash.slice(1));
  }, []);
  const title = "mt-5 mb-4 font-serif text-4xl sm:text-5xl";
  if (state === "confirmed") return (
    <div role="status">
      <h1 className={title}>You’re subscribed</h1>
      <p>Look for the next Monday digest in your inbox. You can unsubscribe from any issue.</p>
    </div>
  );
  if (state === "invalid" || token === "") return (
    <div role="status">
      <h1 className={title}>This link is no longer valid</h1>
      <p>Links expire after 24 hours and work once. If you haven’t confirmed yet, request a fresh link on the blog.</p>
    </div>
  );
  return (
    <form action={submit}>
      <h1 className={title}>Confirm your subscription</h1>
      <p>Receive one marketing guide, three lessons and a practice challenge every Monday. You can unsubscribe at any time.</p>
      <input type="hidden" name="token" value={token ?? ""} />
      <button className="mt-6 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] font-medium disabled:opacity-60"
        disabled={!token || pending}>{pending ? "Confirming…" : "Confirm subscription"}</button>
      {state && <p role="alert" className="mt-4">Confirmation is temporarily unavailable. Please try again later.</p>}
    </form>
  );
}
