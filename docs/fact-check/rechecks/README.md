# Review of 1,165 previously unverified claim groups

On 21 December 2026, twelve parallel AI review batches covered the unverified groups from [batches B06–B137](../QUEUE.md#claude-blog-report-index). The groups span 504 lessons. A group can include several statements. The verdict describes the original group, while the action describes the resulting lesson or exercise.

## Follow-up on the 930 open groups

A further review of the 647 partial and 283 unverified groups covered 462 lessons at `331409f`. These results supersede those groups only. The first two rounds remain unchanged for traceability.

| Previous | Verified | Partial | Contradicted | Checked example | Unverified |
| --- | ---: | ---: | ---: | ---: | ---: |
| Partial | 4 | 565 | 41 | 2 | 35 |
| Unverified | 0 | 66 | 14 | 5 | 198 |
| Total | 4 | 631 | 55 | 7 | 233 |

The 55 contradictions concern one or more parts of a group. Other details can still be unresolved. Of the 631 partial findings, 142 retain earlier support without a new matching passage. The 35 changes from partial to unverified reflect insufficient support for the specific claim under review. The earlier evidence remains in the records below.

Search [the follow-up files](../followup/) by the same ID. The part numbers changed when lessons were reassigned. Each record lists the search, evidence, finding, remaining gap, current treatment and action. The `edited` flag covers direct lesson changes only. Many unsupported assertions had already been removed, qualified or converted into exercises. Corrections touched 44 lessons and 15 shared files.

## Previous review of all 1,165 groups

| Verdict | Groups | Meaning |
| --- | ---: | --- |
| V | 14 | The evidence supports the material claims in scope. |
| P | 647 | The evidence supports part of the group or a narrower statement. The rest remains uncertain. |
| C | 128 | At least one material assertion conflicts with the evidence or calculation. Other parts can remain unresolved. |
| D | 93 | The assumptions, example or arithmetic were checked internally. This gives no evidence of an observed business outcome. |
| U | 283 | Direct evidence was insufficient. An inaccessible source or a different reporting period cannot establish a contradiction. |

The 283 unresolved groups span 204 lessons. Many had already been removed, qualified or replaced by exercises. A U verdict does not mean that the site still teaches that statement. Reopen the source and check the exact population, date and unit before restoring a claim.

## What changed

The follow-up changed 44 lesson files and 14 shared files relative to `94956fc`. It preserved the original batch reports. The review also traced assertions through the glossary, catalog, project steps and grading criteria, lesson quizzes and track quizzes.

- **B66-U02** traced the reported return on automation to [Nucleus Research](https://nucleusresearch.com/research/single/marketing-automation-returns-5-44-for-every-dollar-spent/). The Zapier lesson gives the sample and period and separates benefits from net return.
- **B56-U17** separated the [three-platform posting frequency analysis](https://buffer.com/resources/state-of-social-media-engagement-2026/) from a broader engagement study in the social calendar lesson.
- **B56-U11** separated [OpenAI search and training controls](https://developers.openai.com/api/docs/bots) in the crawler projects and the track quiz.
- **B80-U02** labeled the sales quota exercise as fictional, fixed its project link and separated expected wins from revenue.
- **B68-U01 and B68-U03** corrected the use of likelihood ratios and false-positive probabilities in the Bayesian reasoning projects.

## How to check a decision

Find the batch report, then count only its U rows from the top, across all lesson headings. For example, B06-U01 is the first U row in [B06](../claude-blog-B06.md). The original report contains the line references and initial decision. If a reference points to a different passage, inspect the full section at the report revision before relying on it.

Each JSON Lines record below has a stable ID, canonical lesson, original claim label, review date, verdict, search notes, source passages with tiers, finding, action and lesson edit flag. An edited flag records a change to that lesson for that group. A project-only correction can have a false flag. A cited source can explain a mismatch. Open the passage before treating it as corroboration.

| File | Groups | V | P | C | D | U |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [part01](part01.jsonl) | 98 | 0 | 46 | 11 | 10 | 31 |
| [part02](part02.jsonl) | 97 | 3 | 51 | 13 | 8 | 22 |
| [part03](part03.jsonl) | 97 | 2 | 60 | 11 | 4 | 20 |
| [part04](part04.jsonl) | 97 | 0 | 54 | 17 | 5 | 21 |
| [part05](part05.jsonl) | 97 | 0 | 57 | 16 | 6 | 18 |
| [part06](part06.jsonl) | 97 | 2 | 35 | 5 | 9 | 46 |
| [part07](part07.jsonl) | 97 | 1 | 50 | 1 | 5 | 40 |
| [part08](part08.jsonl) | 97 | 0 | 66 | 10 | 6 | 15 |
| [part09](part09.jsonl) | 97 | 1 | 49 | 3 | 15 | 29 |
| [part10](part10.jsonl) | 97 | 1 | 56 | 16 | 11 | 13 |
| [part11](part11.jsonl) | 97 | 1 | 57 | 14 | 7 | 18 |
| [part12](part12.jsonl) | 97 | 3 | 66 | 11 | 7 | 10 |
| **Total** | 1165 | 14 | 647 | 128 | 93 | 283 |

Run `node --import tsx --test tests/fact-check.test.ts` to reconcile the IDs, lessons and claim labels against the first pass. The test checks record structure and evidence fields. Assessing whether a quotation supports a claim requires reading the surrounding source.
