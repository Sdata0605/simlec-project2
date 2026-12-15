# StudentDashboard (src/pages/StudentDashboard.tsx)

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `StudentDashboardSkeleton` (loading / not authed) | KEEP | Shared, do not edit. |
| 2 | Error card "Unable to load student data" + error message + "Go to Login" | CHANGE | Restyle as EMPTY; keep `{error?.message \|\| ...}` and `navigate("/auth")`. |
| 3 | `SEOHead` | KEEP | |
| 4 | `DashboardHeader` | KEEP | Shared. |
| 5 | "Back to Dashboard" button (Link `/dashboard`) | CHANGE | Make it a small ghost link above the hero. |
| 6 | Profile card: avatar, full name, status badge | KEEP | Becomes the hero. |
| 7 | Contact row: email, phone, enrolled date, last active | KEEP | Becomes a 4-item fact grid. |
| 8 | Tabs list (8 triggers with icons) | CHANGE | Pill-style tab bar; labels shortened. |
| 9 | Tab: `MyOverviewTab` | KEEP | Shared, wrap only. |
| 10 | Tab: `MyProgressTab` | KEEP | Shared. |
| 11 | Tab: `MyTestsTab` | KEEP | Shared. |
| 12 | Tab: attendance card with `Skeleton` / `AttendanceCalendar` | KEEP | Wrapper card restyled; calendar is shared (it has hard-coded colours, not in scope). |
| 13 | Tab: `TimetableTab` | KEEP | Shared (admin component). |
| 14 | Tab: `MyCoursesTab` | KEEP | Shared. |
| 15 | Tab: `MyAILearningTab` | KEEP | Shared. |
| 16 | Tab: `EngagementTab` | KEEP | Shared. |
| 17 | `Footer`, `BottomNav` | KEEP | |

Nothing to REMOVE.

## b. Layout

`PAGE pb-20 md:pb-0`.
1. `DashboardHeader`.
2. Hero section `bg-gradient-hero border-b border-border`, inner `WRAP py-8`.
   - Top: back link: `<Link to="/dashboard">` wrapping `<Button variant="ghost" size="sm" className="rounded-full -ml-2 mb-4 text-muted-foreground hover:text-foreground">` with ArrowLeft.
   - Then `flex flex-col md:flex-row md:items-center gap-6`:
     - Avatar `h-24 w-24 ring-4 ring-card shadow-soft`; fallback `bg-primary/10 text-primary text-2xl font-semibold`.
     - Text block: EYEBROW "Student profile", H1 with `{student.full_name}`, status badge next to it: active -> `rounded-full bg-success/10 text-success border border-success/30 capitalize`, other -> CHIP `capitalize`. Keep the `student.status` text.
   - Fact grid `mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3`: each fact is CARD `p-4 flex items-center gap-3` with a small ICON-TILE (`h-9 w-9`) and two lines: label (`text-xs text-muted-foreground`) and value (`text-sm font-medium text-foreground truncate`).
3. Body `WRAP py-8`:
   - `Tabs` with `TabsList className="h-auto w-full justify-start gap-2 overflow-x-auto flex-nowrap md:flex-wrap rounded-2xl border border-border bg-card p-2 shadow-soft"`.
   - Each `TabsTrigger className="gap-2 rounded-full px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"`.
   - `TabsContent` gets `className="mt-6"`.
   - Attendance wrapper: CARD `p-5 md:p-6` (replace plain Card/CardContent classes; keep the Skeleton/AttendanceCalendar switch).
4. `Footer`, `BottomNav`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Error title | Unable to load student data | We couldn't load your profile |
| Error fallback text | Student profile not found | Your student profile wasn't found. Try signing in again. |
| Error button | Go to Login | Sign in again |
| Back link | Back to Dashboard | Back to dashboard |
| Hero eyebrow | (new) | Student profile |
| Fact labels | (none, inline "Enrolled: " / "Last active: ") | Email / Phone / Enrolled on / Last active (labels on their own line; values are the existing dynamic values without the inline prefix) |
| Tabs | Overview, My Progress, My Tests, My Attendance, My Timetable, My Courses, AI & Learning, My Engagement | Overview, Progress, Tests, Attendance, Timetable, Courses, AI learning, Engagement |

Tab `value`s (`overview`, `progress`, `tests`, `attendance`, `timetable`, `courses`, `ai-learning`, `engagement`) and `defaultValue="overview"` must not change.

## d. Files Haiku may edit
- `src/pages/StudentDashboard.tsx`
- New files only under `src/components/redesign/StudentDashboard/` (optional, e.g. `FactTile.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/student/**`, `src/components/admin/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/skeletons/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `useAuth`, `useCurrentStudent`, `useDailyAttendanceHistory`, the redirect effect, all early returns, all props passed to tab components (`student={student}`, `attendanceData={attendanceHistory || []}`), and the default export.
- Keep the `/dashboard` link and `navigate("/auth")`.
