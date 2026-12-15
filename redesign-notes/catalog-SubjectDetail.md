# SubjectDetail (src/pages/SubjectDetail.tsx) — route /subject/:subjectSlug (optional ?course=<courseSlug>)

Tokens: see `_lumora-tokens.md` in this folder.
Page-only components: none in src/components/program|course. The in-file helper `SiblingSubjectNav` is planned here.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `SiblingSubjectNav` (course link + subject pills) | CHANGE | Pills: current = CHIP-ACTIVE (`px-3 py-1.5`), others `rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted`. Course link `hover:text-primary`. |
| 2 | `features` array (7 items) | CHANGE | Icons/titles keep; descriptions rewritten (c). These are platform features, not per-subject claims. |
| 3 | `SEOHead`, SEO strings, structured data | KEEP | Not visible copy. |
| 4 | Loading skeletons | KEEP | `rounded-2xl`. |
| 5 | Not-found (mobile + desktop) | CHANGE | EMPTY pattern, `BookOpen` icon. Mobile button -> `/programs`, desktop -> `goHome(navigate)` (keep both targets). |
| M1 | Mobile sticky header | CHANGE | Same as ProgramDetail M1. |
| M2 | Sibling nav block | KEEP | |
| M3 | Thumbnail | KEEP | `rounded-2xl border border-border shadow-soft`. |
| M4 | Category badge, h2 name, description | KEEP | Badge CHIP. |
| M5 | Stats pills (chapters, topics — computed) | KEEP | `rounded-full bg-secondary`. |
| M6 | "Learning Features" card with lock marks | KEEP | CARD; tiles CARD-QUIET; lock `text-muted-foreground`. |
| M7 | Curriculum accordion (chapter badge, title, topics count, PDF/Video badges, lock; topic rows) | KEEP | Each chapter = CARD; topic rows `rounded-xl border border-border bg-muted/40`. Badges CHIP-sized. |
| M8 | Empty curriculum "No content available yet." | CHANGE | CARD-QUIET `p-5 text-center` + copy. |
| M9 | Sticky bottom CTA (Enrolled + Start Learning / "Enroll via course" + Back/Explore + Coming Soon / Enroll Now) | CHANGE | Bar `bg-card/95 backdrop-blur border-t border-border shadow-soft`. Enrolled icon/text `text-green-600` -> `text-success`. Coming Soon `bg-amber-500` -> `rounded-full bg-accent text-accent-foreground`. Buttons BTN-PRIMARY / BTN-SECONDARY. |
| M10 | `BottomNav` | KEEP | |
| D1 | `SmartHeader`, `Footer` | KEEP | |
| D2 | "Available in:" enrolled-course bar | CHANGE | Move into the top of the hero band as a small row; links `text-sm font-medium text-foreground hover:text-primary`. |
| D3 | Desktop sibling nav bar | CHANGE | `border-b border-border bg-card` strip, WRAP `py-3`. |
| D4 | Hero grid overlay `bg-grid-white/10` | REMOVE | Delete the div. |
| D5 | Hero (badge, h1, description, chapter/topic pills, enrolled block / lock note + 2 CTAs) | CHANGE | Coral gradient + light text -> HERO, foreground text. "You're Enrolled" pill `bg-green-500/20 text-white border-white/30` -> STATUS-OK `rounded-full border px-3 py-1`. Lock note `bg-white/20` -> CARD-QUIET `px-3 py-2`. Enroll button `bg-white text-primary` -> BTN-PRIMARY. Back/Explore -> BTN-SECONDARY. Coming Soon -> `rounded-full bg-accent text-accent-foreground`. |
| D6 | Hero image + `bg-gradient-to-tr` overlay | CHANGE | REMOVE the overlay div; image `rounded-2xl border border-border shadow-soft max-h-56 object-cover`. |
| D7 | "Complete Learning Experience" feature grid with locks | CHANGE | Section `bg-muted/40 border-y border-border` (no gradient). Tiles CARD-HOVER, drop `border-2` and `hover:scale-[1.02]`; icon box ICON-TILE (`h-12 w-12`); lock chip `rounded-full bg-muted`. |
| D8 | Curriculum section | KEEP | Chapter CARD; topic rows as M7; PDF/Video badges CHIP. |
| D9 | Final CTA (not enrolled) | CHANGE | Gradient band -> WRAP containing `rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center`; buttons `bg-card text-foreground` (outline-ish) and `bg-card text-primary` (enroll), both `rounded-full`. Coming Soon `bg-card text-foreground rounded-full`. Copy rewritten. |

## b. Layout

Mobile: header -> sibling pills `px-4 pt-3` -> thumbnail `mx-4 mt-3` -> info `px-4 mt-4 space-y-3` -> sections `px-4 mt-5 space-y-5` (features card, curriculum H3 + accordion `space-y-2`) -> fixed CTA `bottom-16` -> BottomNav. Page `min-h-screen bg-background pb-36`.

Desktop (`min-h-screen flex flex-col bg-background`):
1. Sibling strip (if any).
2. Hero `bg-gradient-hero border-b border-border`, WRAP `py-8 md:py-12`; optional "Available in" row (`text-sm text-muted-foreground mb-4`), then `grid lg:grid-cols-2 gap-8 items-center`; left `space-y-4`: CHIP category, EYEBROW "Subject", H1, BODY `md:text-base max-w-2xl`, stat pills (`rounded-full bg-card border border-border px-3 py-1 text-sm`), enrolled/not-enrolled block; right image.
3. Features section `py-12`, WRAP, centred H2 + BODY, grid `grid-cols-2 lg:grid-cols-3 gap-5`.
4. Curriculum section `py-12`, WRAP, H2 + BODY, accordion `space-y-3`; trigger `px-5 py-4`.
5. CTA block `pb-16`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Feature descriptions | Personalized learning with AI / Get answers instantly / Extensive practice questions / Interactive practice / Regular assessments / Comprehensive materials / Graded assignments | Lessons that adjust to your pace / Ask the AI tutor about any topic / Questions for every chapter / Practise topic by topic / A short test each day / Notes for each chapter / Assignments with feedback |
| Feature titles | AI-Based Tutorial / Instant AI Help / Question Bank / Practice Sessions / Daily Practice Tests / Detailed Notes / Assignments | AI tutorial / AI help / Question bank / Practice sessions / Daily practice tests / Notes / Assignments |
| Not found header (mobile) | Not Found | Not found |
| Not found title | Subject Not Found | We couldn't find this subject |
| Not found body (new, both) | — | The link may be old, or the subject is no longer listed. |
| Not found buttons | Browse Programs / Back to Home | Browse courses / Back to home |
| Stats | `{n} Chapters` / `{n} Topics` | `{n} chapters` / `{n} topics` |
| Mobile features heading | Learning Features | What you get |
| Mobile curriculum heading | Curriculum ({n} Chapters) | Chapters ({n}) |
| Chapter badge | Ch {n} | Ch {n} (keep) |
| Topics count | `{n} Topics` | `{n} topics` |
| PDF / Video | PDF / Video | keep |
| Empty curriculum | No content available yet. | Chapters for this subject are on the way. |
| Mobile CTA enrolled | Enrolled / Start Learning | Enrolled / Start learning |
| Mobile CTA not enrolled note | Enroll via course | Unlock with a course |
| Back/Explore (all) | Back to Course / Explore Courses | Back to course / Browse courses |
| Coming Soon (all) | Coming Soon | Coming soon |
| Enroll Now (all) | Enroll Now | Enroll now |
| Available in | Available in: | Part of: |
| Hero eyebrow (new) | — | Subject |
| Enrolled pill | You're Enrolled | You're enrolled |
| Available via | Available via: {names} | Included in: {names} |
| Desktop Start Learning | Start Learning | Start learning |
| Lock note | Unlock all content by enrolling in a course | Enroll in a course that includes this subject to open every chapter. |
| Features h2 | Complete Learning Experience | What you get with {subject.name} |
| Features sub | Everything you need to master {subject.name} in one comprehensive package | Lessons, practice and help, chapter by chapter. |
| Curriculum h2 | Complete Course Curriculum | Chapters and topics |
| Curriculum sub | Structured learning path with {n} comprehensive chapters covering all essential topics | {n} chapters, in the order you'll study them. |
| CTA h2 | Ready to Master {subject.name}? | Ready to study {subject.name}? |
| CTA body | Join thousands of students and unlock complete access to all chapters, topics, practice tests, and AI-powered learning tools | Enroll in a course to open every chapter, topic and practice test for this subject. |

## d. Files Haiku may edit
- `src/pages/SubjectDetail.tsx`
- New files only under `src/components/redesign/catalog/` (optional; not to be wired in).
- Do NOT edit: `src/hooks/useSubjectDetail*`, `src/components/ui/**`, `SmartHeader.tsx`, `Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`, `src/components/mobile/**`, `src/components/SEO/**`, `src/lib/**`, `src/index.css`.

## e. Rules for Haiku
- Change only className strings and visible copy. Exceptions: delete the `bg-grid-white/10` overlay div (D4) and the hero image gradient overlay div (D6).
- Keep `useSubjectDetail`, `useSubjectChapterTopics`, `useCheckSubjectEnrollment`, `useSiblingSubjects`, the `useQuery` for `is_coming_soon`, `enrollUrl`, `enrollBlocked`, `totalTopics`, all conditions, `SiblingSubjectNav` props and filtering, and `export default SubjectDetail`.
- Keep imports unchanged; add none.
- Keep routes: `/programs`, `goHome(navigate)`, `/dashboard`, `/course/${slug}`, `/subject/${slug}?course=...`, `enrollUrl`.
- No invented numbers. Chapter/topic counts stay computed.
- Theme colour names only; no `white`, `green`, `amber`, `bg-gradient-to-*`.
