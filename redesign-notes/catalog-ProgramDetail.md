# ProgramDetail (src/pages/ProgramDetail.tsx) — routes /course/:slug and /programs/:slug

Tokens: see `_lumora-tokens.md` in this folder.

Page-only components (used by no other page; planned here, section f):
- `src/components/course/FreePreviewCard.tsx`
- `src/components/course/CourseBelowFold.tsx`
- `src/components/course/CourseAIContentSection.tsx`
- `src/components/course/CourseTrustSection.tsx`
- `src/components/program/CourseDemoPlayer.tsx` (lazy-declared in the page but never rendered; restyle only, do not wire it in)

## a. Elements (page)

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `YouTubeFacade` (thumbnail button + play overlay, iframe after click) | CHANGE | Video surface: `bg-black`, `bg-black/20`, `bg-black/30` may stay. Play disc `bg-red-600` -> `bg-primary`; icon `text-white fill-white` -> `text-primary-foreground fill-current`. |
| 2 | `SEOHead`, `courseStructuredData`, meta description/title/keywords | KEEP | Not visible copy. Do not touch. |
| 3 | Loading skeletons (mobile + desktop) | KEEP | Restyle: skeleton blocks `rounded-2xl`. |
| 4 | Not-found states (mobile header + "Program Not Found" + button; desktop) | CHANGE | EMPTY pattern (use `BookOpen` icon in ICON-TILE). |
| M1 | Mobile sticky header (back to /programs, course name) | CHANGE | `bg-background/95 backdrop-blur border-b border-border`; back button `rounded-full bg-card border border-border`. |
| M2 | Mobile breadcrumb | KEEP | Restyle. |
| M3 | Mobile video / banner | KEEP | Frame `rounded-2xl overflow-hidden border border-border shadow-soft`. |
| M4 | Category badges | KEEP | CHIP. |
| M5 | Mobile h2 name + short description | KEEP | |
| M6 | `FreePreviewCard` (not enrolled, free chapters > 0) | KEEP | Component restyled (f). |
| M7 | Stats row (backend rating, backend student_count, duration) | KEEP | Pills `rounded-full bg-secondary`; star `fill-primary text-primary` (no yellow). |
| M8 | "Subjects You'll Master" horizontal scroller | KEEP | Tiles = CARD-HOVER. |
| M9 | "About This Program" card | KEEP | CARD. |
| M10 | `CourseBelowFold` / `CourseAIContentSection` / `CourseTrustSection` | KEEP | Restyled in (f). |
| M11 | "Course Highlights" card | CHANGE | REMOVE the hard-coded "Students / 50,000+" row (the whole `<div>` for it). Other rows keep backend values. |
| M12 | Sticky bottom CTA bar (price / Free, Continue Learning / Coming Soon + "Explore SSLC Program →" / Enroll Now) | CHANGE | Bar `bg-card border-t border-border shadow-soft`. Continue Learning: BTN-ACCENT (no green). Coming Soon badge `bg-accent text-accent-foreground rounded-full`. Keep link `/course/class-10-sslc-karnataka`. |
| M13 | `BottomNav` | KEEP | |
| D1 | `SmartHeader` / `Footer` in Suspense | KEEP | |
| D2 | Desktop breadcrumb | CHANGE | Moves inside the hero band. Links unchanged. |
| D3 | Hero: grid overlay `bg-grid-white/10` | REMOVE | Delete that one `<div>`. |
| D4 | Hero left: category badges, h1, short description, "Subjects:" chips, rating (only if review_count > 1000 and rating >= 4.5), students (only if > 20000), duration, price + strike + "% OFF" + GST, CTA | CHANGE | Coral gradient with light text -> HERO with foreground text. Keep every condition as written (they show backend values only). "% OFF" badge `bg-green-500` -> `bg-accent text-accent-foreground rounded-full`. Free `text-green-400` -> `text-accent`. Continue Learning -> BTN-ACCENT; Enroll Now -> BTN-PRIMARY; Coming Soon `bg-amber-500` -> `bg-accent text-accent-foreground rounded-full`. |
| D5 | Hero right: video facade / banner image + overlay `bg-gradient-to-tr from-primary/50` + floating Sparkles tile `bg-white` | CHANGE | Frame `rounded-2xl overflow-hidden border border-border shadow-soft aspect-video bg-gradient-card`. REMOVE the gradient overlay div and the floating Sparkles tile div. |
| D6 | `FreePreviewCard` below hero | KEEP | |
| D7 | "Subjects You'll Master" card grid | CHANGE | CARD with plain header (no `bg-gradient-to-r`); subject tiles CARD-HOVER, drop `hover:scale-[1.02]`, `border-2`, `bg-gradient-to-br`. Fallback icon tile = ICON-TILE (`h-12 w-12 md:h-14 md:w-14`). |
| D8 | "About This Program" | KEEP | CARD; text BODY `md:text-base leading-relaxed`. |
| D9 | Below-fold components | KEEP | (f). |
| D10 | Sticky sidebar price card (price, GST, strike, "Save ₹x", CTA) | CHANGE | CARD `p-6` with `border-primary/30`; no gradient. "Save" badge -> `bg-accent text-accent-foreground rounded-full`. Free -> `text-accent`. CTA as D4 (`w-full`). |
| D11 | Sidebar "Course Highlights" (subjects count, duration, backend student_count, backend rating) | KEEP | CARD; rows `border-b border-border`; star `fill-primary text-primary`. |
| D12 | Sidebar "This Course Includes" (backend `course_includes`) | KEEP | CARD; no gradient header; check icon `text-accent`. |
| D13 | Final CTA section | CHANGE | `bg-gradient-primary text-primary-foreground` band -> keep a band but make it a CARD-like block inside WRAP: `rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center`. Copy rewritten (c). Buttons: Continue Learning `bg-card text-foreground hover:bg-card/90 rounded-full`; Coming Soon `bg-card text-foreground rounded-full`; Get Started `bg-card text-primary hover:bg-card/90 rounded-full`. |

## b. Layout

Mobile (`min-h-screen bg-background pb-36`): sticky header -> breadcrumb `px-4 py-2 text-xs` -> media `mx-4 mt-3` -> info block `px-4 mt-4 space-y-3` (chips, `h2 text-xl font-semibold`, BODY description, FreePreviewCard, stats pills) -> sections `px-4 mt-5 space-y-5` (subjects scroller with tiles `w-36`, About card, below-fold components, Highlights card) -> fixed CTA bar `bottom-16` -> BottomNav. All cards `p-4`, titles H3 with icon in `text-primary`.

Desktop (`min-h-screen flex flex-col bg-background`):
1. Hero `bg-gradient-hero border-b border-border`, WRAP `py-8 md:py-12`, breadcrumb row on top (`text-sm text-muted-foreground mb-6`), then `grid lg:grid-cols-2 gap-8 items-center`. Left `space-y-4`: chips, H1 (`text-3xl md:text-4xl`), BODY `md:text-base`, subjects strip (`flex flex-wrap gap-2 items-center`, label `text-xs font-semibold text-muted-foreground`, chips CHIP), stat pills (`rounded-full bg-card border border-border px-3 py-1 text-sm`), price row (price `text-3xl font-semibold text-foreground` + SERIF, strike `text-lg text-muted-foreground line-through`, GST BODY), CTA. Right: media frame.
2. FreePreviewCard.
3. WRAP `py-10 grid lg:grid-cols-3 gap-8`: main `lg:col-span-2 space-y-8` (Subjects, About, below-fold); sidebar `lg:sticky lg:top-24 h-fit space-y-6` (price card, Highlights, Includes).
4. Final CTA: WRAP `pb-16` containing the gradient-primary block.

## c. Copy (page)

| Where | Old | New |
|---|---|---|
| Not found header (mobile) | Not Found | Not found |
| Not found title | Program Not Found | We couldn't find this course |
| Not found body | The program you're looking for doesn't exist. | The link may be old, or the course is no longer listed. |
| Not found button mobile / desktop | Browse Programs / Browse All Programs | Browse courses |
| Breadcrumb | Home / Programs | keep |
| Subjects heading (both) | Subjects You'll Master | Subjects in this course |
| Subjects sub (desktop) | Click on any subject to explore the complete curriculum | Open a subject to see every chapter and topic. |
| Mobile subject tile link | Explore | View |
| Desktop subject tile link | Explore Curriculum → | See chapters → |
| Hero subjects label | Subjects: | Subjects |
| Hero reviews | `({n} reviews)` | `({n} reviews)` keep |
| Hero students | `{n} students` | keep |
| `% OFF` | `{x}% OFF` | `{x}% off` |
| GST note | incl. 18% GST | keep |
| Free | Free | keep |
| About heading | About This Program | About this course |
| Highlights heading | Course Highlights | At a glance |
| Highlights labels | Subjects / Duration / Students / Rating | keep (mobile Students row removed) |
| Save badge | Save ₹{diff} | You save ₹{diff} (computed, keep expression) |
| Includes heading | This Course Includes | What's included |
| Continue Learning | Continue Learning | Continue learning |
| Coming Soon | Coming Soon | Coming soon |
| SSLC link | Explore SSLC Program → | See the SSLC course → |
| Enroll Now | Enroll Now | Enroll now |
| Final CTA h2 | Ready to Transform Your Learning Journey? | Ready to start {course.name}? |
| Final CTA body | Join thousands of students who have achieved their goals with {course.name} | Enroll once and get every subject, chapter and practice test in this course. |
| Final CTA button | Get Started Today | Enroll now |
| Video aria/titles | `Play ${title}`, `${course.name} video`, `... promotional video` | keep |

## d. Files Haiku may edit
- `src/pages/ProgramDetail.tsx`
- The five page-only components listed at the top (className and copy only).
- New files only under `src/components/redesign/catalog/` (optional; not to be wired in, see e).
- Do NOT edit: `src/components/ui/**`, `SmartHeader.tsx`, `Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`, `src/components/mobile/**`, `src/components/SEO/**`, `src/components/learning/**` (used by CourseDemoPlayer), `src/components/course/PurchaseRequiredDialog.tsx`, `src/components/course/QuotaExhaustedDialog.tsx` (Learning page), `src/hooks/**`, `src/lib/**`, `src/index.css`.

## e. Rules for Haiku
- Change only className strings and visible copy. Exceptions allowed by this spec: delete the mobile "Students 50,000+" row (M11), the `bg-grid-white/10` overlay (D3), and the banner gradient overlay + floating Sparkles tile (D5).
- Keep both `useQuery` calls, `useCourseFreeAccess`, `useMemo` structured data, `useIsMobile`, the lazy `lazyWithRetry` declarations (incl. the unused `CourseDemoPlayer`), all derived values, all conditions (`isEnrolled`, `is_coming_soon`, `review_count > 1000`, `student_count > 20000`, `freeChapterCount > 0`), props passed to child components, and `export default ProgramDetail`.
- Keep imports unchanged (unused `Sparkles` may stay). Do not add imports.
- Keep routes: `/programs`, `/`, `goHome(navigate)`, `/subject/${subject.slug}?course=${slug}`, `/enroll/${course.slug}`, `/learning/${course.id}`, `/course/class-10-sslc-karnataka`.
- Prices, discounts, ratings and student counts come only from `course.*`. Never type a number.
- Theme colour names only. `bg-black*` allowed only inside `YouTubeFacade`.

## f. Page-only components

### FreePreviewCard.tsx — KEEP logic, CHANGE style
- Outer wrapper `container mx-auto px-4 mt-6` -> `container mx-auto max-w-6xl px-4 md:px-6 mt-6`.
- Button: CARD-HOVER + `group relative block w-full text-left overflow-hidden p-5 md:p-6 border-primary/30 bg-gradient-card`. Drop `border-2`, `bg-gradient-to-r ...`, `hover:scale-[1.01]`.
- Blur blob div `bg-primary/20 blur-3xl`: CHANGE to `bg-accent/10 blur-3xl` (keep the div).
- Icon tile `h-14 w-14 rounded-2xl bg-primary text-primary-foreground` keep (drop `shadow-md` -> `shadow-soft`).
- Eyebrow line: EYEBROW (accent). Sparkles icon `text-accent`.
- Copy: "Free Preview Available" -> "Free preview"; "Try {n} chapter(s) free" keep; "Get a real feel of the course experience before you buy." -> "Watch the first lessons before you decide."; "Preview now" -> "Start preview".

### CourseBelowFold.tsx — KEEP structure, CHANGE style and copy
- All Cards: CARD (desktop and mobile); remove `border-2`, `bg-gradient-to-br from-primary/5 to-background`. Mobile header/content padding `p-4`.
- Titles H3 (mobile) / H2 (desktop), icons `text-primary`.
- Feature tiles: CARD-QUIET `p-3`; icon box = ICON-TILE (`h-9 w-9` mobile `h-8 w-8`). Desktop hover `hover:bg-muted` keep.
- Check icons `text-accent`.
- Accordion items `rounded-xl border border-border px-4 bg-card`.
- Copy: "What You'll Learn" -> "What you'll learn"; "Course Features" -> "How you'll learn"; "This Course Includes" -> "What's included"; "FAQs" -> "Questions"; "Frequently Asked Questions" -> "Common questions".
- `features` array copy (titles keep, descriptions change): Live Classes -> "Join scheduled live sessions"; Study Materials -> "Notes and resources for each chapter"; Practice Tests -> "Chapter tests and mock tests"; Doubt Support -> "Ask the AI tutor while you study" (removes "24/7"); Certificates -> "Earn a certificate when you finish"; Progress Tracking -> "See how far you've come".

### CourseAIContentSection.tsx — KEEP structure, CHANGE style and copy
- Section `space-y-6` keep; each Card -> CARD; titles H2 (`text-lg md:text-xl`), icons `text-primary`; check icons `text-accent`.
- Comparison tiles `rounded-lg border p-3` -> CARD-QUIET `p-4`; label EYEBROW; traditional line BODY `text-xs line-through`; ours `text-sm font-medium text-foreground`.
- Copy changes (remove invented claims):
  - Intro under "What Will You Learn in {courseName}?": -> "Lessons, practice and an AI tutor for each topic in this course." Title -> "What you'll learn in {courseName}".
  - Title "Who Is {courseName} For?" -> "Who {courseName} is for".
  - SSLC item 2 "Students who want to score 90+ in Maths, Science, and Social Studies" -> "Students who want steady practice in Maths, Science and Social Studies".
  - SSLC item 3 / defaultAudience item 3 "...affordable, high-quality..." -> "Parents looking for a structured online option".
  - SSLC item 4 "Students who need 24/7 doubt clearing in Kannada, Hindi, or English" -> "Students who want help with doubts while they study".
  - JEE item 4 "affordable alternatives to expensive coaching centres" -> "Students who want structured practice they can do from home".
  - defaultAudience item 4 "Students who need 24/7 doubt clearing and practice tests" -> "Students who want practice tests and help with doubts".
  - Other audience lines: keep.
  - Title "How Does AI Personalization Work in {courseName}?" -> "How the AI tutor helps in {courseName}".
  - Paragraph -> "The AI tutor follows your progress in {courseName}. It points out weak topics, suggests practice questions and explains answers step by step."
  - Bullets: 1 keep; 2 "Instant AI doubt clearing — ask questions anytime, get answers in seconds" -> "Ask a question about a topic and get an explanation"; 3 keep; 4 "Progress tracking with actionable insights for parents and students" -> "Progress tracking for students and parents".
  - Title "Why Choose {courseName} Over Traditional Coaching?" -> "{courseName} compared with classroom coaching".
  - Row Cost: traditional "₹30,000–₹1,00,000/year" -> "Varies by centre"; ours template -> `` price ? `₹${price.toLocaleString()}${savings ? ` (${savings}% off)` : ""} incl. GST` : "See the price above" `` (drops "/year"; price still from props).
  - Row Doubt Clearing: traditional keep; ours "24/7 AI-powered, instant responses" -> "AI tutor available whenever you study".
  - Rows Personalisation / Accessibility: keep.

### CourseTrustSection.tsx — KEEP badges logic, CHANGE style and copy
- Section `py-8 border-y bg-muted/30` -> CARD-QUIET `p-6`.
- Badges `rounded-full bg-card border border-border px-3 py-1.5 text-xs font-medium`; icon `text-primary`. Rating/student badges stay (values from props).
- Eyebrow "Backed by India's Top Educators" -> EYEBROW "How we build our courses".
- Body "Our AI tutors are trained on curriculum-aligned content reviewed by expert educators from across India. All learning material follows official board syllabi." -> "Course content follows the official syllabus for each board or exam, and the AI tutor answers from that content."
- Badge label "AI-Powered" -> "AI tutor included".

### CourseDemoPlayer.tsx — not rendered today; restyle only
- Section container -> `container mx-auto max-w-6xl px-4 md:px-6 py-8`.
- Sparkles `text-amber-500` -> `text-accent`. Badge `bg-amber-500 hover:bg-amber-500 text-white` -> `rounded-full bg-accent text-accent-foreground hover:bg-accent`.
- Frame `rounded-xl border-2 border-primary/20 bg-gradient-to-br ...` -> `rounded-2xl border border-border bg-gradient-card shadow-soft`. `hover:bg-black/5` -> `hover:bg-foreground/5`.
- Copy: "Watch a Free Demo" -> "Watch a free demo"; "DEMO" -> "Demo"; "Click to play" -> "Tap to play"; "Loading demo..." -> "Loading demo…"; "Failed to load demo" -> "The demo could not load"; "Unknown error" keep; "Demo Lecture" keep.
