# MyTestResult (src/pages/MyTestResult.tsx) — route /my-tests/:id/result

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Auth loading spinner | KEEP | Add `bg-background`. |
| 2 | `SEOHead`, `MobileLayout title="Test Result"`, `DashboardHeader`, `Footer` | KEEP | |
| 3 | Inner loading spinner | KEEP | |
| 4 | "Test not found." | CHANGE | EMPTY card with back link `/my-tests`. |
| 5 | Not submitted card + "Go to Test" (`/my-tests/:id/take`) | CHANGE | |
| 6 | "Back to My Tests" ghost link (`/my-tests`) | CHANGE | |
| 7 | Summary card: title, type badge, "N MCQ • N written • ..." line, "Re-evaluate with AI" button + hint | CHANGE | Becomes the result hero card. |
| 8 | `PerformanceTierBanner` | KEEP | Shared (has amber/green colours; out of page scope). |
| 9 | "Next steps" card with tier-specific tips (weak / average / good) | CHANGE | Good tier icons lose `text-green-600`. |
| 10 | "Topics to improve" card (weak topics + % badge) | KEEP | Loses amber colours. |
| 11 | "Performance by chapter" (name, %, marks, Progress) | KEEP | |
| 12 | "Written answers — AI evaluation" list (Q text, marks badge, feedback, view your answer, view uploaded image, view correct answer) | CHANGE | Correct-answer block loses green colours. |
| 13 | Toasts in `handleRegrade` | KEEP | Logic, do not touch. |

Nothing to REMOVE.

## b. Layout

Desktop: `PAGE` -> `DashboardHeader` -> `container mx-auto px-4 py-8 max-w-3xl` -> `Inner` -> `Footer`. (Container stays; the hero lives inside `Inner` so mobile gets it too.)

`Inner` (`space-y-6`):
1. Back link: ghost `Button size="sm" asChild className="rounded-full -ml-2 text-muted-foreground hover:text-foreground"`.
2. Result hero: CARD `overflow-hidden`; top band `bg-gradient-hero px-6 py-6 border-b border-border`: EYEBROW "Test result", h2 `text-2xl md:text-3xl font-semibold` title, type badge CHIP `capitalize` beside it. Under the band `px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3`: meta line BODY `text-xs`; right side regrade BTN-SECONDARY `size="sm"` with hint `text-xs text-muted-foreground` below it.
3. `PerformanceTierBanner` unchanged.
4. Next steps: CARD `p-5 md:p-6`. Heading H3 with Target in ICON-TILE (`h-8 w-8`). List `mt-4 space-y-3 text-sm text-foreground`; each `li` `flex gap-3 rounded-xl bg-muted/50 p-3`; icons `text-primary` for all tiers (good tier uses `text-accent` instead of green).
5. Topics to improve: CARD `p-5 md:p-6 border-l-4 border-l-primary`; heading with XCircle in `text-primary`. Rows `flex items-center justify-between py-2 border-b border-border last:border-0 text-sm`; % badge `rounded-full bg-destructive/10 text-destructive border border-destructive/30` (dynamic value unchanged).
6. Performance by chapter: CARD `p-5 md:p-6`; rows `space-y-4`; name `text-sm text-foreground truncate`; value `text-sm font-semibold` + marks `text-xs text-muted-foreground`; Progress `h-2 rounded-full bg-muted`.
7. Written answers: CARD `p-5 md:p-6`; each item `rounded-xl border border-border bg-background p-4 space-y-3`. Marks badge: pass -> `rounded-full bg-success/10 text-success border border-success/30`; fail -> `rounded-full bg-destructive/10 text-destructive border border-destructive/30` (keep `pass` calculation). `summary` elements `text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer`. Correct-answer summary `text-accent font-medium`, body `mt-2 rounded-lg border border-accent/30 bg-accent/5 p-3 whitespace-pre-wrap`. Image link `text-xs text-primary hover:underline`.

Not submitted / not found: EMPTY with ICON-TILE (Clock), BTN-PRIMARY.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found | Test not found. | Title "Test not found", text "This test may have been removed.", button "Back to my tests" (`<Button asChild><Link to="/my-tests">`) |
| Not submitted title | You haven't submitted this test yet. | You haven't submitted this test yet |
| Not submitted text | (new) | Finish and submit it to see your result here. |
| Not submitted button | Go to Test | Go to test |
| Back link | Back to My Tests | Back to my tests |
| Hero eyebrow | (new) | Test result |
| Meta line | {mcq} MCQ • {written} written • Written answers are auto-graded by AI. | {mcq} MCQ • {written} written • Written answers are checked by AI |
| Regrade button | Re-evaluating… / Re-evaluate with AI | Checking again… / Check again with AI |
| Regrade hint | Use this if your written answers weren't graded. | Use this if your written answers still show no marks. |
| Next steps heading | Next steps | What to do next |
| Weak tips | Re-watch the lectures... / Solve daily practice (DPP)... / Reschedule this test in 3–5 days and aim for at least 50%. | Re-watch the lectures for the chapters in this test. / Practise daily (DPP) questions on the topics listed below. / Schedule this test again in 3–5 days and aim for at least 50%. |
| Average tips | Solve more practice questions... / Quickly revisit... / Retake a similar test — you can easily cross 75% with a bit more focus! | Practise more questions on the topics listed below. / Revisit the chapter summaries for the topics you missed. / Take a similar test again. A little more focus will get you to the next level. |
| Good tips | Excellent! Maintain this with weekly practice tests. / Try a harder chapter test next, or aim for a perfect score on this one. | Great work. Keep it up with a practice test each week. / Try a harder chapter test next, or go for full marks on this one. |
| Weak topics heading | Topics to improve | Topics to work on |
| Fallback names | Topic / Chapter | keep |
| Chapter heading | Performance by chapter | How you did in each chapter |
| Written heading | Written answers — AI evaluation | Your written answers |
| Feedback label | Feedback: | Feedback: |
| Your answer summary | View your answer (extracted from image) | Show your answer (read from your photo) / Show your answer |
| Image link | View uploaded image | View your photo |
| Correct answer summary | View correct answer | Show model answer |

## d. Files Haiku may edit
- `src/pages/MyTestResult.tsx`
- New files only under `src/components/redesign/MyTestResult/`.
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/tests/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/lib/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `cleanOcrText`, `inBatches`, all hooks and queries (`useSelfTest`, `useSelfTestQuestions`, `useSelfTestAnswers`, chapter/topic `useQuery`s, `useQueryClient`), `handleRegrade` (edge function `regrade-self-test`, toasts), the `breakdown` memo, `getTier`, tier conditions, `pass` rule, the early returns, the auth redirect, and the default export.
- Keep links `/my-tests` and `/my-tests/${id}/take`.
