# Bestsellers (src/components/BestsellersSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens and the COURSE-CARD body in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `useFeaturedCourses('bestsellers', …)`, `useMemo` mapping (fallbacks, `instructorRole: "Expert"`), `currentIndex`, early `return null` | KEEP | |
| 2 | Root section (primary gradient) | CHANGE | `py-14 md:py-20 relative overflow-hidden bg-secondary/40 border-y border-border`. |
| 3 | `bg-grid-white` pattern div | REMOVE | |
| 4 | Container | CHANGE | WRAP + `relative`. |
| 5 | Error block (white text/border) | CHANGE | `text-center py-12`; p BODY `mb-4`; Button BTN-SECONDARY (`variant="outline"` + `rounded-full border-border bg-card`). Copy "Unable to load bestsellers. Please try again." KEEP, button "Retry" KEEP. |
| 6 | Loading block (white) | CHANGE | `flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground`; Loader2 `h-8 w-8 animate-spin text-primary`. Copy "Loading bestsellers…". |
| 7 | Two-column grid | CHANGE | `grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center`. |
| 8 | Left column `text-white` | CHANGE | `space-y-5 text-foreground`. |
| 9 | "Top Rated" badge (white star) | CHANGE | Pill-eyebrow: `<Badge className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent border-0 hover:bg-accent/10">`; Star `w-3.5 h-3.5 mr-1.5` (no fill). Copy "Bestsellers". |
| 10 | h2 | CHANGE | `text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-foreground`. Copy "Our bestseller list". |
| 11 | Paragraph ("chosen by thousands…") | CHANGE | `text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg`. Copy "Featured courses to start with. Open one to see the lessons, tests and price." |
| 12 | "View More Courses" button → `/programs` | CHANGE | BTN-PRIMARY `size="lg"` + `rounded-full px-6 shadow-soft group`. ChevronRight keep. Copy "See all courses". |
| 13 | Decorative GraduationCap | REMOVE | |
| 14 | Carousel track + slides | KEEP structure and inline `transform` style | Slide wrapper `w-full flex-shrink-0 px-1`. |
| 15 | Card (`bg-white hover:shadow-2xl`) | CHANGE | COURSE-CARD (`rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden`). Link KEEP. |
| 16 | Thumbnail + `from-black/60` overlay | CHANGE / REMOVE | COURSE-THUMB; REMOVE the black gradient overlay div. |
| 17 | "Coming Soon" (amber) | CHANGE | THUMB-CHIP-SOON, "Coming soon". |
| 18 | "Bestseller" badge (top-right) | CHANGE | THUMB-CHIP but `right-3 left-auto`: `absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground border-0`. Copy "Bestseller" KEEP. |
| 19 | CardContent | CHANGE | `p-5 md:p-6 space-y-4`; title per COURSE-CARD. |
| 20 | Instructor avatar (`bg-gradient-primary text-white`) | CHANGE | `w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold`; name `text-sm font-medium text-foreground`; role line copy "Instructor" (static text in place of `{course.instructorRole}`), class `text-xs text-muted-foreground`. |
| 21 | Five yellow stars + `course.rating` (5.0 fallback) | REMOVE | |
| 22 | Students count | CHANGE | Only when `course.students > 0`: `flex items-center gap-1.5 text-sm text-muted-foreground`, "{n} enrolled". |
| 23 | Duration "X Hours of content" | REMOVE | Invented. |
| 24 | Price block | CHANGE | Row `pt-4 border-t border-border flex items-center justify-between`; PRICE; right "View course" `text-sm font-medium text-primary`. REMOVE struck price, "% OFF", and the "+ Optional AI Tutoring & Live Classes add-ons" line. |
| 25 | Dots | CHANGE | Row `flex justify-center gap-2 mt-6`; active `bg-primary w-8`, idle `bg-foreground/20 w-2 hover:bg-foreground/40`; base `h-2 rounded-full transition-all`. Keep aria-labels. |

## b. Layout
Soft secondary band. Left: teal eyebrow, serif heading, one muted paragraph, coral pill button. Right: one large course card at a time in the existing sliding carousel, dots underneath. No dark or coral full-bleed background.

## c. Copy
"Bestsellers", "Our bestseller list", "Featured courses to start with. Open one to see the lessons, tests and price.", "See all courses", "Coming soon", "Bestseller", "Instructor", "{n} enrolled", "View course", "Unable to load bestsellers. Please try again.", "Retry", "Loading bestsellers…".

## d. Files Haiku may edit
`src/components/BestsellersSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy (REMOVE items may be deleted; `students > 0 &&` guard allowed). Keep hooks, state, props, data mapping, routes, exports and imports the same; unused imports stay. No hex, no `white`/`black`/`yellow`/`amber` classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
