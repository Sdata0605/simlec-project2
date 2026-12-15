# MyCourses (src/pages/MyCourses.tsx) — route /my-courses

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `SEOHead` | KEEP | |
| 2 | `mcLog` / `installBFCacheProbes` diagnostics | KEEP | Internal console logging, not analytics. Do not touch. |
| M1 | Mobile header (back button, "My Courses", course count) | CHANGE | Coral gradient -> HERO band. |
| M2 | Mobile category pills ("All" + categories with icon) | KEEP | Restyle with CHIP / CHIP-ACTIVE. |
| M3 | Mobile skeleton grid (4) | KEEP | |
| M4 | Mobile empty state + "Browse Programs" (`/programs`) | CHANGE | |
| M5 | Mobile course card (thumbnail / BookOpen fallback, Enrolled or Checker badge, category badge, name, description, duration, enrolled month, Start/Continue/Review button) | KEEP | Restyle; Checker badge loses `bg-amber-500`. |
| M6 | `BottomNav` | KEEP | |
| D1 | `DashboardHeader` (hidden for checker) | KEEP | |
| D2 | Breadcrumb Home > My Courses | KEEP | Restyle, sits inside the hero. |
| D3 | Hero "My Courses" + subtitle | CHANGE | |
| D4 | "Browse by Category" heading + Tabs | CHANGE | Heading removed (redundant), tabs become a chip row. |
| D5 | Count line ("Loading your courses..." / "N courses enrolled") | KEEP | |
| D6 | Desktop skeleton grid | KEEP | |
| D7 | Desktop empty state + "Browse Programs" | CHANGE | |
| D8 | Desktop course card (same data as M5 + full enrolled date) | KEEP | Restyle; Checker badge loses `bg-amber-500`. |
| D9 | `Footer` | KEEP | |

Nothing to REMOVE. Comment "Desktop layout unchanged" may be deleted.

## b. Layout

Mobile (`min-h-screen bg-background pb-24`):
- Header: `bg-gradient-hero border-b border-border rounded-b-3xl px-5 pt-12 pb-6 text-foreground`. Back button `h-9 w-9 rounded-full bg-card border border-border inline-flex items-center justify-center`. EYEBROW "Learning", h1 `text-2xl font-semibold`, count line BODY.
- Pills row: `px-4 py-4 overflow-x-auto scrollbar-hide`, buttons use CHIP-ACTIVE when selected, else `rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground`.
- Grid `px-4 grid grid-cols-2 gap-3`.
- Card: CARD `overflow-hidden active:scale-[0.98] transition-transform`. Thumbnail `h-28 bg-gradient-card`; fallback icon `text-primary/40`. Enrolled badge: `rounded-full bg-card/90 text-foreground border border-border` with CheckCircle in `text-success`. Checker badge: `rounded-full bg-accent text-accent-foreground`. Category badge: CHIP style `bg-card/90`. Body `p-3`; name `text-sm font-semibold line-clamp-2`; meta `text-[11px] text-muted-foreground`; button BTN-PRIMARY `w-full h-8 text-xs`.
- Empty: EMPTY inside `col-span-2`.

Desktop (`PAGE`):
1. `DashboardHeader` (when not checker).
2. Hero `bg-gradient-hero border-b border-border`, inner `WRAP py-10`:
   - Breadcrumb (only when not checker) as `flex items-center gap-2 text-sm text-muted-foreground mb-4`, Home link `hover:text-primary`.
   - EYEBROW "Learning", H1 "My courses", BODY subtitle `mt-2`.
3. Filter + count bar `WRAP py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4`:
   - Tabs: `TabsList className="h-auto flex-wrap justify-start gap-2 bg-transparent p-0"`; each `TabsTrigger className="rounded-full border border-border bg-card px-4 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"`.
   - Count text BODY on the right (remove the fixed `h-5 mb-6` box).
4. Grid `WRAP pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6`.
   - Card: CARD-HOVER `h-full overflow-hidden flex flex-col cursor-pointer` (drop `hover:scale-[1.02]`, use `hover:-translate-y-0.5 transition-all`). Thumbnail `h-44 bg-gradient-card`. Badges as mobile. Body `p-5 flex flex-1 flex-col`; title H3 `text-lg line-clamp-2`; description BODY `line-clamp-2 mt-1`; meta row `mt-3 text-xs text-muted-foreground`; button BTN-PRIMARY `w-full mt-auto` (wrap meta + button so the button sits at the bottom).
   - Empty: EMPTY.
5. `Footer`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Hero eyebrow (both) | (new) | Learning |
| H1 (both) | My Courses | My courses |
| Desktop subtitle | Continue your learning journey with your enrolled programs | Jump back into the programs you're enrolled in. |
| "Browse by Category" | Browse by Category | REMOVE heading (tabs speak for themselves) |
| Tab "all" (desktop) | All Programs | All |
| Pill "all" (mobile) | All | All |
| Loading line | Loading your courses... | Loading your courses... |
| Count | N course(s) enrolled | keep logic and text |
| Empty title | No courses found | Nothing here yet |
| Empty text (all) | You haven't enrolled yet / You haven't enrolled in any courses yet | You haven't joined a course yet. Find one that fits you. |
| Empty text (category) | No courses in this category / No courses found in this category | No courses in this category. Try another one. |
| Empty button | Browse Programs | Browse programs |
| Badge | Enrolled / Checker | Enrolled / Reviewer |
| Desktop button | Review Content / Continue Learning / Start Learning | Review content / Continue learning / Start learning |
| Mobile button | Review / Continue / Start | keep |
| Desktop meta | Enrolled {date} | Joined {date} |

## d. Files Haiku may edit
- `src/pages/MyCourses.tsx`
- New files only under `src/components/redesign/MyCourses/` (optional, e.g. `CourseTile.tsx` taking `course`, `isChecker`, `onClick` props).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/lib/debug/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep all hooks (`useIsChecker`, `useEnrolledCoursesWithCategories`, `useCheckerAllCourses`, `useIsMobile`), `selectedCategory` state, the `useRef`/`useEffect`/`mcLog` diagnostics, the `enrolledCategories` and `filteredCourses` memos, `handleCourseClick` (`/learning/${course.id}`), `navigate(-1)`, `navigate('/programs')`, the Home link `/`, and the default export.
- Keep `isChecker` conditions exactly (header, breadcrumb, badges, button labels).
