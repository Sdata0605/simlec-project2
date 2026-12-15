# Live (src/pages/Live.tsx) — route /live

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading state (DashboardHeader, skeletons, Footer) | KEEP | Skeletons `rounded-2xl`. |
| 2 | `DashboardHeader`, `Helmet` noindex, `Footer`, `BottomNav` | KEEP | |
| 3 | Page title "My Class Schedule" + Calendar icon + subtitle | CHANGE | Becomes hero band. |
| 4 | `LiveFilters` | KEEP | Shared, do not edit; wrap in a CARD. |
| 5 | "Live Now" section with `ClassCard` | CHANGE | Section header copy + style. |
| 6 | "Next Up" section with `ClassCard showDate` | CHANGE | |
| 7 | `MainTabs`: Schedule / Attendance / Recordings (labels hidden below sm) | KEEP | Pill style. |
| 8 | `WeeklySchedule` inner tabs: "Today (N)" / "This Week (N)" | CHANGE | |
| 9 | Today empty state | CHANGE | |
| 10 | Week navigation bar: Previous, date range, Today (when not current week), Next | KEEP | Restyle. |
| 11 | Week empty state | CHANGE | |
| 12 | Day group heading (day name + full date) | KEEP | |
| 13 | `ClassCard`: badges (LIVE NOW / Upcoming / date / Scheduled), subject, course, chapter, time range, instructor, room, duration, Join button / "No Meeting Link" | CHANGE | Copy + restyle. |
| 14 | `LiveVideoPlayer` dialog | KEEP | Shared, do not edit; keep all props. |
| 15 | `AttendanceDashboard`, `RecordingsTab` | KEEP | Shared (contain green/yellow/red classes; out of page scope). |

Nothing to REMOVE.

## b. Layout

Fragment as now: `DashboardHeader`, `Helmet`, `main`, `Footer`, `BottomNav`.

`main` `min-h-screen bg-background pb-20 md:pb-12`:
1. Hero `bg-gradient-hero border-b border-border`, inner `container mx-auto px-4 py-8 md:py-10 flex items-center gap-4`: ICON-TILE `h-12 w-12 hidden sm:inline-flex` (Calendar), EYEBROW "Live classes", H1, BODY subtitle.
2. `container mx-auto px-4 py-6 md:py-8 space-y-8`:
   - Filters: `<div className="rounded-2xl border border-border bg-card p-4 shadow-soft">` wrapping `LiveFilters`.
   - Live now (when `current`): section header `flex items-center gap-2 mb-4`: small pulsing dot `h-2.5 w-2.5 rounded-full bg-destructive animate-pulse` + H2 `text-xl`. Card container `max-w-xl`.
   - Next up (when `next && !current`): header with ArrowRight in `text-primary` + H2. `max-w-xl`.
   - `MainTabs` (remove its `mt-8`; spacing comes from parent `space-y-8`).

`MainTabs` TabsList: `h-auto rounded-full border border-border bg-card p-1 shadow-soft mb-6 w-full sm:w-auto`; triggers `rounded-full px-4 py-2 gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground`. Keep icon-only on mobile.

`WeeklySchedule`: inner TabsList `h-auto rounded-full bg-muted p-1 mb-6`, triggers `rounded-full px-4 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft`. Remove `mt-8` (use `mt-2`).
- Week nav: CARD `p-3 flex flex-col sm:flex-row items-center justify-between gap-3 mb-6`; Prev/Next BTN-SECONDARY `size="sm"`; range text `font-semibold [font-family:var(--font-display)]`; Today button BTN-SECONDARY.
- Day heading: H3 `text-lg` + date `font-normal text-muted-foreground ml-2 text-sm`.
- Grids `grid md:grid-cols-2 lg:grid-cols-3 gap-4`.
- Empty states: EMPTY with BookOpen in ICON-TILE.

`ClassCard`: CARD `p-5 transition-all hover:shadow-hover`; live variant: `border-2 border-destructive/60 bg-destructive/5` (keep the `is_live` ternary).
- Badge row: LIVE NOW -> `rounded-full bg-destructive text-destructive-foreground animate-pulse`; Upcoming -> CHIP; date -> `rounded-full border-border`; Scheduled -> `rounded-full border-border text-xs text-muted-foreground`.
- Subject H3 `text-lg`; course BODY; chapter `text-xs text-muted-foreground mt-1`.
- Meta grid `grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground my-4`, icons `text-primary/70`.
- Join: BTN-PRIMARY `w-full`; live keeps `variant="destructive"` + `rounded-full`. No-link: BTN-SECONDARY disabled `w-full`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Eyebrow | (new) | Live classes |
| H1 | My Class Schedule | My class schedule |
| Subtitle | View your live and upcoming classes based on your enrolled courses | Live and upcoming classes from the courses you're enrolled in. |
| Live section | Live Now | Live now |
| Next section | Next Up | Up next |
| Main tabs | Schedule / Attendance / Recordings | keep |
| Inner tabs | Today ({n}) / This Week ({n}) | Today ({n}) / This week ({n}) |
| Today empty | No Classes Today / You don't have any scheduled classes for today. | No classes today / Enjoy the break, or catch up on a recording. |
| Week empty | No Classes This Week / You don't have any scheduled classes for the selected week. | No classes this week / Nothing is scheduled for these dates. |
| Week nav | Previous / Today / Next | keep |
| Badges | LIVE NOW / Upcoming / Scheduled | Live now / Upcoming / Scheduled |
| Chapter | Chapter: {name} | keep |
| Join | Join Live Class / Join Class | Join live class / Join class |
| No link | No Meeting Link | Link not shared yet |
| Date labels (`getDateLabel`) | Today / Tomorrow | keep |

## d. Files Haiku may edit
- `src/pages/Live.tsx`
- New files only under `src/components/redesign/Live/`.
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/live/**`, `src/components/learning/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `useUnifiedLiveClasses`, `useStudentCourseIds`, `useLiveClassFilterOptions`, `useQueryClient`, filter state and handlers, the supabase realtime channel effect (`live-class-updates`), the `filteredData` memo, `useRecordAttendance` (`joinClass.mutate` / `leaveClass.mutate`), `isPlayerOpen` state, all `LiveFilters` and `LiveVideoPlayer` props, week navigation state and memos, `DAYS`, tab `value`s, and `export default LivePage`.
