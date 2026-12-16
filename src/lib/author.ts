// Single source of truth for the site's author/founder.
// Used by the lesson byline + Article Person schema and the /about page, so the
// name and profile links can't drift between them (Rule 18/74).
export const AUTHOR_PROFILES = [
  { label: "Surya8991", url: "https://github.com/Surya8991" },
  { label: "@SURYA_L1998", url: "https://twitter.com/SURYA_L1998" },
  { label: "Portfolio", url: "https://ivy-cave-ef2.notion.site/Surya-L-147e68f554e280e2809fdf88d75dc950" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/surya-l" },
];

export const AUTHOR = {
  name: "Surya Lokesh",
  initials: "SL",
  role: "Founder, Marketing Academy",
  url: "/about", // the byline links here
  sameAs: AUTHOR_PROFILES.map(profile => profile.url),
};
