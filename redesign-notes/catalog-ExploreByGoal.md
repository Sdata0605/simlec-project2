# ExploreByGoal (src/pages/ExploreByGoal.tsx) — route /explore/:goalSlug

Tokens: see `_lumora-tokens.md` in this folder.
Page-only components: none. `CategorySelector` lives in `src/components/admin/` and is used by many admin pages: do NOT edit it; style only its wrapper.

Same layout serves mobile and desktop (`pb-20 md:pb-0` + `BottomNav`).

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading skeleton (title, line, 6 cards) | KEEP | Cards `rounded-2xl`. Page wrapper add `bg-background`. |
| 2 | Not-found ("Goal Not Found", text, "Back to Home") | CHANGE | EMPTY pattern with `BookOpen` icon in ICON-TILE. |
| 3 | `SEOHead` | KEEP | |
| 4 | `SmartHeader`, `Footer`, `BottomNav` | KEEP | |
| 5 | Hero (goal.name h1, goal.description) | CHANGE | HERO + EYEBROW + H1 + BODY. |
| 6 | `CategorySelector` filter | KEEP | Wrap in CARD `p-4 md:p-5 max-w-md`. Props: change only the `label` and `allOptionLabel` strings (c). |
| 7 | Empty list text | CHANGE | EMPTY pattern (BookOpen icon, no button needed; or BTN-SECONDARY is not possible without new handler, so no button). |
| 8 | Count heading "N Course(s) Available" | CHANGE | H2 + copy. |
| 9 | Course card (thumb, Coming Soon badge, name, short_description, subjects count, duration, backend student_count, backend rating, price, original price, GST note, "View Details") | KEEP | Restyle. Coming Soon `bg-amber-500 ... hover:bg-amber-600` -> `rounded-full bg-accent text-accent-foreground hover:bg-accent`. Star `fill-yellow-400 text-yellow-400` -> `fill-primary text-primary`. Badges: subjects CHIP, others `rounded-full border-border`. |
| 10 | Price display `₹{course.price_inr || 0}` | CHANGE (copy only) | Backend value kept. When price is 0 it currently shows "₹0"; see "could not decide" note — leave the expression as is. |

## b. Layout

- Page `min-h-screen flex flex-col bg-background pb-20 md:pb-0`.
- Hero `bg-gradient-hero border-b border-border` (mobile add `rounded-b-3xl`), WRAP `py-10 md:py-14 space-y-3`: EYEBROW "Explore by goal", H1 (`md:text-5xl` allowed), BODY `md:text-lg max-w-3xl`.
- Section WRAP `py-8 md:py-12 space-y-8`: filter CARD; then count H2; then grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5`.
- Card: CARD-HOVER `overflow-hidden`. Thumb `aspect-video bg-gradient-card relative`; image hover scale may stay. CardContent `p-5 space-y-3`: name H3 `text-lg line-clamp-2`, description BODY `line-clamp-2 md:line-clamp-3`, badge row `flex flex-wrap gap-2`, footer `flex items-center justify-between pt-3 border-t border-border` with price `text-xl font-semibold text-foreground`, strike `text-sm text-muted-foreground line-through`, GST `text-xs text-muted-foreground`, and button BTN-PRIMARY `size="sm"`.
- Empty: EMPTY.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found title | Goal Not Found | We couldn't find this goal |
| Not found body | The goal you're looking for doesn't exist or is no longer available. | The link may be old, or this goal is no longer listed. |
| Not found button | Back to Home | Back to home |
| Hero eyebrow (new) | — | Explore by goal |
| Filter label | Filter by Category | Filter by category |
| Filter all option | All Categories | All categories |
| Empty | No courses found for this goal{ in the selected category}. | No courses for this goal yet{ in this category}. (keep the conditional; change only the literal text pieces) |
| Count | `{n} Course{s} Available` | `{n} course{s} for this goal` (keep plural expression) |
| Subjects badge | `{n} Subject{s}` | `{n} subject{s}` |
| Duration | month / months | keep |
| Coming Soon | Coming Soon | Coming soon |
| GST note | incl. 18% GST | keep |
| Button | View Details | View course |

## d. Files Haiku may edit
- `src/pages/ExploreByGoal.tsx`
- New files only under `src/components/redesign/catalog/` (optional; not to be wired in).
- Do NOT edit: `src/components/admin/**` (incl. `CategorySelector`), `src/hooks/**`, `src/components/ui/**`, `SmartHeader.tsx`, `Header.tsx`, `Footer.tsx`, `src/components/mobile/**`, `src/components/SEO/**`.

## e. Rules for Haiku
- Change only className strings and visible copy (incl. the two string props on `CategorySelector`).
- Keep `useParams`, `useNavigate`, `selectedCategory` state, `useCoursesByGoal`, `useAdminCategories` (unused `categories` stays), `goHome(navigate)`, `/course/${course.slug}` links, SEOHead props, and `export default ExploreByGoal`.
- Keep imports unchanged; add none.
- Prices/ratings/student counts only from `course.*`.
- Theme colour names only; no `amber`, `yellow`, `bg-gradient-to-*`.
