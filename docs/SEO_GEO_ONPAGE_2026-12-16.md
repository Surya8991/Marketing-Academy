# On-page evidence · 16 December 2026

The local baseline includes the earlier hub changes. It covers all 1,726 original sitemap URLs, comprising 919 prerendered pages from `.next/server/app` and 807 project pages rendered directly with the route’s server component and `generateMetadata`. Project figures exclude repeated layout navigation, header images and footer links. A second pass includes all 26 public track quizzes, bringing the intended indexable set to 1,752.

## P1 · Fixes

| Baseline finding | Files and action | Verification |
|---|---|---|
| 523 document titles exceeded the project’s 60-character target. These included 434 project pages, 86 lessons and three standalone pages. One additional quiz title was long. | [site.ts](../src/lib/site.ts) drops the brand suffix first. For long titles it keeps a substantial topic before the subtitle or shortens at a word boundary. The full heading remains visible. Applied the helper to the formulas sheet, interview index, GEO tool and track quizzes. | Check final document titles including the layout template for length and collisions. |
| The projects index description was 176 characters. | [Projects](../src/app/projects/page.tsx) shares a shorter description across search and social cards. It retains the live project count and free-tool promise. | Compare the description with both social descriptions and confirm a maximum of 160 characters. |
| 1,673 original pages and all 26 quizzes lacked `og:url`. Open Graph and Twitter each had 24 groups of repeated titles. For example, glossary definitions shared titles with lessons, and cheat sheets with interviews. | [pageShare](../src/lib/site.ts) derives both URLs from one path. Separate article and tool templates set their own URL. Topic-specific preview titles distinguish glossary, cheat sheet, comparison, interview and quiz results. The [layout](../src/app/layout.tsx) defers to the generated root image. | Compare every preview URL to its canonical including aliases. Check that all preview titles are distinct across canonical URLs. |
| One original page, `/resources`, had no incoming link. All 26 public track quizzes lacked incoming links in server HTML because the link required a mounted component. | [Footer](../src/components/Footer.tsx), [track lesson list](../src/components/TrackLessonList.tsx) and [sitemap](../src/app/sitemap.ts). Include a visible resources link, server-render the track quiz links and list quiz pages in the sitemap. | Walk server-rendered anchors from the homepage. Require an incoming link from another page for every canonical URL. |
| 834 pages skipped a heading level. All 21 categories and six lessons jumped to a lab or card heading. All 807 projects skipped to H4. | [Category page](../src/app/learn/%5Bcategory%5D/page.tsx) wraps each level badge in H2 above lesson H3s. Check the shared lab, ProjectCard and ToolStack headings in the accessibility changes. | Read H1–H6 elements in DOM order, including collapsed sections. Flag any increase greater than one level. |

## What the baseline already passed

- All 1,726 original pages had a single H1, unique document title and description, matching canonical path, no `noindex`, and a large Twitter card. The additional quizzes each had a single H1. Personalized and account pages are outside this count.
- Across 44,553 same-origin anchor occurrences, every path matched a built route, a rendered project, a public CSV or a generated XML feed. All 11,898 fragments targeting original sitemap pages matched rendered IDs. A breadth-first traversal reached 1,725 canonical pages within four clicks from home. These checks assess local route existence, without testing live response codes or JavaScript-only navigation.
- The 4,880 image occurrences had explicit empty alt text. The 1,838 repeated navigation and footer icons have adjacent brand text. The 3,042 video thumbnails sit beside resource titles within the same links and use sized containers. The generated homepage PNG measured 1,200 × 630. The [card renderer](../src/app/api/og/route.tsx) requests those dimensions for dynamic images. The audit did not download every image variant.

## Verification and P2 follow-up

The two [focused tests](../tests/onpage-seo.test.ts) passed. A metadata pass using updated generators, existing lesson titles, rendered project components and unchanged build metadata found 1,752 distinct document titles within 60 characters and descriptions within 160. All projected preview URLs matched their canonicals, and both sets of social titles were unique.

Direct server renders after the heading changes confirmed one H1 and zero skipped levels across 807 projects and 21 categories. All 26 tracks rendered a link to their quiz before hydration. Use the final production crawl in the main report as the release check.

- [ ] Review automatically shortened titles for wording, especially projects with similar openings. The length targets are internal editorial budgets.
- [ ] Recheck repeated action links with a screen reader. The original HTML contained 803 links named “Open project” and nine named “View details”. ProjectCard and ProjectsClient now add each project title and the new-tab notice to the accessible name.
- [ ] Re-run the link and metadata sweep after adding routes. For prerendered URLs read the generated HTML without script payloads. For on-demand projects use the catalog keys and resolve the title template before comparing lengths and duplicates.
