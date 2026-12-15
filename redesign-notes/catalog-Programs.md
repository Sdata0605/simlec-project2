# Programs (src/pages/Programs.tsx) — routes /programs, /programs/:categorySlug, /programs/:categorySlug/:subcategorySlug, /programs/:categorySlug/:subcategorySlug/:subsubcategorySlug (also ?category=&subcategory=&subsubcategory=&page=&q= query form)

Tokens: see `_lumora-tokens.md` in this folder.
Page-only components used: none from src/components/program|course. `MobileCategorySheet` (src/components/mobile) is shared territory: do not edit it.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `ProgramsTrustBadges` (50,000+ Students, 4.9 Rating, 24/7 AI Support, From ₹2,950/yr) | REMOVE | Every badge is an invented claim or invented price. Delete the component and its single usage (line ~609 and its wrapping `<div className="container ...">`). Leave the lucide imports in place even if unused. |
| 2 | `CategoryAIContent` (question + answer per parent category) | CHANGE | Keep the map keys and the `return null` fallback. Rewrite answers (section c): no "50,000+", no "90+", no "₹2,950/year", no "24/7". Restyle as CARD-QUIET. |
| 3 | `SEOHead` + all SEO memos (title, description, keywords, canonical, breadcrumb, CollectionPage) | KEEP | Not visible copy. Do not touch. |
| M1 | Mobile header (back button, h1 = category name or "Browse Courses", search input) | CHANGE | Coral gradient with `text-white` -> HERO band with foreground text. |
| M2 | `MobileCategorySheet` | KEEP | Props unchanged. |
| M3 | Count + sort row ("Loading..." / "N courses", Select) | KEEP | Restyle. |
| M4 | Mobile skeleton (4 rows) | KEEP | Wrap rows in CARD. |
| M5 | Mobile course row (thumb, Enrolled badge, backend rating badge, name, short_description / instructor fallback, price / original price / GST / Free) | KEEP | Restyle. Enrolled badge `bg-green-500 text-white` -> STATUS-OK. Rating badge: keep (backend `course.rating`), drop `fill-yellow-400 text-yellow-400` -> `fill-primary text-primary`. "Free" `text-green-600` -> `text-accent`. Fallback text "Expert Instructor" CHANGE (c). |
| M6 | Mobile empty state + "Clear Filters" | CHANGE | EMPTY pattern (no icon import needed; use the existing `Search` icon). |
| M7 | "Load More" | KEEP | BTN-SECONDARY `w-full`. |
| M8 | `BottomNav` | KEEP | |
| D1 | `SmartHeader`, `Footer` | KEEP | |
| D2 | Breadcrumb bar (Home > Programs > cat > subcat > subsubcat) | CHANGE | Moves inside the hero band (no separate grey bar). Links/conditions unchanged. |
| D3 | Hero (h1 = selected name or "All Programs", description or fallback) | CHANGE | HERO + EYEBROW + H1 + BODY. |
| D4 | "Browse by Category" + Tabs (shown when no category) | CHANGE | Keep `Tabs`/`TabsTrigger` and their onClick; restyle TabsList as a transparent chip row, triggers as chips (active = CHIP-ACTIVE via `data-[state=active]:`). `category.icon` emoji is backend data: keep. |
| D5 | Level-2 "Choose Subcategory" cards incl. "All" card | CHANGE | Restyle to CARD-HOVER tiles; drop `hover:scale-105 border-2`. Emoji fallbacks `📚` / `📖` KEEP (data markers) but sit in ICON-TILE. |
| D6 | Level-3 "Choose Specific Category" cards incl. "All" card | CHANGE | Same as D5. |
| D7 | Search input + count + sort Select | CHANGE | Put in one CARD toolbar row on md+. |
| D8 | Desktop skeleton grid (8) | KEEP | Cards become CARD. |
| D9 | Desktop course card (thumb, Enrolled / Free badge, name, description, duration, backend student_count, price / original / GST / Free) | KEEP | Restyle. `bg-green-500` badges -> STATUS-OK (Enrolled) and `bg-accent text-accent-foreground` (Free). `text-green-600` Free -> `text-accent`. Drop `hover:scale-[1.02]`. |
| D10 | Pagination (prev, numbers, ellipsis, next) | KEEP | Buttons `rounded-full`; active page default variant, others outline `border-border`. |
| D11 | Desktop empty state + "Clear All Filters" | CHANGE | EMPTY pattern with `Search` icon. |

## b. Layout

Mobile:
- Header: `bg-gradient-hero border-b border-border rounded-b-3xl px-4 pt-10 pb-6 text-foreground`. Back button: ghost icon `rounded-full bg-card border border-border text-foreground hover:bg-muted`. Title `text-lg font-semibold text-foreground`. Search input: `pl-11 h-11 rounded-full bg-card border border-border shadow-soft text-sm`.
- Body `min-h-screen bg-background pb-24`, `pt-4`. Count/sort row `px-4 mb-3`; SelectTrigger `rounded-full border-border h-8 text-xs w-[120px]`.
- List `px-4 space-y-3`. Row = CARD `overflow-hidden active:scale-[0.99] transition-transform`, inner `flex gap-3 p-3`. Thumb `h-20 w-20 rounded-xl overflow-hidden bg-gradient-card`. Badges inside thumb: `rounded-full px-1.5 py-0.5 text-[9px] font-medium` (Enrolled = STATUS-OK + `border`; rating = `bg-card/90 text-foreground`). Name `text-sm font-semibold text-foreground line-clamp-2`; sub-line `text-[11px] text-muted-foreground`. Price `font-semibold text-foreground text-sm`, strike `text-[10px] text-muted-foreground line-through`, GST note `text-[10px] text-muted-foreground`.
- Empty: EMPTY with smaller padding `p-8`.

Desktop (`main` = PAGE):
1. Hero band `bg-gradient-hero border-b border-border`, inner WRAP `py-8 md:py-10 space-y-3`: breadcrumb row (`text-sm text-muted-foreground`, links `hover:text-primary`, current item `text-foreground font-medium`), EYEBROW "Course catalogue", H1, BODY description `max-w-2xl`.
2. WRAP `py-8 space-y-8`, sections in this order:
   - CategoryAIContent (when a parent category is selected): CARD-QUIET `p-5 md:p-6 max-w-3xl`, question H2-size `text-lg md:text-xl font-semibold`, answer BODY `leading-relaxed`. Its own outer `<section className="container ...">` becomes `<section>` with no container (it is already inside WRAP) — this is a className change only.
   - Browse by Category (no category): H2 + chip row `flex flex-wrap gap-2 bg-transparent p-0 h-auto`; each trigger `rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary`.
   - Subcategory / sub-subcategory grids: H2, grid `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4`; tile CARD-HOVER `cursor-pointer hover:border-primary/40`, CardContent `p-5 text-center`, emoji inside `inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl mb-3`, name H3 `text-sm`, description `text-xs text-muted-foreground line-clamp-2`.
   - Toolbar: CARD `p-3 md:p-4 flex flex-col md:flex-row md:items-center gap-3`; search `relative flex-1`, Input `pl-9 rounded-full border-border bg-background`; right side count BODY + SelectTrigger `rounded-full border-border w-[180px]`.
   - Course grid `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5`. Card = CARD-HOVER `h-full overflow-hidden`. Thumb `relative h-44 bg-gradient-card`. Badge top-right `rounded-full`. CardContent `p-5 space-y-3`; name H3 `text-base line-clamp-2`; description BODY `line-clamp-2`; meta row `text-xs text-muted-foreground` with icons `text-accent`; price row `pt-3 border-t border-border`, price `text-lg font-semibold text-foreground`.
   - Pagination `mt-8`.
   - Empty: EMPTY.

## c. Copy

| Where | Old | New |
|---|---|---|
| Mobile h1 fallback | Browse Courses | Browse courses |
| Search placeholder (both) | Search courses... | Search courses |
| Mobile sort items | Newest / Popular / Price ↑ / Price ↓ | Newest / Popular / Price: low to high / Price: high to low |
| Mobile sort placeholder | Sort | Sort |
| Count (both) | Loading... / `${totalCount} courses` | Loading… / `${totalCount} courses` (keep) |
| Mobile course fallback line | Expert Instructor | Lumora course |
| Enrolled badge (mobile) | ✓ Enrolled | Enrolled |
| Enrolled badge (desktop) | Enrolled | Enrolled |
| Free (all) | Free | Free |
| GST note | incl. 18% GST | incl. 18% GST (keep) |
| Empty title | No courses found | No courses match yet |
| Empty body | Try adjusting your search or filters | Try another search word or clear the filters. |
| Empty button mobile / desktop | Clear Filters / Clear All Filters | Clear filters / Clear filters |
| Load More | Load More | Show more courses |
| Breadcrumb | Home / Programs | Home / Programs (keep) |
| Hero eyebrow (new) | — | Course catalogue |
| Hero h1 fallback | All Programs | All programs |
| Hero description fallback | Explore our comprehensive courses designed for your success | Browse every Lumora course by category, then open one to see its subjects and price. |
| Browse heading | Browse by Category | Browse by category |
| Tab "all" | All Programs | All programs |
| Level-2 heading | Choose Subcategory | Pick a subcategory |
| Level-3 heading | Choose Specific Category | Narrow it down |
| "All" tile title | All | All |
| "All" tile sub (L2) | View all courses | See every course here |
| "All" tile sub (L3) | View all {selectedSubcategory?.name} | All of {selectedSubcategory?.name} |
| Sort desktop | Newest First / Most Popular / Price: Low to High / Price: High to Low; placeholder "Sort by" | Newest first / Most popular / Price: low to high / Price: high to low; "Sort by" |
| Duration | month / months | keep |
| Students meta | `{n} students` (backend) | keep |
| CategoryAIContent "Board Exams" answer | (claims 50,000+, 90+, ₹2,950/year, 24/7) | Lumora's board exam courses for SSLC (10th) and PUC follow the board syllabus chapter by chapter, with video lessons, an AI tutor for doubts and board-pattern practice tests. Open a course below to see its subjects and current price. |
| "Entrance Exams" answer | (round the clock, expert-curated, affordable) | Lumora's NEET and JEE courses combine chapter-wise lessons, practice tests and an AI tutor that explains each step. Open a course below to see what it covers and its current price. |
| "Professional Courses" answer | keep facts | Lumora offers preparation for Pharmacy (D.Pharm and B.Pharm) and Nursing (GNM and B.Sc Nursing) with curriculum-aligned lessons, practice questions and an AI tutor for doubts. |
| "Skill Development" answer | (industry-relevant, affordable) | Lumora's skill courses pair short lessons with practice and an AI tutor, so you can learn at your own pace. Open a course below to see what it covers. |
| CategoryAIContent questions | keep all four | keep (SEO-relevant, no claims) |

## d. Files Haiku may edit
- `src/pages/Programs.tsx`
- New files only under `src/components/redesign/catalog/` (optional; see rule e about imports).
- Do NOT edit: `src/components/mobile/**` (incl. `MobileCategorySheet`, `BottomNav`), `SmartHeader.tsx`, `Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`, `src/components/ui/**`, `src/components/SEO/**`, `src/hooks/**`, `src/lib/**`, `src/index.css`, `tailwind.config.ts`.

## e. Rules for Haiku
- Change only className strings and visible copy. Exceptions allowed by this spec: delete `ProgramsTrustBadges` and its usage (row 1).
- Keep every hook (`useSearchParams`, `useParams`, `useNavigate`, `useIsMobile`, `useDebounce`, `useQuery` categories, `usePaginatedCourses`, `useEnrolledCourseIds`), all state, all memos, `navigateToCategory`, `handlePageChange`, `getPageNumbers`, the reset-page effect, props passed to `MobileCategorySheet` and `SEOHead`, and `export default Programs`.
- Keep every import line as is (unused icons may stay). Do not add imports. If you create a file under `src/components/redesign/catalog/`, it may not be wired in, so prefer inline className changes.
- Keep routes/links: `/course/${course.slug}`, `/programs/...` paths, `/`, `navigate(-1)`.
- Prices only from `course.price_inr` / `course.original_price_inr`. Never type a number for a price, rating or student count.
- Colour classes: theme names only (see tokens). No `text-white`, `bg-white`, `green-*`, `yellow-*`, `bg-gradient-to-*`.
