# learn-PaperTestResults spec (Lumora)

File: `src/components/learning/PaperTestResults.tsx` (575 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Layout (className-only)
- Outer card / panel containers: CARD (`rounded-2xl border border-border bg-card shadow-soft`), padding `p-5 md:p-6` where the container already has padding.
- Inner tiles / option rows / list items: `rounded-2xl border border-border`; selected state `border-primary bg-primary/5`; hover `hover:bg-muted/60`.
- Buttons: add `rounded-full` (BTN-PRIMARY / BTN-SECONDARY / BTN-ACCENT). Badges and pills: CHIP or CHIP-ACTIVE; status badges use STATUS-OK / STATUS-WARN / STATUS-BAD.
- Section headings: H2 / H3; helper text: BODY; small labels above headings: EYEBROW.
- Icon holders (round/square coloured boxes around an icon): ICON-TILE (or ICON-TILE-ACCENT for secondary items).
- Empty states: EMPTY pattern (only re-class existing elements).
- Progress bars: track `bg-muted`, fill `bg-primary`.
- Replace `shadow-lg`/`shadow-xl`/`shadow-2xl` on cards with `shadow-soft` (hover: `hover:shadow-hover`). `rounded-lg`/`rounded-xl` on cards and panels become `rounded-2xl`; keep them on small inputs.

## Colour classes and replacements
Replace each class wherever it appears (all listed lines). Variant prefixes (`hover:`, `md:`, `group-hover:`, `data-[...]:`) are kept.

| Current class | Replacement | Lines |
|---|---|---|
| `bg-orange-100` | `bg-primary/10` | 199 |
| `bg-pink-100` | `bg-primary/10` | 204 |
| `bg-red-100` | `bg-destructive/10` | 206 |
| `bg-sky-100` | `bg-accent/10` | 205 |
| `bg-teal-100` | `bg-accent/10` | 202 |
| `border-green-600` | `border-success/60` | 233, 472 |
| `border-l-gray-300` | `border-l-border` | 449 |
| `border-l-green-500` | `border-l-success/60` | 450 |
| `border-l-red-500` | `border-l-destructive/60` | 450 |
| `border-orange-300` | `border-primary/30` | 199 |
| `border-pink-300` | `border-primary/30` | 204 |
| `border-red-300` | `border-destructive/30` | 206 |
| `border-red-600` | `border-destructive/60` | 477 |
| `border-sky-300` | `border-accent/30` | 205 |
| `border-teal-300` | `border-accent/30` | 202 |
| `border-yellow-600` | `border-warning/60` | 218 |
| `text-gray-500` | `text-muted-foreground` | 463 |
| `text-green-600` | `text-success` | 233, 242, 472, 512, 522 |
| `text-orange-700` | `text-primary` | 199 |
| `text-pink-700` | `text-primary` | 204 |
| `text-red-600` | `text-destructive` | 244, 477, 512 |
| `text-red-700` | `text-destructive` | 206 |
| `text-sky-700` | `text-accent` | 205 |
| `text-teal-700` | `text-accent` | 202 |
| `text-yellow-600` | `text-foreground` | 218, 243, 353 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- The type badge map (lines 199-206) holds only class strings; change the `className` values only, never the keys or labels. Use: dpp `bg-primary/10 text-primary border-primary/30`; previous_year `bg-accent/10 text-accent border-accent/30`; mock `bg-primary/10 text-primary border-primary/30`; practice `bg-accent/10 text-accent border-accent/30`; exam `bg-secondary text-secondary-foreground border-border` (not destructive: an exam is not an error).
- Score colour helper (around line 244) returns class strings: green to `text-success`, amber/yellow to `text-foreground`, red to `text-destructive`. Keep the thresholds.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Pending | keep | 219 |
| AI Graded | "AI graded" | 227 |
| Graded | keep | 234 |
| No Test Results Yet | "No test results yet" | 304 |
| Complete a test from Previous Year, Proficiency, or Exam tabs to see your results here. | keep | 305 |
| Grading... | keep | 355 |
| Review | keep | 385 |
| Your Score | "Your score" | 411 |
| Correct Answers | "Correct answers" | 417 |
| Time Taken | "Time taken" | 423 |
| Question Review | "Question review" | 435 |
| Not Answered | "Not answered" | 463 |
| Image Submitted | "Image submitted" | 468 |
| Correct | keep | 473 |
| Incorrect | keep | 478 |
| Your uploaded answer: | keep | 490 |
| Your answer: | keep | 509 |
| Correct: | keep | 521 |
| Explanation: | keep | 530 |
| Clear Doubt with AI | "Ask AI about this question" | 549 |
| Get a personalized explanation | "Get an explanation for this question" | 552 |
| Loading questions... | keep | 565 |
| DPP | keep | 199 |
| Questions | keep | 200 |
| Assignment | keep | 201 |
| Previous Year | "Previous year" | 202 |
| Proficiency | keep | 203 |
| Mock Test | "Mock test" | 204 |
| Practice | keep | 205 |
| Exam | keep | 206 |
| Your answer | keep | 493 |

Any other visible literal not listed above: keep.

## SKIP
None.
