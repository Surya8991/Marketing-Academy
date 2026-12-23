"use client";

import { useEffect } from "react";
import Script from "next/script";
import { LESSON_TOGGLE_EVENT, PROJECT_TOGGLE_EVENT, QUIZ_PASSED_EVENT } from "@/lib/events";
import { trackEvent } from "@/lib/ga";

const GA_ID = "G-PGPG9TJV78";
const LIVE_HOST = "academy.suryalokesh.com";

/**
 * GA4 loads only on the live domain, so localhost and Vercel previews never
 * reach the reports, and it honours Do Not Track like PostHog does.
 *
 * Consent mode: no analytics cookies for visitors in the EEA, UK and
 * Switzerland (no cookie banner here); ad storage is off everywhere.
 * Page views on client-side navigation, scrolls, outbound clicks, site search
 * and file downloads come from GA4 enhanced measurement, not from this file.
 */
const snippet = `
if (location.hostname === '${LIVE_HOST}' && navigator.doNotTrack !== '1') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'] });
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
  document.head.appendChild(s);
}`;

export default function GoogleAnalytics() {
  useEffect(() => {
    const onLesson = (e: Event) => {
      const { id, done } = (e as CustomEvent<{ id: string; done: boolean }>).detail ?? {};
      if (done && id) trackEvent("lesson_complete", { lesson_id: id });
    };
    const onQuiz = (e: Event) => {
      const { id } = (e as CustomEvent<{ id: string }>).detail ?? {};
      if (id) trackEvent("quiz_pass", { lesson_id: id });
    };
    const onProject = (e: Event) => {
      const { id, done, kind } = (e as CustomEvent<{ id: string; done: boolean; kind: string }>).detail ?? {};
      if (done && kind === "project" && id) trackEvent("project_complete", { project_id: id });
    };
    window.addEventListener(LESSON_TOGGLE_EVENT, onLesson);
    window.addEventListener(QUIZ_PASSED_EVENT, onQuiz);
    window.addEventListener(PROJECT_TOGGLE_EVENT, onProject);
    return () => {
      window.removeEventListener(LESSON_TOGGLE_EVENT, onLesson);
      window.removeEventListener(QUIZ_PASSED_EVENT, onQuiz);
      window.removeEventListener(PROJECT_TOGGLE_EVENT, onProject);
    };
  }, []);

  return <Script id="ga4" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: snippet }} />;
}
