# MyTestTake (src/pages/MyTestTake.tsx) — route /my-tests/:id/take

Tokens: see `_lumora-tokens.md` in this folder. This is a focused exam screen: no DashboardHeader, no Footer (keep it that way).

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading spinner | KEEP | Add `bg-background`. |
| 2 | "Test not found." | CHANGE | Make it an EMPTY card with a back button to `/my-tests`. |
| 3 | Not-started card (Clock, title, text, "Back to My Tests") | CHANGE | |
| 4 | Window-ended card (AlertTriangle, title, text, button) | CHANGE | |
| 5 | "No questions in this test." | CHANGE | EMPTY card + back button to `/my-tests`. |
| 6 | Sticky header: test title, section label + Q x of y, timer chip | KEEP | Timer middle state loses `bg-amber-500/20 text-amber-700`. |
| 7 | Progress bar under header | KEEP | |
| 8 | Question card: type badge, marks, "Q{n}." + MathText | KEEP | |
| 9 | MCQ options (RadioGroup, labels with key + MathText), "No options available..." | KEEP | Restyle option rows. |
| 10 | Written: Textarea, "Upload Answer Image" button (hidden file input), "View uploaded image" link | KEEP | Copy tweaks. |
| 11 | Nav: Previous / Next / Submit Test | CHANGE | Copy. |
| 12 | Footer hint text | CHANGE | |
| 13 | Toast texts in `doSubmit` / `onUpload` | KEEP | Logic area, do not touch. |

Nothing to REMOVE.

## b. Layout

`min-h-screen bg-background flex flex-col`.
1. Sticky header `sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border shadow-soft`. Inner `container max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3`.
   - Left: title `text-sm md:text-base font-semibold truncate [font-family:var(--font-display)]`; sub-line `text-xs text-muted-foreground`.
   - Timer chip: `rounded-full px-3.5 py-1.5 font-mono text-sm font-semibold tabular-nums flex items-center gap-2`. States: `< 60` -> `bg-destructive text-destructive-foreground`; `< 300` -> `bg-warning/20 text-foreground border border-warning/50`; else -> `bg-secondary text-secondary-foreground`. Keep the `cn(...)` with the same thresholds.
   - Progress: `h-1 rounded-none` (keep).
2. Body `flex-1 container max-w-3xl mx-auto px-4 py-8 w-full`.
   - Question card: CARD `p-6 md:p-8`. Top row: section badge as CHIP (MCQ) or `rounded-full bg-accent/10 text-accent` (Written); marks `text-xs text-muted-foreground`. Question `text-lg md:text-xl leading-relaxed text-foreground mb-6 flex gap-3`; number `text-primary font-semibold`.
   - Options: `space-y-3`; each Label `flex items-start gap-3 rounded-xl border border-border bg-background p-4 cursor-pointer transition hover:border-primary/40 hover:bg-secondary/40`; selected adds `border-primary bg-primary/5 ring-1 ring-primary/30`. Option key `font-semibold text-primary`.
   - Written: Textarea `rounded-xl bg-background min-h-[160px]`; upload button BTN-SECONDARY `size="sm"`; link `text-xs text-primary underline-offset-4 hover:underline`.
3. Nav `mt-6 flex items-center justify-between`: Previous BTN-SECONDARY; Next BTN-PRIMARY; Submit BTN-PRIMARY `px-6` (remove redundant `className="bg-primary"`).
4. Hint `text-xs text-center text-muted-foreground mt-4`.

State screens (not started / ended / not found / no questions): `min-h-screen bg-background flex items-center justify-center p-6`, EMPTY `max-w-md`. Not started: ICON-TILE with Clock. Ended: ICON-TILE `bg-destructive/10 text-destructive` with AlertTriangle. Button BTN-PRIMARY.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found | Test not found. | Title "Test not found", text "This test may have been removed.", button "Back to my tests" |
| Not started title | Exam hasn't started yet | Your test hasn't started yet |
| Not started text | Come back at the scheduled time. We'll also email you 1 hour before. | Come back at your scheduled time. We'll email you a reminder 1 hour before. |
| Ended title | Test window has ended | This test has closed |
| Ended text | Unfortunately you can no longer attempt this test. | The time window for this test is over, so it can't be attempted now. |
| Back buttons | Back to My Tests | Back to my tests |
| No questions | No questions in this test. | Title "No questions yet", text "This test doesn't have any questions.", button "Back to my tests" |
| Section labels | Section A — MCQ / Section B — Written | keep |
| Badge | MCQ / Written | keep |
| No options | No options available for this question. | This question has no options. |
| Textarea placeholder | Type your answer here... | Write your answer here... |
| Upload button | Upload Answer Image | Upload a photo of your answer |
| Uploaded link | View uploaded image | View your photo |
| Nav | Previous / Next / Submit Test | Previous / Next / Submit test |
| Hint | Answers are stored when you submit. Stay on this tab until you finish. | Your answers are saved when you submit, so stay on this tab until you're done. |

The "not found" and "no questions" screens need a `Button` with `onClick={() => navigate('/my-tests')}` — this reuses the existing `navigate`, no new logic.

## d. Files Haiku may edit
- `src/pages/MyTestTake.tsx`
- New files only under `src/components/redesign/MyTestTake/` (optional, e.g. `StateCard.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/tests/**`, `src/components/learning/player/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `formatTime`, `SilentResolvedImage`, `MathText`, `normalizeOptions`, `stripInlineOptions`, all hooks (`useSelfTest`, `useSelfTestQuestions`, `useSubmitSelfTest`, `useUploadSelfTestImage`, `useAuth`), `answers`/`idx`/`secondsLeft` state, `submittedRef`, both timer effects, `doSubmit` (toasts and navigate to `/my-tests/${id}/result`), `onUpload`, the order of early returns, and the default export.
- Keep the RadioGroup `value`/`onValueChange`, file input `accept="image/*"` + reset, and the timer thresholds (60 / 300 seconds).
