# PracticeResultReview (src/pages/PracticeResultReview.tsx) — route /practice-results/:resultId

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Auth loading spinner | KEEP | Add `bg-background`. |
| 2 | `SEOHead`, `MobileLayout title="Review"`, `DashboardHeader`, `Footer` | KEEP | |
| 3 | Inner loading spinner | KEEP | |
| 4 | Error card "Could not load this result..." + Back | CHANGE | |
| 5 | Back ghost button (`goBack`) | KEEP | |
| 6 | Summary card: "Practice Review", date, "AI review pending" badge, "N/M correct", time taken, big % | CHANGE | Becomes result hero. |
| 7 | Empty "No answer data was recorded for this attempt." | CHANGE | |
| 8 | Question card: Q number, correct/wrong icon, marks badge, question image, question text (MathpixRenderer) / "Question text unavailable." | KEEP | Border loses green/red classes. |
| 9 | MCQ option rows with correct / selected-wrong highlight | KEEP | Highlight classes move to theme tokens. |
| 10 | "Your answer:" block (subjective) | KEEP | |
| 11 | "Your uploaded answer:" image | KEEP | |
| 12 | "Correct Answer:" block | CHANGE | Loses green classes. |
| 13 | Feedback text | KEEP | |
| 14 | "Explanation:" block | KEEP | |

Nothing to REMOVE. `console.warn` stays (logic).

## b. Layout

Desktop: `PAGE` -> `DashboardHeader` -> `container mx-auto px-4 py-8 max-w-4xl` -> `Inner` -> `Footer`.

`Inner` (`space-y-6`):
1. Back: ghost `Button size="sm" className="rounded-full gap-1 -ml-2 text-muted-foreground hover:text-foreground"`.
2. Hero: CARD `overflow-hidden`, body `bg-gradient-hero p-6 md:p-8 flex flex-wrap items-center justify-between gap-6`.
   - Left: EYEBROW "Practice", h1 `text-2xl md:text-3xl font-semibold`, date line BODY `mt-1`; pending badge `ml-2 rounded-full bg-warning/15 text-foreground border border-warning/40`. Stats row `mt-3 flex flex-wrap gap-2`: two CHIPs (CheckCircle2 + "N/M correct", Clock + time).
   - Right: score circle `h-24 w-24 md:h-28 md:w-28 rounded-full bg-card border-4 border-primary/30 shadow-soft flex flex-col items-center justify-center`; value `text-3xl font-semibold text-primary [font-family:var(--font-display)]`; tiny label `text-[11px] text-muted-foreground` "score".
3. Empty: EMPTY (no button).
4. Question list `space-y-4`. Each card: CARD `p-5 space-y-4` + left accent `border-l-4` -> correct: `border-l-success`, wrong: `border-l-destructive` (keep the `correct ?` ternary, only swap class strings).
   - Header row: `Q{n}` in `text-sm font-semibold text-foreground`; icon `text-success` / `text-destructive`; marks CHIP.
   - Question image `rounded-xl border border-border`.
   - Options: rows `rounded-xl border p-3 text-sm`; correct `bg-success/10 border-success/40`; selected wrong `bg-destructive/10 border-destructive/40`; other `bg-muted/40 border-border`. Key `font-semibold text-foreground mr-1`.
   - Your answer: `rounded-xl bg-secondary/60 p-4 text-sm`, label `font-semibold`.
   - Uploaded image: label `text-xs font-medium text-muted-foreground mb-2`, image `max-h-56 rounded-xl border border-border`.
   - Correct answer: `rounded-xl border border-success/30 bg-success/10 p-4 text-sm`, label `font-semibold text-success`.
   - Feedback: `text-sm text-muted-foreground italic`.
   - Explanation: `rounded-xl bg-muted/50 p-4 text-sm`, label `font-semibold text-accent`.

Error: CARD `p-8 text-center`, ICON-TILE `bg-destructive/10 text-destructive` (XCircle), BODY text, BTN-SECONDARY Back.

## c. Copy

| Where | Old | New |
|---|---|---|
| Hero eyebrow | (new) | Practice |
| H1 | Practice Review | Your practice review |
| Pending badge | AI review pending | AI check in progress |
| Correct chip | {score}/{total} correct | keep |
| Score label | (new) | score |
| Error | Could not load this result. It may have been removed or you don't have access. | We couldn't open this result. It may have been removed, or it belongs to another account. |
| Back | Back | Back |
| Empty | No answer data was recorded for this attempt. | No answers were saved for this attempt. |
| Missing question | Question text unavailable. | Question text isn't available. |
| Your answer | Your answer: | Your answer: |
| Uploaded | Your uploaded answer: | Your photo: |
| Correct | Correct Answer: | Correct answer: |
| Explanation | Explanation: | Explanation: |

## d. Files Haiku may edit
- `src/pages/PracticeResultReview.tsx`
- New files only under `src/components/redesign/PracticeResultReview/`.
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/admin/**` (MathpixRenderer), `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep the `useQuery` (fetch, batching, retry), `returnPath` memo (location.state, sessionStorage `last-learning-results-path`, `buildResultReturnPath`), `goBack` (fallback `/my-courses`), `getQuestion`, `isMcq`, `orderedIds` sort, `normalize`, `formatTime`, every option-highlight condition, the auth redirect, and the default export.
