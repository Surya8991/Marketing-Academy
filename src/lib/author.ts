// Single source of truth for the site's author/founder.
// Used by the lesson byline + Article Person schema and the /about page, so the
// name and profile links can't drift between them (Rule 18/74).
export const AUTHOR = {
  name: "Surya Lokesh",
  initials: "SL",
  role: "Founder, Marketing Academy",
  url: "/about", // the byline links here
  sameAs: [
    "https://github.com/Surya8991",
    "https://twitter.com/SURYA_L1998",
    "https://ivy-cave-ef2.notion.site/Surya-L-147e68f554e280e2809fdf88d75dc950",
  ],
};
