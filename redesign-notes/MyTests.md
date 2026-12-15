# MyTests (src/pages/MyTests.tsx) — route /my-tests

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Auth loading spinner | KEEP | Add `bg-background`. |
| 2 | `SEOHead` (mobile + desktop) | KEEP | |
| 3 | `MobileLayout title="My Tests"` | KEEP | |
| 4 | `DashboardHeader`, `Footer` (desktop) | KEEP | |
| 5 | Desktop H1 "My Tests" with icon | CHANGE | Becomes hero. |
| 6 | `AutoChapterTestBanner` | KEEP | Shared (has amber colours; out of page scope). |
| 7 | Intro card "My Tests" + email reminder text | CHANGE | Merge into the hero on desktop; keep as a small CARD-QUIET on mobile. |
| 8 | List loading spinner | KEEP | |
| 9 | Empty state | CHANGE | |
| 10 | `TestRow`: icon tile, title, type badge, status badge (Upcoming / Live now / Submitted / Missed), date, duration, question counts, topics/chapters chips (+N more), countdown, score, action button | KEEP | Restyle; Live badge loses `bg-green-600`. |
| 11 | Row actions: Start Test (`/my-tests/:id/take`), View Result (`/my-tests/:id/result`), disabled "Not started yet", disabled "Missed" | CHANGE | Copy tweaks only. |

Nothing to REMOVE.

## b. Layout

Desktop (`PAGE`):
1. `DashboardHeader`.
2. Hero `bg-gradient-hero border-b border-border`, inner `WRAP max-w-4xl py-10`: EYEBROW "Practice", H1 "My tests" (FileText icon removed from h1, or kept in an ICON-TILE to its left), BODY intro text `mt-2 max-w-2xl`.
3. `WRAP max-w-4xl py-8` containing `<Inner />`.
4. `Footer`.

`Inner` (`space-y-5`):
- `AutoChapterTestBanner`.
- Intro card: on desktop it is redundant with the hero. Because `Inner` is shared by both layouts and must keep its structure, render the intro card as CARD-QUIET `p-4 md:hidden` (visible on mobile only) with H3 + BODY.
- Loading: spinner `text-primary`.
- Empty: EMPTY (FileText in ICON-TILE), add BTN-PRIMARY "Open timetable" as `<Button asChild><Link to="/timetable">` (route `/timetable` exists in `src/App.tsx`; import `Link` from react-router-dom).
- List `space-y-3`.

`TestRow`: CARD-HOVER `p-5 flex flex-col md:flex-row md:items-center gap-4`.
- Icon: ICON-TILE (`self-start`).
- Title `font-semibold text-foreground truncate`; type badge CHIP `capitalize`.
- Status badges: Upcoming -> CHIP; Live now -> `rounded-full bg-accent text-accent-foreground` plus a small `animate-pulse` dot `h-1.5 w-1.5 rounded-full bg-accent-foreground mr-1.5`; Submitted -> `rounded-full bg-primary/10 text-primary border border-primary/30`; Missed -> STATUS-BAD rounded-full.
- Meta line BODY `text-xs mt-1.5`.
- Topic chips: `rounded-full border-border bg-background text-[11px] font-normal`.
- Countdown line `text-xs text-primary font-medium mt-2`.
- Score line `text-xs text-muted-foreground mt-2`, value `font-semibold text-foreground` (dynamic value unchanged).
- Actions: Start -> BTN-PRIMARY; View result -> BTN-SECONDARY; disabled ones -> BTN-SECONDARY `disabled` / ghost `rounded-full`.

Mobile: `MobileLayout` -> `Inner` as above.

## c. Copy

| Where | Old | New |
|---|---|---|
| Hero eyebrow | (new) | Practice |
| H1 | My Tests | My tests |
| Intro (hero + mobile card) | Tests you scheduled from your Time Table. We'll email you 24h and 1h before each one. | Tests you've scheduled from your timetable. We'll email you a reminder 24 hours and 1 hour before each one. |
| Mobile intro card title | My Tests | Your scheduled tests |
| Empty title | No tests scheduled yet | No tests scheduled yet |
| Empty text | Go to Time Table → Schedule Test to create your first one. | Open your timetable and choose "Schedule exam" to set up your first one. |
| Empty button | (new) | Open timetable |
| Type badge | {test_type} test | keep |
| Status | Upcoming / Live now / Submitted / Missed | Upcoming / Live now / Submitted / Missed |
| Upcoming line | Exam starts {countdown} | Starts {countdown} |
| Score | Score: N% | Your score: N% |
| Buttons | Start Test / View Result / Not started yet / Missed | Start test / View result / Not open yet / Missed |
| Covered label | Topics covered / Chapters covered | keep |

The timetable page's header button is renamed "Schedule exam" in StudyTimetable.md, so the empty text matches it.

## d. Files Haiku may edit
- `src/pages/MyTests.tsx`
- New files only under `src/components/redesign/MyTests/`.
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/tests/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `computeStatus`, `Countdown` (interval), `TestRow` tick interval, `useSelfTests`, `useAuth` redirect, the topic/chapter slicing logic (6 shown, +N more), both routes (`/my-tests/${t.id}/take`, `/my-tests/${t.id}/result`), and the default export.
