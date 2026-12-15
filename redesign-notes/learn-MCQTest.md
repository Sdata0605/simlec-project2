# learn-MCQTest spec (Lumora)

File: `src/components/learning/MCQTest.tsx` (495 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-yellow-100` | `bg-warning/10` | 294 |
| `border-green-500` | `border-success/60` | 437 |
| `border-red-500` | `border-destructive/60` | 437 |
| `border-yellow-500` | `border-warning/60` | 294 |
| `fill-yellow-500` | `fill-warning` | 295, 389 |
| `text-green-500` | `text-success` | 441 |
| `text-green-600` | `text-success` | 456, 467 |
| `text-red-500` | `text-destructive` | 443 |
| `text-red-600` | `text-destructive` | 456 |
| `text-yellow-500` | `text-foreground` | 389, 410 |
| `text-yellow-800` | `text-foreground` | 294 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Failed to load questions. Please try again. | keep | 182 |
| Start MCQ Test | "Start MCQ test" | 197 |
| Difficulty Level | "Difficulty level" | 201 |
| 5 Questions | keep | 223 |
| 10 Questions | keep | 224 |
| 15 Questions | keep | 225 |
| 20 Questions | keep | 226 |
| Timer | keep | 232 |
| 15 Minutes | keep | 238 |
| 30 Minutes | keep | 239 |
| 60 Minutes | keep | 240 |
| Unlimited | keep | 241 |
| Important | keep | 295 |
| Previous | keep | 341 |
| Next | keep | 348 |
| Submitting... | keep | 359 |
| Question Palette | "Question palette" | 372 |
| Test Completed! | "Test completed" | 410 |
| Retake Test | "Retake test" | 423 |
| Your Answer: | "Your answer:" | 455 |
| Correct Answer: | "Correct answer:" | 466 |
| Explanation: | keep | 473 |
| No questions available for this topic. | keep | 490 |
| Question | keep | 303 |
| No Questions Available | "No questions available" | 252 |
| Start Test | "Start test" | 252 |

Any other visible literal not listed above: keep.

## SKIP
None.
