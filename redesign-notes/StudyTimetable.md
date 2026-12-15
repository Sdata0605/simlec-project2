# StudyTimetable (src/pages/StudyTimetable.tsx) — route /timetable

Tokens: see `_lumora-tokens.md` in this folder.

This file is ~1960 lines with many inner components. Work **one inner component at a time**, top to bottom, and only touch `className` strings and visible text. Do not reorder hooks or move components between files unless the move is pure JSX (it is safer to leave them in this file).

Colour mapping used throughout this page:
- "Test" highlight (currently amber everywhere) -> **accent** (teal): `border-accent/40 bg-accent/[0.06]`, badge `bg-accent/15 text-accent border-accent/30`, strong text `text-accent`. Keep `animate-test-glow` (it is a theme keyframe).
- Scope badges (`SCOPE_BADGE`): course `bg-primary/15 text-primary border-primary/30` (keep); subject `bg-accent/15 text-accent border-accent/30`; chapter `bg-secondary text-secondary-foreground border-border`; topic `bg-warning/15 text-foreground border-warning/40`; manual (keep muted). Labels unchanged.
- Feasibility verdict `ok` (green) -> `bg-success/10 border-success/30 text-success`. Other verdicts unchanged.
- `colorForSubject` (from shared `src/components/timetable/dayStyling.ts`) still returns rose/amber/emerald/sky/violet/fuchsia/cyan/orange tints. It is shared with the dashboard strip and is **out of page scope**; leave the call as is.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Auth spinner | KEEP | Add `bg-background`. |
| 2 | `SEOHead`, `MobileLayout title="Time Table"`, `DashboardHeader`, `Footer` | KEEP | |
| 3 | Desktop title "My Time Table" + `TimetableHowToDialog` + `ScheduleTestHowToDialog` | CHANGE | Becomes hero; dialogs are shared, keep as triggers. |
| 4 | `AutoChapterTestBanner` | KEEP | Shared. |
| 5 | Action row: "Create Time Table", "Schedule Exam", hint "Pick a course below to enable" | CHANGE | |
| 6 | Wizard `Dialog` with `Builder` (title switches by tab) | CHANGE | Title copy. |
| 7 | "Pick a course" card: loading text, not-enrolled text, course Select | CHANGE | |
| 8 | `PlansStrip`: "Plans" header + counts, empty text, "All plans" card, plan cards (scope badge, sessions, label, dates, hover delete with AlertDialog), test cards (amber) | CHANGE | Amber -> accent; copy. |
| 9 | `UpcomingSessions` calendar: eyebrow "My Schedule", month title, pattern switch (One subject / 2 per day / Mixed), month nav (prev / Today / next), reshuffle AlertDialog, weekday header, day cells (date, Test chip, count chip, test line, session lines, +N more), HoverCard with `DayPopoverBody`, reshuffle overlay | KEEP | Restyle; amber -> accent. |
| 10 | `DayPopoverBody`: "Edit day", "No sessions planned.", test cards, session rows, Done / delete | KEEP | Amber -> accent. |
| 11 | `EditDayDialog` + `EditSessionRow` (Subject / Chapter / Topic / Start time / Duration, Remove, Cancel, Save) | KEEP | Restyle inputs only. |
| 12 | `DangerZone` (eyebrow, heading, count text, Clear all sessions, Delete entire plan, two AlertDialogs) | CHANGE | Copy; keep destructive colours. |
| 13 | `Builder` card with tabs "Time Table" / "Schedule Test" | CHANGE | |
| 14 | `AutoBuilder` intro tile "AI Study Plan Wizard" + "Start AI plan" + 6-step wizard dialog (progress bars, step labels, scope, start/finish dates, weekday/weekend `IntervalEditor`s, feasibility check, review, pattern picker, Cancel/Back/Next/Generate) | CHANGE | Copy for headings/buttons; restyle. |
| 15 | `TestScheduler` (info box, 1. Subject, 2. Test type Topic/Chapter cards, 3. Chapter, topic/chapter checklists, title, date, start time, duration, "Schedule Test & Email Me") | CHANGE | |
| 16 | `ManualBuilder` | KEEP | Defined but never rendered. Leave the code untouched. |
| 17 | All `toast.*` messages | KEEP | Logic. |

Nothing to REMOVE.

## b. Layout

Desktop: `PAGE` -> `DashboardHeader` -> hero -> `WRAP py-8` -> `PageInner` -> `Footer`.
- Hero `bg-gradient-hero border-b border-border`, inner `WRAP py-8 md:py-10 flex flex-wrap items-end justify-between gap-4`: left ICON-TILE (`h-12 w-12`, CalendarIcon) + EYEBROW "Study planner" + H1 + BODY line; right the two how-to dialog triggers in `flex gap-2`.
- Mobile: `MobileLayout` -> `PageInner` unchanged wrapper.

`PageInner` (`space-y-6`):
1. `AutoChapterTestBanner`.
2. Action row: CARD `p-4 md:p-5 flex flex-wrap items-center gap-3`: BTN-PRIMARY "Create a timetable" (Sparkles), BTN-SECONDARY "Schedule an exam" (FileText), hint BODY `text-xs`.
3. Course picker: CARD `p-5 md:p-6`; heading H2 `text-lg` with CalendarIcon in ICON-TILE (`h-8 w-8`); SelectTrigger `w-full md:w-96 rounded-xl h-11 bg-background mt-3`.
4. `PlansStrip`: CARD `p-5 md:p-6`. Header H2 `text-lg` + count CHIP on the right. Cards in the horizontal scroller: `rounded-2xl border border-border bg-card p-4 shadow-soft hover:border-primary/40`; selected `border-primary ring-2 ring-primary/30`. Test cards use the accent mapping. Delete icon button `rounded-full`.
5. `UpcomingSessions`: CARD `p-5 md:p-6` (replace `border-0 shadow-lg bg-gradient-to-br from-card via-card to-primary/[0.03] rounded-3xl` with `rounded-2xl border border-border bg-gradient-card shadow-soft`). Eyebrow -> EYEBROW; month h2 `text-2xl md:text-3xl font-semibold`. Pattern switch and month nav keep their pill groups but use `bg-muted` instead of `bg-muted/40`. Day cells: `rounded-xl border border-border bg-card`; today ring stays `ring-primary`; `hasTest` -> `animate-test-glow border-accent/60 bg-accent/[0.08]`; count chip `bg-primary/10 text-primary`; Test chip / test line -> accent mapping. Weekday header `text-[10px] font-semibold uppercase tracking-widest text-muted-foreground`. Overlay `bg-card/80 backdrop-blur-sm rounded-2xl`.
6. `DangerZone`: `rounded-2xl border border-destructive/30 bg-destructive/[0.04] p-5 md:p-6` (keep destructive). Eyebrow `text-destructive`, heading H3 `text-lg`. Buttons keep variants, add `rounded-full`.
7. `Builder`: CARD `p-5 md:p-6`. TabsList `grid grid-cols-2 w-full md:w-[380px] rounded-full bg-muted p-1 h-auto mb-5`; triggers `rounded-full py-2 data-[state=active]:bg-card data-[state=active]:shadow-soft`.
   - `AutoBuilder` intro tile: `rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-hero p-8 text-center`; ICON-TILE (round, `h-12 w-12 rounded-full`); H3 `text-xl`; BODY; BTN-PRIMARY `size="lg"`.
   - Wizard dialog: `DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto rounded-2xl"`; step bars keep `bg-primary`/`bg-muted`; section labels `text-base font-semibold`; info boxes `rounded-xl border border-border bg-muted/40 p-4`; pattern buttons `rounded-xl border border-border p-3`, active `border-primary bg-primary/5`. Footer buttons get `rounded-full`.
   - `TestScheduler`: info box `rounded-xl bg-secondary/60 border border-border p-4 text-sm text-muted-foreground`; type cards `rounded-xl border border-border p-4`, active `border-primary bg-primary/5 ring-1 ring-primary/30`; inputs `rounded-xl bg-background`; submit BTN-PRIMARY.
8. `EditDayDialog`/`EditSessionRow`: rows `rounded-xl border border-border bg-muted/30 p-3`; labels keep small uppercase style; buttons `rounded-full`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Hero eyebrow | (new) | Study planner |
| H1 | My Time Table | My timetable |
| Hero line | (new) | Plan your study days and schedule practice exams. We'll send reminders by email. |
| Action buttons | Create Time Table / Schedule Exam | Create a timetable / Schedule an exam |
| Action hint | Pick a course below to enable | Choose a course below to get started |
| Wizard dialog title | Schedule Exam / Create Time Table | Schedule an exam / Create a timetable |
| Course card heading | Pick a course | Choose a course |
| Course loading | Loading your courses… | keep |
| Not enrolled | You're not enrolled in any course yet. | You're not enrolled in a course yet. |
| Course placeholder / fallback | Select course / Course | Choose a course / Course |
| Plans heading | Plans | Your plans |
| Plans empty | No plans yet — generate one below to schedule sessions on the calendar. | No plans yet. Create one below and your sessions will appear on the calendar. |
| All plans card | All / All plans / Show every scheduled session | All / All plans / Every scheduled session |
| Plan dates | From … → By … / No deadline | keep |
| Delete plan dialog | Delete this plan? / This removes the plan and its N scheduled session(s). This cannot be undone. / Cancel / Delete | keep |
| Test card badge | Test · Chapter / Test · Topic | keep |
| Test submitted | Submitted | keep |
| Calendar eyebrow | My Schedule | My schedule |
| Pattern labels/hints (`PATTERN_OPTIONS`) | One subject / 2 / day / Mixed + hints | One subject / Two a day / Mixed; hints keep |
| Month nav | Today | keep |
| Reshuffle dialog | Reshuffle your schedule? / ... Completed sessions will be lost. / Cancel / Reshuffle | keep (important warning) |
| Calendar loading | Loading… | Loading your schedule… |
| Day chip | Test | Exam |
| More | +N more | keep |
| Reshuffle overlay | Reshuffling your schedule… / Saving to your account so it syncs everywhere. | keep |
| Popover | Edit day / No sessions planned. / Done | Edit day / Nothing planned for this day. / Done |
| Edit dialog | Edit sessions — {date} / No sessions on this day. / Cancel / Remove | keep |
| Danger eyebrow | Danger Zone | Careful |
| Danger heading | Manage your study plan | Reset your plan |
| Danger text | You currently have N session(s) scheduled. These actions cannot be undone. | You have N session(s) scheduled. These actions can't be undone. |
| Danger buttons + dialogs | Clear all sessions / Delete entire plan / Yes, clear sessions / Yes, delete plan + descriptions | keep (destructive confirmations stay explicit) |
| Builder tabs | Time Table / Schedule Test | Timetable / Exam |
| Wizard tile | AI Study Plan Wizard / Answer a few quick questions and we'll generate a personalized schedule. / Start AI plan | Build my plan with AI / Answer a few quick questions and we'll build a schedule around your day. / Start planning |
| Wizard steps (`steps`) | Scope, Timeline, Weekdays, Weekend, Check, Review | What to study, Dates, Weekdays, Weekend, Check, Review |
| Wizard labels | What do you want to complete? / When do you want to start? / When do you want to finish? / Plan begins on this day — leave as today to start right away. | keep first three; last -> Your plan starts on this day. Leave it as today to start now. |
| Interval label | Weekday study windows (Mon–Fri) | When can you study on weekdays? (Mon–Fri) |
| Feasibility button | Ask AI if this is realistic | Check if this is realistic |
| Content lines | Calculating real content… / No published lectures found in this scope yet. Nothing to schedule. / Real content: … | Working out how much there is to study… / There are no published lectures here yet, so there's nothing to schedule. / Content to cover: … (keep numbers) |
| Review "No study planned" | No study planned | No study time set |
| Pattern question | How should subjects be arranged? | How should we mix your subjects? |
| Wizard footer | Cancel / Back / Next / Generate | Cancel / Back / Next / Create my plan |
| TestScheduler info | Schedule a personal test. We'll pick questions automatically and email reminders 24h & 1h before. | Schedule a practice exam. We'll choose the questions and email you 24h and 1h before it starts. (keep the two `<strong>` tags) |
| Test step labels | 1. Subject / 2. Test type / 3. Chapter | keep |
| Test type cards | Topic Test / Pick a chapter, then specific topics / Chapter Test / Pick one or more chapters | Topic exam / Choose a chapter, then the topics / Chapter exam / Choose one or more chapters |
| Test empty lists | No topics in this chapter. / No chapters available. | keep |
| Test title placeholder | e.g. Self-test: Algebra Ch.3 | e.g. Algebra chapter 3 practice |
| Test submit | Schedule Test & Email Me | Schedule exam and remind me |

`PATTERN_OPTIONS` and `steps` are presentation arrays: change only `label`/string values, never `value`s or array length/order.

## d. Files Haiku may edit
- `src/pages/StudyTimetable.tsx`
- New files only under `src/components/redesign/StudyTimetable/` (optional; prefer keeping everything in the page file because inner components share many hooks).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/timetable/**` (including `dayStyling.ts` and the how-to dialogs), `src/components/tests/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/hooks/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep every hook, mutation (`useDeleteSinglePlan`, `useDeleteAllSessions`, `useDeleteStudyPlan`, reshuffle, create/generate/evaluate mutations), query, state, memo, effect, `toast`, `inBatches` call, `colorForSubject` call, `cn(...)` condition, `id="builder-section"`, `value`s on Selects/Tabs/RadioGroups, the `canReshuffle` / `hasTest` / `today` / `isSel` / `submitted` conditions, and the default export.
- Keep `navigate('/my-tests')` on test cards and `navigate('/auth')` in the auth effect.
- Do not delete `ManualBuilder` or any other unused code.
