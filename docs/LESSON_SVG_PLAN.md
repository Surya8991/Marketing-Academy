# Responsive SVG plan for lesson diagrams

**Goal** — A learner can follow every diagram in the lesson column at normal zoom, including on a 320 px phone. Start with the [Crawl → Index → Rank illustration](../src/components/SearchStages.tsx) and its [responsive layout](../src/components/SearchStages.module.css). Keep its visual language while choosing a layout that expresses each lesson’s idea.

**Status** — The [migration checklist](./LESSON_SVG_CHECKLIST.md) covers all 517 original diagrams across 420 canonical lessons. The eight pilots, 104 horizontal flows, 387 vertical flows, 12 mind maps and six sequences are complete locally. The reference illustration is separate.

The [17 December lesson review](LESSON_DUPLICATE_REVISIONS_2026-12-17.md) replaced three vertical flows and one mind map with worked examples. The 517 checked items describe the original migration. The revised lessons retain 384 vertical flows, 104 horizontal flows, 11 mind maps, six sequences and eight pilot figures.

## Phase 4 results and authoring

The 12 maps reuse the [technical SEO pilot’s tree](../src/components/diagrams/SearchDiagrams.tsx). The 50 branches retain 148 leaves. The six [sequences](../src/components/diagrams/LessonSequence.tsx) retain 46 actions and three notes in order. Both original captions remain. A scan of 642 canonical MDX files found zero Mermaid components or Mermaid fences. The legacy renderer remains registered for compatibility.

Choose names from the [shared icon registry](../src/components/diagrams/diagram-icons.ts). Each branch contains an icon name, branch heading and list of leaves. For a sequence, declare participants once. Each event contains sender ID, recipient ID and text. Repeat an ID for a self-directed action, use a null recipient for a note, and add a fourth value of `"reply"` for a dashed return arrow. The [MDX tests](../tests/lesson-diagrams.test.ts) check these values.

```mdx
<MindMap
  title="Campaign planning"
  branches={[
    ["Users","Audience",["Who needs this?","Where do they look?"]],
    ["Goal","Outcome",["Target action","Success metric"]]
  ]}
/>

<LessonSequence
  title="Confirming a signup"
  icon="Mail"
  participants={{"U":"Reader","S":"Site"}}
  events={[
    ["U","S","Requests a newsletter"],
    ["S","S","Checks the address"],
    ["S","U","Sends a confirmation link","reply"],
    ["U",null,"Signup is pending"]
  ]}
/>
```

## Phase 3 results

The 387 figures in 382 lessons use [VerticalFlow](../src/components/diagrams/VerticalFlow.tsx) and [scoped styles](../src/components/diagrams/VerticalFlow.module.css). Each lesson retains its node labels, directed connections and any caption. The 90 simple paths reuse the Phase 2 steps, including 32 loops. The other 297 figures use labeled paths with SVG connectors and numbered sections for shared continuations. The standalone Embedded Model in the [team model decision](../src/content/product-marketing/pmm-org-models.mdx) has no incoming arrow in the original, so it stays separate.

Use the global component with JSON literals for nodes, decisions and edges. Each edge lists the source ID, destination ID and optional label. For a dotted connection add a fourth entry of `"dotted"`, supplying an empty third entry for an unlabeled edge. Keep a separate edge for every answer even if two answers share a destination. In a node label use `\n` only between a heading and its supporting text. Let the browser wrap phrases.

```mdx
<VerticalFlow
  title="Reviewing a draft"
  icon="FileText"
  nodes={{"A": "Draft", "B": "Ready to publish?", "C": "Publish"}}
  decisions={["B"]}
  edges={[["A","B"], ["B","C","Yes"], ["B","A","No"]]}
/>
```

The [graph tests](../tests/vertical-flow.test.ts) follow the [layout](../src/lib/vertical-flow.ts) and check coverage of all nodes and edges, including direction, multiplicity and labels. The migration preserved 3,305 nodes, 3,382 directed connections and all 15 captions. The review covers presentation and source fidelity. Claims in the original lessons were outside its scope.

Chrome checked all 387 production figures and 13 cross-listed copies at 320, 390, 768, 1024 and 1440 px in both themes. The standalone gallery passed text, connector and alignment checks at 12 figure widths from 288 through 768 px in both themes. The text comparison found all 4,051 node and branch labels in the rendered figures.

## Phase 2 results

All nine horizontal batches use [LessonFlow](../src/components/diagrams/LessonFlow.tsx) and its [scoped styles](../src/components/diagrams/LessonFlow.module.css). The content stays in each lesson. The 14 authored captions are unchanged. A source comparison confirmed that each lesson changed only at the selected chart.

| Relationship | Authoring pattern |
| --- | --- |
| Ordered process | Use `steps` with plain strings or pairs of label and explanation. Short steps line up horizontally when the figure has 38rem of space. Other steps follow a vertical path. |
| Feedback loop | Set `loopTo` to the one-based step that receives the return arrow. State additional branches explicitly in separate rows. |
| Decision or comparison | Each `routes` row contains two or three successive stops. Put alternatives on separate rows. Use a heading to explain when a subsequent block applies. |
| Parallel categories or inputs | Use `groups` for related lists and `items` for parallel inputs. Add a shared `result` only if it applies to all paths. |
| Funnel | Use `counts` with stage names and nonincreasing counts. The first bar is the baseline. Other bars show the percent retained from the previous stage, with the raw count alongside. |

Browser checks covered all 104 production lessons at viewport widths of 320, 390, 768, 1024 and 1440 px in both themes. The gallery also passed text and SVG overlap checks across 12 figure widths, including both sides of the two layout breakpoints. The checks covered layout and source fidelity. They did not independently verify the underlying lesson claims.

The pilot replaced seven Mermaid components and one code fence. The priority matrix preserves the original “Quick wins” label in the high-effort, low-impact quadrant pending editorial review. The tracking diagram distinguishes the browser request from the three server requests. The query and decaf examples are illustrative.

**Verification** — Checked all eight figures in Chrome at 320, 390, 768, 1024 and 1440 px in both themes. The standalone export of the production figures works without JavaScript, including at a 720 CSS px viewport with 2× scaling. The full lesson route still relies on JavaScript to reveal the article inside the existing Next.js loading boundary. Treat site-wide support for disabled JavaScript as a separate issue.

## Scope and evidence

A scan of the parsed MDX in all 642 canonical lessons found **516 Mermaid components in 419 lessons** plus **one fenced Mermaid example in a separate lesson**, [Zero-party data](../src/content/email/zero-party-data.mdx#L66). Count each underlying file once, including when the curriculum shows it under multiple categories. This covers 420 lessons across 21 categories. Leave calculators, interactive labs, photos, videos, code samples and site icons alone.

| Source layout | Count | Main design problem to check |
| --- | ---: | --- |
| Left to right | 106 | Long paths compress labels in the reading column. |
| Top to bottom | 389 | Wide branches can shrink even a vertical diagram. This includes the fenced example. |
| Mind map | 13 | Long leaf labels compete for space. |
| Sequence | 7 | Multiple participants create narrow lanes. |
| Timeline and quadrant matrix | 2 | Dates, axes and points need room for labels. |
| **Total** | **517** | **33 have an authored caption.** |

These are source counts. Layout risks are hypotheses until checked in a browser. Mermaid already generates SVG. Exporting its current canvas would preserve the small-text problem. The redesign gives labels their own space and lets the structure change with the reading column.

## Design rules

| Element | Wide lesson column | Narrow lesson column |
| --- | --- | --- |
| Frame | One theme-aware surface aligned with the prose edges. Use a 1 px border, 16 px corners, 20–28 px padding and 32 px outside spacing. | Reduce padding to 16 px where needed. Keep the full text size. |
| Illustrations | Draw recognizable subjects in a common 96 × 80 viewBox with 2-unit strokes and consistent optical weight. Center the artwork in each column. | Use a 64 px illustration rail. Place each heading and explanation on the same left edge. |
| Labels | Align icon centers, heading baselines, description starts and outcome rows across columns using grid and subgrid. Use 22 px stage names, 16 px explanations and at least 14 px notes at default zoom. | Allow natural line wrapping. Keep each outcome next to its own step. Use DOM order for the reading order. |
| Arrows | Anchor endpoints to the facing edges of the connected shapes. Use a dedicated gap with at least 8 px clearance from text and artwork. Label branches directly. | Rotate the path into the rail and center it in the available gap. Move long branch labels into the text column. |
| Color | Use the existing foreground, card, border and accent variables. Reserve blue, lavender and mint tints for illustrations. Use wording or symbols as well as color. | Apply the same tokens in both themes. Test foreground and background together. |

Use **38rem of available figure width** as the starting breakpoint for three short stages. If a fourth stage or longer label no longer fits, change the arrangement earlier. Never scale down a complete drawing to fit. Treat simple processes as a row or vertical path, grouped choices as aligned lists, and genuine cycles as loops with a visible return. Only draw a funnel when the lesson describes narrowing. Only encode proportions when values are provided.

## Pilot eight real diagrams

Build the first four together, compare desktop and phone previews, then test the same rules on the four specialized layouts. A pilot is ready when a reader can explain the main relationship, the side paths and any return path from the figure alone.

| Lesson and source | Proposed treatment | Detail that must survive |
| --- | --- | --- |
| [How search works](../src/content/seo/how-search-works.mdx#L144) | Draw a sample search page with five aligned result types grouped by possible outcome. | Keep the click and no-click paths and the existing caption. This is the second figure in the reference lesson. |
| [Keyword research](../src/content/seo/keyword-research.mdx#L179) | Pair four intent labels with their recommended formats in aligned rows. | Each intent leads to its own format. The rows are alternatives. |
| [Habit loops](../src/content/psychology/habit-loops.mdx#L33) | Use a three-part loop with a return arrow in a side rail on mobile. | The craving link goes from reward back to cue. |
| [Zero-party data](../src/content/email/zero-party-data.mdx#L66) | Replace the fenced chart with a five-step path. Put each action between the states it connects. | Preserve the quiz, CRM handoff, segmented message and conversion. |
| [Technical SEO](../src/content/seo/technical-seo.mdx#L223) | Group the branches under one root with aligned headings and wrapping lists. Stack groups on mobile. | Each example stays under its original parent. |
| [Server-side tracking](../src/content/analytics/server-side-tracking.mdx#L67) | Draw the browser and server followed by three aligned destinations. Use explicit sender and receiver labels when stacked. | Keep the intermediary server, event notes and all destinations. |
| [CRO priorities](../src/content/cro/cro-101.mdx#L107) | Use a two-axis plot with numbered points and an adjacent key that moves below on mobile. | Preserve six coordinates, both axis directions and quadrant names. |
| [Tool migration](../src/content/tools/marketing-tool-migration.mdx#L59) | Align task labels with duration bars. Stack phases with explicit duration and dependency text on small screens. | Keep the dates, task order, overlaps and dependencies. |

## Implementation and rollout

1. **Establish the baseline.** Capture each original in the actual lesson before editing it. Record its main idea, labels, links between concepts, branches, numbers, units, captions and sources. Start with the pilot above. Review any apparent factual conflict separately before changing the teaching.
2. **Build shared parts.** Extract the figure frame, connector, illustration sizing and layout rules into scoped components under `src/components/diagrams/`. Use typed data for repeated structures and lesson-specific SVG artwork where it adds meaning. Leave the existing reference intact until a side-by-side comparison passes. Register shared components in [the MDX component map](../mdx-components.tsx). Keep one-off artwork local to its lesson.
3. **Keep labels accessible.** Render static figures on the server with semantic HTML lists, captions or tables and inline SVG artwork. Supply an accessible figure name and text equivalents for meaningful relationships. Hide decorative SVGs from assistive technology. Use wrapping HTML inside a bounded `foreignObject` for labels that must sit inside an SVG shape. Avoid clipped text, duplicate announcements and fixed-height copy. Optional motion may trace a path once and must respect reduced motion.
4. **Review the pilot before scaling.** Compare [the existing DiagramBlock](../src/components/DiagramBlock.tsx) against these requirements before reusing it. Its funnel and cycle currently cap the item count at six, and its bars clamp values to 0–100. Test longer lists and arbitrary values explicitly. A shared component must preserve all items.
5. **Migrate in batches.** Use the [checklist](./LESSON_SVG_CHECKLIST.md) in groups of up to 12. After the eight pilots, convert **104 horizontal flows**, **387 vertical flows**, then **18 remaining maps and sequences**. Move confirmed clipping or unreadable figures to the front of the queue. Select the final visual from the meaning of each diagram. A source direction alone cannot distinguish a cycle from a decision tree.
6. **Close out.** Keep [Mermaid](../src/components/Mermaid.tsx) working for pending figures. If the design cannot preserve a relationship, keep that item open and design a dedicated layout. Once every row passes, rescan the lessons and check other consumers before considering a separate cleanup of the renderer. Update authoring guidance, README and project log for the shipped components.

## Checks before marking a row complete

- **Content** — Compare the new figure with the original and nearby text. Account for every outcome, decision label, loop, grouping, value, unit, citation and meaningful caption. Verify cross-listed routes against the canonical file. Keep lesson metadata, quizzes, resources and unrelated copy unchanged.
- **Layout** — Capture the actual lesson at 320, 390, 768, 1024 and 1440 px in light and dark themes. Test just below and above each container breakpoint, with the lesson sidebars visible where applicable. At 200% zoom the reading order must remain clear. No clipped words, unwanted scrollbars, cropped arrows or labels covering artwork.
- **Alignment** — Check shared row starts and icon centers within 2 CSS px of the intended grid. Confirm branch connectors point to the right item even when one description wraps to three lines. Use browser rectangle checks for overlaps and review screenshots for optical alignment and meaning.
- **Accessibility** — Aim for at least 4.5:1 text contrast and 3:1 for essential graphics. Check keyboard access for any controls, reduced motion, screen-reader order and a readable static version without JavaScript. No essential explanation may require hover, expansion or animation.
- **Release** — Save before and after previews for each batch, record exceptions and verify the checklist against the current MDX. Run TypeScript, ESLint, tests and production build in order before pushing, along with the [repository checklist](../PRE_PUSH_CHECKLIST.md). Keep each batch independently reversible.

**Completion target** — All 517 sources accounted for, no unresolved legacy lesson diagrams or raw Mermaid fences, and every replacement readable inline. Verify by parsing MDX from the canonical curriculum again, counting both Mermaid JSX nodes and Mermaid code fences and reconciling the result with the checklist. Coverage alone does not establish visual quality.
