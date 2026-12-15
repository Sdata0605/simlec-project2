# Explore programs (src/components/ExploreProgramsSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`. All course data here comes from the backend; keep it.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | State, hooks (`useCategoriesHierarchy`, `useCoursesByHierarchy`), sort, memo, pagination math, handlers | KEEP | |
| 2 | "(Coming Soon)" suffix logic for non-board categories | KEEP | Logic, not styling. |
| 3 | Root section | CHANGE | `id="explore-programs"` KEEP; class `py-14 md:py-20 bg-muted/50 border-y border-border scroll-mt-24`. |
| 4 | Container | CHANGE | WRAP. |
| 5 | h2 "Explore Our Top Programs" | CHANGE | Becomes SECTION-HEAD: EYEBROW `<p>` "Courses", HOME-H2 "Explore programs", BODY `text-base` "Pick a category to see its courses." |
| 6 | Error block | CHANGE | EMPTY card: `rounded-2xl border border-border bg-card shadow-soft p-10 text-center`; icon tile `mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10` with AlertCircle `h-6 w-6 text-destructive`; h3 H3; p BODY `mb-4`; Button `rounded-full`. Keep onClick. |
| 7 | Loading block | CHANGE | `flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground`; Loader2 `h-8 w-8 animate-spin text-primary` (drop `mr-3`). |
| 8 | Main grid | CHANGE | `grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8`. |
| 9 | Sidebar Card | CHANGE | `<Card className="h-fit rounded-2xl border-border bg-card shadow-soft lg:sticky lg:top-24">`; CardContent `p-3`; list `space-y-1`. |
| 10 | Sidebar buttons ("Most Popular" + categories) | CHANGE | Base `w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors`; active `bg-primary text-primary-foreground font-semibold`; idle `text-foreground/80 hover:bg-secondary hover:text-foreground`. Keep onClick, CategoryIcon. |
| 11 | Level-2 filter Card | CHANGE | Drop the Card look: `<Card className="border-0 bg-transparent shadow-none">`, CardContent `p-0`. Badges: base `cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap`; selected (variant default) add nothing else; outline variant gets `border-border bg-card text-foreground hover:bg-secondary`. Because one className is shared by both variants, write it as: `cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap border-border hover:bg-secondary hover:text-foreground` and remove `hover:bg-primary/90`. Keep `variant` ternaries. |
| 12 | Level-3 filter Card | CHANGE | Same as 11 with `px-3 py-1 text-xs`; remove `hover:bg-secondary/90`. |
| 13 | "Showing x-y of n courses" | CHANGE class | `text-sm text-muted-foreground`. Copy: "Showing {a}–{b} of {n} courses" (en dash). |
| 14 | Course grid | CHANGE | `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8`. |
| 15 | Course Card | CHANGE | COURSE-CARD (`rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden`). Link KEEP. |
| 16 | Thumb wrapper (`from-primary/10 to-secondary/10` gradient) | CHANGE | COURSE-THUMB wrapper `relative aspect-[16/9] overflow-hidden bg-muted`; CourseThumbnail class `w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]`. |
| 17 | "Coming Soon" badge (`bg-amber-500`) | CHANGE | THUMB-CHIP-SOON. Copy "Coming soon". |
| 18 | "Free" badge (`bg-green-500`) | CHANGE | `absolute top-3 right-3 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground border-0 hover:bg-accent`. |
| 19 | CardContent | CHANGE | `p-5`; h3 `text-lg font-semibold leading-snug mb-1.5 line-clamp-2 text-foreground group-hover:text-primary transition-colors`; description `text-sm text-muted-foreground mb-3 line-clamp-2`. |
| 20 | Duration + students meta (real DB fields, already conditional) | KEEP data, CHANGE class | Row `flex items-center gap-4 text-xs text-muted-foreground mb-4`. Students copy "{n} enrolled". |
| 21 | Price row | KEEP data, CHANGE class | Row `flex items-center justify-between pt-3 border-t border-border`; price PRICE; struck original price KEEP here (real DB field, only shown when present and higher) `text-xs text-muted-foreground line-through`; "Free" `text-lg font-semibold text-accent`. Button `size="sm" variant="outline"` + `rounded-full border-border`; copy "View details". |
| 22 | Pagination | CHANGE | Row `flex items-center justify-center gap-2 mb-8`; prev/next ROUND-NAV with `size="sm"` kept; page buttons add `rounded-full min-w-9`; active (default variant) unchanged otherwise; outline ones `border-border bg-card`. |
| 23 | "View All Courses" button → `/programs` | CHANGE | BTN-SECONDARY `size="lg"` + `rounded-full border-border bg-card px-6`. Copy "View all courses". |
| 24 | Empty card | CHANGE | EMPTY look: `rounded-2xl border border-border bg-card shadow-soft p-10 text-center`; text BODY `mb-4`; button BTN-SECONDARY. Copy "No courses in this category yet." / "Browse all courses". |

## b. Layout
Muted band. Left-aligned section head. Desktop: sticky category list card on the left (1/4), filters as pill rows plus a 3-column card grid on the right (3/4). Cards: 16:9 image, title, two-line description, small meta, price row with a pill "View details" button. Pagination as round buttons, then the "View all courses" pill centred.

## c. Copy
"Courses" (eyebrow), "Explore programs", "Pick a category to see its courses.", "Unable to load courses" (keep), "We're having trouble connecting. Please try again." (keep), "Try again", "Loading courses…", "Most popular" (sidebar first item), "All" (keep), "All {name}" (keep), "Showing {a}–{b} of {n} courses", "Coming soon", "Free" (keep), "{n} enrolled", "month"/"months" (keep), "View details", "View all courses", "No courses in this category yet.", "Browse all courses".

## d. Files Haiku may edit
`src/components/ExploreProgramsSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy. Keep hooks, state, props, data, routes, exports and imports the same. No hex or raw colour classes (`amber`, `green` go). Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
