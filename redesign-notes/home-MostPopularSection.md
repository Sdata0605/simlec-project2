# Most popular (src/components/MostPopularSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens and the COURSE-CARD body in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `courses` mapping (incl. fallbacks), `currentIndex`, `nextSlide`/`prevSlide`, `visibleCourses`, early `return null` | KEEP | Do not change the mapping. Hide the invented fallbacks by not rendering them (see 9–11). |
| 2 | Root section | CHANGE | `py-14 md:py-20 bg-background`. |
| 3 | Container | CHANGE | WRAP. |
| 4 | Header block (`text-center mb-12`) | CHANGE | SECTION-HEAD wrapped with a nav row: outer `mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between`; left div `max-w-2xl space-y-2`. |
| 5 | "Trending Now" Badge (Flame, destructive colours) | CHANGE | Replace the Badge look with EYEBROW: `<Badge className="mb-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary border-0 hover:bg-primary/10">`; Flame `w-3 h-3 mr-1`. Copy "Popular". |
| 6 | h2 with coloured span | CHANGE | HOME-H2; inner span keep with `text-primary`. Copy: "Most `<span>`popular`</span>` courses". |
| 7 | Subtitle | CHANGE | BODY `text-base`. Copy: "Featured courses picked from our catalogue." (old text claimed "loved by thousands"). |
| 8 | Desktop prev/next buttons (absolute, `hidden md:flex`) | CHANGE | ROUND-NAV; keep absolute positioning classes and `hidden md:flex`, replace `shadow-lg` with `shadow-soft`. Keep `courses.length > 3` guard and onClick. Add `aria-label="Previous courses"` / `"Next courses"`. |
| 9 | Course Card | CHANGE | COURSE-CARD. Remove `border-2 border-transparent hover:border-primary/20`, `animate-fade-in` may stay. Keep onClick navigate. |
| 10 | Thumbnail wrapper + CourseThumbnail | CHANGE | COURSE-THUMB. |
| 11 | "Coming Soon" badge (`bg-amber-500`) / "Most Popular" badge (destructive) | CHANGE | Coming soon: THUMB-CHIP-SOON, copy "Coming soon". Other: THUMB-CHIP, Flame `w-3 h-3 mr-1 text-primary`, copy "Popular". |
| 12 | Duration overlay (`bg-black/80`, "X Hours") | REMOVE | Value is `duration_months * 50`, invented. |
| 13 | CardContent title, "by instructor" | CHANGE | Per COURSE-CARD body. |
| 14 | Rating row (yellow star, `course.rating` with 4.9 fallback, `(students)`) | REMOVE | |
| 15 | Students count | CHANGE | Per COURSE-CARD meta row: only when `course.students > 0`, "{n} enrolled". |
| 16 | Price block (`₹{price}`, struck `originalPrice`, "% OFF" `bg-success text-white`) | CHANGE | Keep only `₹{course.price.toLocaleString()}` in PRICE with "View course" on the right. REMOVE struck price and "% OFF" (original price falls back to ₹25,000). |
| 17 | CardFooter "Enroll now" | CHANGE | Per COURSE-CARD footer. Copy "Enrol now". |
| 18 | Mobile prev/next row | CHANGE | `flex justify-center gap-2 mt-8 md:hidden`; buttons ROUND-NAV; same aria-labels. |
| 19 | Grid | CHANGE | `grid md:grid-cols-2 lg:grid-cols-3 gap-5`. |

## b. Layout
Paper band. Header row: eyebrow + serif heading + one muted line on the left. Three course cards in a row; round arrow buttons float at the card row edges on desktop, sit under the row on mobile. Cards: 16:9 image with a small white pill label, title, instructor, enrolled count when real, price row, full-width coral pill "Enrol now".

## c. Copy
"Popular" (eyebrow badge), "Most popular courses", "Featured courses picked from our catalogue.", "Coming soon", "Popular" (thumb chip), "by {instructor}", "{n} enrolled", "View course", "Enrol now". Removed: "Trending Now", "Courses loved by thousands of students across India", ratings, hours, "% OFF".

## d. Files Haiku may edit
`src/components/MostPopularSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy (elements marked REMOVE may be deleted; the `students > 0 &&` guard is the only allowed new expression). Keep hooks, state, props, data mapping, routes, exports and imports the same; unused imports stay. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
