# Top courses (src/components/TopCourses.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens and the COURSE-CARD body in `home-Index.md`. Same card as `home-MostPopularSection.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `useFeaturedCourses('top_courses', shouldFetch)`, mapping (incl. fallbacks and `level: "Popular"`), slide state, `visibleCourses`, early `return null` | KEEP | |
| 2 | Root section | CHANGE | `py-14 md:py-20 bg-background`. |
| 3 | Container | CHANGE | WRAP. |
| 4 | Header block | CHANGE | Same header row as MostPopularSection: outer `mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between`, left `max-w-2xl space-y-2`. |
| 5 | Badge "Popular Courses" | CHANGE | Same pill-eyebrow classes as MostPopular item 5 (no icon). Copy "Top picks". |
| 6 | h2 "Top Courses" | CHANGE | HOME-H2; span `text-primary`. Copy "Top `<span>`courses`</span>`". |
| 7 | Subtitle "…All at ₹2,950 incl. GST" | CHANGE | BODY `text-base`. Copy "Courses for board exams and entrance tests. Prices are on each course." |
| 8 | Error block | CHANGE | EMPTY card (`rounded-2xl border border-border bg-card shadow-soft p-10 text-center`), icon tile `mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10` + AlertCircle `h-6 w-6 text-destructive`; H3; BODY; Button `rounded-full`. Copy "Unable to load top courses" KEEP, "Try again". |
| 9 | Loading block | CHANGE | `flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground`; Loader2 `h-8 w-8 animate-spin text-primary`. Copy "Loading courses…". |
| 10 | Prev/next (desktop and mobile) | CHANGE | ROUND-NAV, `shadow-soft` in place of `shadow-lg`; aria-labels "Previous courses" / "Next courses". |
| 11 | Grid + Card | CHANGE | Grid `grid md:grid-cols-2 lg:grid-cols-3 gap-5`; Card COURSE-CARD. |
| 12 | Thumbnail | CHANGE | COURSE-THUMB. |
| 13 | "Coming Soon" (amber) / `{course.level}` badge | CHANGE | THUMB-CHIP-SOON "Coming soon" / THUMB-CHIP `{course.level}`. |
| 14 | Duration overlay `bg-black/80` "X Hours" | REMOVE | Invented (`duration_months * 50`). |
| 15 | Title, "by instructor" | CHANGE | COURSE-CARD body. |
| 16 | Rating row (star, 4.9 fallback) | REMOVE | |
| 17 | Students count | CHANGE | Only when `course.students > 0`, "{n} enrolled". |
| 18 | Price, struck original, "% OFF" | CHANGE | PRICE only; REMOVE struck price and "% OFF". |
| 19 | "+ Optional AI Tutoring & Live Classes add-ons available" | REMOVE | Not verifiable per course. |
| 20 | Footer "Enroll now" | CHANGE | COURSE-CARD footer, copy "Enrol now". |

## b. Layout
Identical to Most popular: header row left, 3-up course cards, round arrows. Paper background.

## c. Copy
"Top picks", "Top courses", "Courses for board exams and entrance tests. Prices are on each course.", "Unable to load top courses", "We're having trouble connecting. Please try again." (keep), "Try again", "Loading courses…", "Coming soon", "by {instructor}", "{n} enrolled", "View course", "Enrol now".

## d. Files Haiku may edit
`src/components/TopCourses.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy (REMOVE items may be deleted; the `students > 0 &&` guard is allowed). Keep hooks, state, props, data mapping, routes, exports and imports the same; unused imports stay. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
