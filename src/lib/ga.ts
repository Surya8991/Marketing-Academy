type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Sends a GA4 event. Does nothing when GA is not loaded (local, previews, Do Not Track). */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}
