# Two Neurologies: project guide

Last updated December 18, 2026. The working copy is a Claude Doc in the Accessible Practice Claude Project; this file mirrors it, without links to private source files.

Read this first in any new chat about the course. It explains how to copy the Accessible Practice site engine for this course, what a module contains, and the mistakes already made once on the other three courses. Anything marked **\[decide\]** is open. Update this file as decisions are made.

## What this is

A self-paced web course for therapists on autistic people’s relationships, created by Cort Craven. It runs on the same site engine, module format, accessibility features, and publishing setup as Accessible Practice, with new content.

The likely backbone is Cort’s *Autistic Relationships Book Bible* (April 2026), which maps a 17-chapter nonfiction book in five parts: Foundation, Communication, Love and Attachment, Relationship Dynamics, and Navigation. The book was written for autistic and allistic readers. This course is for therapists, so the material gets reworked for clinicians who see autistic clients, mixed-neurotype couples, and families.

Decided by Cort on December 18, 2026:

- The course is for therapists only. Client examples are adults.
- The autistic client is at the center. Partners, family, friends, and colleagues appear as the people in the client’s life.
- It covers every kind of relationship, from romantic to professional: partners, friends, family, work, and the therapy relationship itself.
- Modules follow the Book Bible’s five parts and 17 chapters. Some chapters can be expanded into more than one module where that helps.
- Person-first and identity-first language are used equally.
- The course is named **Two Neurologies**.
- All four new modules in the module map stay: Friendship, Family, Work and Professional Relationships, and The Therapy Relationship.

Assumed in this draft, so change any that are wrong:

- The engine is the current Accessible Practice copy, with the Co-op Mode fixes and no Quick exit.
- All 21 modules are written before anything is published (decided below).

Still open **\[decide\]**: whether text is drafted by Claude for review (as in Co-op Mode and Accessible Practice) or written by Cort first (as in Beyond Acceptance).

## Where everything lives

| What | Where |
| --- | --- |
| Engine to copy | `notcraven/access-course`, branch `main` (Accessible Practice, live at https://access.creativemodecounseling.com/). It’s the newest copy and already has the Co-op Mode fixes. |
| Older copies, for reference only | `notcraven/games-course` (Co-op Mode, https://games.creativemodecounseling.com/) and `notcraven/beyond-acceptance` (https://gender.creativemodecounseling.com/) |
| This course’s repo | `notcraven/two-neurologies` (created by Cort December 18, 2026) |
| This course’s address | **\[decide\]** suggested `neurologies.creativemodecounseling.com` (already set as `SITE_URL`) |

## Module map

Each Book Bible chapter becomes a module, and the titles are Cort’s chapter titles. Four new modules fill in the relationships the book treats only in passing: friendship, family, work, and the therapy relationship. Cort kept all four on December 18, 2026. The order has to be settled before launch, since moving modules later means moving learners’ saved progress.

| # | Part | Module | From |
| --- | --- | --- | --- |
| 1 | Foundation | Different Architecture | Chapter 1 |
| 2 | Foundation | The Allistic Default | Chapter 2 |
| 3 | Foundation | How We Got Here | Chapter 3 |
| 4 | Foundation | Recognition | Chapter 4 |
| 5 | Communication | Different Signal | Chapter 5 |
| 6 | Communication | The Unsent Message | Chapter 6 |
| 7 | Communication | Masking as Translation | Chapter 7 |
| 8 | Love and Attachment | First Language | Chapter 8 |
| 9 | Love and Attachment | How Attachment Forms | Chapter 9 |
| 10 | Love and Attachment | The Necessary Room | Chapter 10 |
| 11 | Love and Attachment | Friendship | New |
| 12 | Love and Attachment | Family | New: family of origin, siblings, and autistic adults as parents |
| 13 | Relationship Dynamics | Routine and Rupture | Chapter 11 |
| 14 | Relationship Dynamics | Sensory Life Together | Chapter 12 |
| 15 | Relationship Dynamics | Conflict Without a Common Script | Chapter 13 |
| 16 | Relationship Dynamics | The Calibration Problem | Chapter 14 |
| 17 | Relationship Dynamics | Work and Professional Relationships | New: supervisors, coworkers, disclosure, and workplace masking |
| 18 | Navigation | Building a Shared Framework | Chapter 15 |
| 19 | Navigation | The Therapy Relationship | New, drawing on *A Relationship Without Demands* |
| 20 | Navigation | When It’s Not Working | Chapter 16 |
| 21 | Navigation | What Good Looks Like | Chapter 17 |

Five parts fit the five part colors already set up.

### Lessons inside a module

The Book Bible gives every chapter the same five sections. Those become lessons, with a sixth for the therapist:

1. **The Mechanism**: what the research says is happening
2. **From the Inside**: the autistic client’s experience
3. **From the Outside**: the experience of the partner, friend, relative, or colleague
4. **Where It Breaks**: the friction point
5. **Navigation**: shared frameworks both people can use
6. **In Session**: what the therapist notices, asks, and tries, with a `script` box of sample dialogue

The intersectional threads stay woven through each module, as the Book Bible plans, and aren’t split into separate lessons.

## How the site works

There’s no server, database, or account system. `build.py` (Python, Jinja2, Markdown) turns the files in `content/` into plain web pages in `_site/`.

1. Content is edited in the repo, or by Cort in Pages CMS (https://app.pagescms.org), which saves each change as a commit.
2. Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes it on GitHub Pages in about a minute. If the build fails, the old version stays live and GitHub opens an issue titled “Site build failed.”
3. Content changes also run `.github/workflows/narration.yml`, which records audio for new or edited paragraphs, commits it as narration-bot, and triggers another deploy.
4. `.github/workflows/link-check.yml` checks outside links.
5. Learner progress, quiz scores, and notes stay in the learner’s browser (localStorage).

```
build.py                  builds _site/
content/curriculum.yml    parts, module titles, which modules are live
content/glossary.json     glossary
content/modules/NN/       lesson-K.md, module.yml, references.md
content/pages/            Start Here, accessibility statement, capstone, other reading pages
content/final-assessment.yml
templates/                page templates
assets/                   css, js, fonts, images, audio
tools/                    narration, search index, citations, module_to_doc, checks
```

In this engine only `curriculum.yml` and `glossary.json` are required. Start Here, the accessibility statement, the capstone, and the final assessment each turn on when their file exists, so a first release with one module builds cleanly.

## Features to keep

Everything below already works in the Accessible Practice engine.

**Course structure**

- Home page with a button that changes to “Continue Module N” for returning learners
- Start Here page, with course objectives and a computed total time
- Parts, each with an optional introduction page and its own color
- Modules (format below), then a capstone case, a final assessment (two new questions per module, 80% to pass)
- Glossary, course-wide references page, site search, in-module self-assessments, printable tools

**Learner tools**

- Lessons shown one screen at a time, with a “Whole lesson” option
- Reading settings: text size, line spacing, line width, focus mode. Light and dark themes, dark by default
- Listen: recorded narration with paragraph highlighting, speed control, and Keep playing. Works on practice, knowledge check, and wrap-up pages too
- Progress saved automatically, with save to file, restore, and a QR transfer code for another device
- “Mark complete” only marks complete, with a separate undo
- Private reflection notes that can be copied or downloaded

**\[decide\]** Beyond Acceptance has two things Accessible Practice doesn’t: a pre-course misconceptions quiz (15 questions, unscored) and Quick exit. A misconceptions quiz suits this topic well (“autistic people lack empathy” is a good first question). Quick exit could matter if learners are reading about their own relationships on a shared device, though the audience is therapists. Bring either one over from `notcraven/beyond-acceptance` only if Cort wants it.

## Setting up the copy

### 1. Copy the engine, leave the content

Copy `notcraven/access-course` except:

- `assets/audio/` (thousands of recordings of the other course). Keep an empty folder; narration will fill it.
- Git history. Start a new one.
- `content/modules/`. Keep one module outside the repo as a format example.
- `content/pages/` and `content/final-assessment.yml`. Write new ones when their turn comes.
- `content/glossary.json`. Start with an empty list (`[]`) so the build still runs.
- `CORRECTIONS.md`, which belongs to the 2025 accessibility material.
- The `aie-layout` progress move in `assets/js/site.js`. It only exists to move Accessible Practice learners after a module was added.

Start a new, empty `tools/EDITORIAL-NOTES.md` and log every content decision there.

### 2. Change everything named for Accessible Practice

| File | What to change |
| --- | --- |
| `content/curriculum.yml` | Title, subtitle, author, year, parts, modules |
| `build.py` | `SITE_URL`, `PAGE_DESCRIPTIONS`, `CAPSTONE_MINUTES`, `hero_svg()` art, the capstone title passed to `render()` |
| `templates/base.html` | Preview image address and alt text, footer text (the not-a-lawyer line may not apply; see Sources) |
| `templates/home.html` | Page title, course structured data, hero text, every count written in words, tool cards, capstone description |
| `templates/module_base.html` | The `legal` notice stays available; check its wording fits |
| `assets/js/site.js` | Course name in notes, file names, player title, error messages; the progress file ID; the storage prefix |
| `tools/make_og_image.py` | Text on the link preview image, and version numbers on image links |
| `tools/checks/*.py` | Site address, storage keys, page lists in the scripts that still keep one |
| `tools/narration.py` | `SAY_AS_WORD` (see Narration) |
| `README.md`, `LICENSE`, `CLAUDE.md`, `PROJECT-GUIDE.md` | Names, addresses, module list |

**Storage prefix \[decide\]:** Beyond Acceptance uses `ba-`, Co-op Mode `gwt-`, and Accessible Practice `aie-`. Pick a new one, such as `tn-`, before launch, and change it in `site.js`, `base.html`, and the check scripts together. Changing it later means writing a migration. Change the progress file ID too, so a progress file from another course isn’t accepted.

When finished, search the repo for `Accessible Practice`, `Access Is Ethical`, `access-is-ethical`, `access.creative`, `aie-`, `WCAG`, `lawyer`, `Marcus`, `Taylor`, `Renee`, and `20 modules`. Every remaining hit should be intentional.

### 3. Publish

Claude can do the repo work once it has push access. Cort does these:

1. Create the empty public repo on GitHub.
2. Repo Settings → Pages: set the source to GitHub Actions and enter the custom domain.
3. At Porkbun, add a CNAME record: host is the subdomain, answer is `notcraven.github.io`. Use the per-domain DNS panel from Domain Management; the `/account/dns/` page is a bulk tool that also resets nameservers.
4. Install the Pages CMS GitHub app on the repo.

Keep `HIDE_FROM_SEARCH = True` and `SHOW_AUTHOR_LINK = False` in `build.py` until Cort says the LLPC is issued (expected February 2027). Then change both, push, and submit `sitemap.xml` in Google Search Console.

Make a new Claude preview artifact for this course. Never publish to another course’s preview.

## What a module contains

**`lesson-K.md`**, about six or seven per module:

- `##` and `###` headings. Each starts a new screen; sections under 120 words join a neighbor.
- A `!!! keypoints "Key points"` box under each screen’s heading, with two to four bullets.
- One bolded key sentence per screen, with no link inside it (a link there fails contrast in dark focus mode). Paragraphs stay under about 90 words.
- Other boxes: `note`, `important`, `caution`, `case`, `script` (dialogue, which this course will use a lot), `takeaway`, `quote` (a sentence or two only), `code` (ethics code text), `letter` (sample documents). Box text is indented four spaces.
- `####` for small subheads that should stay on the same screen.

**`module.yml`**:

- `number`, `part`, `title`, `subtitle`
- `time`, which must start “About X to Y minutes” or the build stops
- `updated`, as a date. Change it whenever the module’s content changes
- `objectives`: six, measurable
- `opening`: a case, revisited at the end through `case_return` (an intro and three questions). This engine has no `content_note` field, so a content note goes in italics as the first line of the opening case
- `lessons`: slug, title, summary, and one quick check each (three options, feedback on every one)
- `practice`: five scenarios, three options each, one marked `best`
- `quiz`: ten questions with explanations, `pass: 80`
- `takeaways` (six), `closing`, `reflection`
- Optional: `audit` for an in-module self-assessment, and `legal: true` for a module that explains law

**`references.md`**: APA entries with a blank line between them.

Quote any YAML value that contains ` :  `, and wrap any answer that contains a comma as `{text: "..."}`. Answer order is shuffled at build time. Keep the correct answer from always being the longest.

## Order of work

Decided by Cort on December 18, 2026: write the whole course as modules first, then publish the site once.

1. Outline all 21 modules, down to lesson titles and opening cases, and get Cort’s approval. This fixes the order and the case names.
2. Set up the repo from the engine, private or unpublished.
3. Write Module 1 and run it through the build and every check. Fix the format here, before the other 20.
4. Write the remaining modules in batches by part. Each one is built and checked locally as it’s written, and Cort reviews it as a Google Doc.
5. Write the capstone, final assessment, Start Here, and accessibility statement once every module exists.
6. Publish everything at once when Cort says go. Narration records after launch, so the device’s voice covers the course until it catches up.

Nothing goes live before Cort has reviewed it.

## Building a module

1. Read the source material for the module in full. Outline the lessons and get Cort’s approval.
2. Verify every source (next section).
3. Write the lessons, `module.yml`, and `references.md`. Add glossary terms.
4. Run `python tools/module_to_doc.py content/modules/NN out.html` and upload it to Drive as a Google Doc for Cort’s review. Nothing is published before Cort reviews it.
5. Set `live: true` in `curriculum.yml` so the module appears in Pages CMS.
6. Run `python build.py`, then `python tools/check_citations.py NN`, then every check under Accessibility bar.
7. `git pull --rebase`, push to `main`, confirm the Actions run succeeded, and look at the live pages.
8. Update this guide, in both the repo and the Claude Project.

After a module is live, the site is the master copy. Cort edits in Pages CMS, so always pull before changing anything and never overwrite Cort’s commits.

## Sources and clinical content

The rule from the other courses applies: every reference is checked against the original, with nothing from memory. Check authors, year, title, journal, pages, and DOI through Crossref, PubMed, or the publisher, one lookup at a time. Confirm the source supports the claim. A source that can’t be found is removed, and Cort is told which claim lost its support.

The Book Bible’s “research anchors” (Milton, Murray and Lawson, Hull, Lai, Bargiela, Meyer, Crenshaw, and others) are leads for that search. None of them counts as verified until it’s been looked up.

This topic adds its own rules:

- Say what kind of claim each statement is: a research finding, clinical consensus, autistic community knowledge, or Cort’s own experience. All four belong in the course, labeled.
- Several areas are contested or move fast. Give the range and who disagrees for: prevalence figures, how common alexithymia is among autistic people, the accuracy of self-identification, ABA, and the double empathy research base. Record the date checked for every number.
- Autistic-led sources (ASAN, autistic researchers) count as primary for community positions. Parent-led and cure-oriented organizations are cited only when the course is describing their position.
- Couples and family modules need a safety layer: screening for intimate partner violence before conjoint work, and naming when “communication difference” is being used to explain away control or abuse. Check this against current clinical guidance before it’s written.
- The ACA Code of Ethics is the running ethics example, cited as the 2027 code. It takes effect February 15, 2027. Confirm the web address and section numbers after that date.
- Keep a list in the repo of every statement that can expire (statistics, DSM edition, the ethics code), and recheck it at each course review.

No module explains law. Cort decided on December 18, 2026 to keep the course clinical: Module 17 covers disclosure and accommodation requests as clinical support and points to the Job Accommodation Network. The not-a-lawyer footer line was replaced with a line about clinical supervision. If a future module ever explains law, it gets `legal: true` and primary legal sources only.

## Accessibility bar

Autistic learners and autistic therapists will use this course, so sensory and cognitive load count as much as screen readers. Before every push:

- `python tools/checks/accessibility.py`: zero axe violations on every page in dark, light, focus mode, and largest text. It finds pages and serves the site on its own
- Contrast checks: `contrast.py`, `contrast_pixels.py`, `contrast_states.py`. Axe alone misses text over the dot patterns
- `stepper.py`, `interactions.py`, `save_restore.py`, and `links.py`
- A keyboard-only pass through anything new

In this container, Playwright can’t download a browser: point `PLAYWRIGHT_BROWSERS_PATH` at a folder that links the preinstalled Chromium under the version name Playwright expects. Known false alarms from the last course: the rotated hero text, the disabled Stop button, and the Save-or-restore link focus.

Write a new accessibility statement that describes only testing that was actually done. Keep fonts self-hosted, with no third-party requests. Write font sizes as `calc(17px * var(--ts))`. Downloadable handouts need to be accessible too. No autoplay, flashing, or motion that can’t be turned off.

## Look

Creative Mode pop art: Bangers for headings, Atkinson Hyperlegible Next for everything else, thick outlines, hard offset shadows, halftone dots. Ink #141414, cream #FFF8E7, teal #19B8C9, purple #7B4AE2, yellow #FFD83B, pink #FF4FA3.

Bright colors are for fills with #141414 text. Purple fails contrast that way, so use `--pcf` (#B59CFF) for purple areas that hold text. Five part colors are set up, which fits the Book Bible’s five parts; a sixth part needs a new one. The home page art should be new for this course. Raise the `?v=` number on image links when art changes.

## Narration

Audio uses the free Kokoro “Heart” voice. All-caps abbreviations are read letter by letter unless listed in `SAY_AS_WORD` in `tools/narration.py`. **\[decide\]** For each term this course uses, whether it’s spoken as letters or a word: ASAN, ABA, ADHD, AuDHD, DSM, PDA, AAC, IPV, EFT, and any others found while writing. List every all-caps term before a module goes live; fixing one later re-records its paragraphs.

A full module takes a while to record. Until then, the device’s voice reads those paragraphs.

## Writing rules

- Conversational and concrete, with contractions. Never textbook-like.
- No em dashes and no “not X but Y” constructions in anything Claude writes. The Book Bible uses both often, so rework them when adapting its text.
- Curly quotes in course text.
- Say “course,” “module,” and “learner,” never “book,” “chapter,” or “reader.” This matters more here, since the source is a book.
- Cort’s own wording isn’t changed without asking.
- Client examples are adults. Cases are composites, and the course says so.
- Hold both partners’ experience with equal weight, as the Book Bible does, and keep the therapist’s role in view: what to notice, ask, and try in session.
- Don’t call the course free anywhere. Cort may charge for it later.
- All rights reserved. The footer says the course doesn’t award CE credit.
- Feedback goes by email to cort@creativemodecounseling.com. The site collects nothing.
- **Language:** Person-first (“people with autism”) and identity-first (“autistic people”) language are used equally, as Cort decided December 18, 2026. Start Here gets a short note explaining the choice: people differ, and therapists follow each client’s lead. “Allistic” stays as the Book Bible uses it.

## Mistakes already made once

- The repo is public. Never commit source documents or exports. Keep them in `source/`, which git ignores.
- The local test server stops working after each build because the build deletes `_site/`. Restart it.
- Don’t edit `.pages.yml` by hand; it’s generated.
- Google Drive exports run words together in tables and drop line breaks in boxes. Check tables against the original.
- Don’t export a Google Doc with pending suggestions. Old and new text come out glued together.
- Settle the module order before launch. Adding a module mid-course in both Co-op Mode and Accessible Practice meant writing code to move learners’ saved progress.
- Browsers hold on to old icons. Raise the `?v=` number on image links when the art changes.
- Saving a file doesn’t work inside the Claude preview. Test it on the live site.
- A pushed review draft is live. In Accessible Practice, modules went live before Cort had read the review Docs. Decide up front whether “push it” means before or after review.
- Renaming a course after launch is cheap only if the storage prefix and progress file ID stay put. Accessible Practice kept `aie-` for that reason.
- GitHub settings, DNS, canceling workflow runs, and force-pushes are Cort’s to do.

## Decisions needed before the first build

1. Web address (the repo exists)
2. (Settled: Module 1 is “Different Architecture.”) Module 1’s title, since “Two Neurologies” is now the course name (Accessible Practice renamed its Module 1 for the same reason), and the final module order
3. Where the source folder lives
4. Which tools the course includes (for example a relationship self-assessment, the couples deck as a printable, a sensory needs worksheet)
5. Whether to bring over the pre-course quiz and Quick exit from Beyond Acceptance
6. ~~Whether any module covers law~~ Settled: no, the course stays clinical
7. Storage prefix
8. Whether text is drafted by Claude for review, or written by Cort first

Settled December 18, 2026: audience, scope, the autistic client at the center, following the book’s parts and chapters, the four new modules, language, and the name Two Neurologies.

## Status

- **December 18, 2026:** Engine copied from Accessible Practice into `notcraven/two-neurologies`. Renamed throughout, new home art and link preview image, storage prefix `tn-`, progress file ID `two-neurologies`, Accessible Practice progress move removed, not-a-lawyer footer line replaced (Cort chose to keep the course clinical, so no module explains law). Deploy and narration workflows run only by hand until launch. All 21 modules are listed with `live: false`.
- **Live:** nothing. GitHub Pages and DNS aren't set up yet.
- **Next:** write Module 1, run every check, and send it to Cort for review.
