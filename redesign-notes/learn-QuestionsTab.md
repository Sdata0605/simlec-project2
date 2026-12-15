# learn-QuestionsTab spec (Lumora)

File: `src/components/learning/QuestionsTab.tsx` (685 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-green-100` | `bg-success/10` | 36 |
| `bg-green-50` | `bg-success/5` | 425, 520 |
| `bg-red-100` | `bg-destructive/10` | 39 |
| `bg-red-50` | `bg-destructive/5` | 427 |
| `bg-yellow-100` | `bg-warning/10` | 38 |
| `border-green-200` | `border-success/30` | 36, 520 |
| `border-green-300` | `border-success/30` | 374, 425 |
| `border-red-200` | `border-destructive/30` | 39 |
| `border-red-300` | `border-destructive/30` | 374, 427 |
| `border-yellow-200` | `border-warning/30` | 38 |
| `dark:bg-green-900/20` | REMOVE (theme tokens handle dark mode) | 425, 520 |
| `dark:bg-red-900/20` | REMOVE (theme tokens handle dark mode) | 427 |
| `dark:border-green-700` | REMOVE (theme tokens handle dark mode) | 374, 425 |
| `dark:border-green-800` | REMOVE (theme tokens handle dark mode) | 520 |
| `dark:border-red-700` | REMOVE (theme tokens handle dark mode) | 374, 427 |
| `dark:text-green-300` | REMOVE (theme tokens handle dark mode) | 521 |
| `dark:text-green-400` | REMOVE (theme tokens handle dark mode) | 515 |
| `dark:text-red-400` | REMOVE (theme tokens handle dark mode) | 515 |
| `text-green-600` | `text-success` | 382 |
| `text-green-700` | `text-success` | 515 |
| `text-green-800` | `text-success` | 36, 521 |
| `text-red-500` | `text-destructive` | 383 |
| `text-red-600` | `text-destructive` | 515 |
| `text-red-800` | `text-destructive` | 39 |
| `text-yellow-800` | `text-foreground` | 38 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- The difficulty map near line 39 holds only class strings: Easy `bg-success/10 text-success border-success/30`, Medium `bg-warning/15 text-foreground border-warning/40`, Advanced `bg-destructive/10 text-destructive border-destructive/30`. Keys stay.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Upload Answer Image | "Upload answer image" | 478 |
| Reading your answer... | keep | 483 |
| Correct Answer: | "Correct answer:" | 521 |
| Explanation: | keep | 530 |
| Practice Results | "Practice results" | 553 |
| No question available. | keep | 609 |
| Previous | keep | 619 |
| Next | keep | 641 |
| Submit your answers? | keep | 652 |
| Answered | keep | 656 |
| Remaining | keep | 660 |
| You won't be able to change answers after submitting. | keep | 663 |
| Cancel | keep | 668 |
| No answers | keep | 130 |
| Please answer at least one question before submitting. | keep | 130 |
| Session expired | keep | 140 |
| Your session has expired. Please log in again and retry. | keep | 141 |
| Image reading issue | keep | 185 |
| Session issue detected | keep | 322 |
| Saving your practice in fallback mode. Please refresh and log in again if this persists. | keep | 323 |
| Submitted! | "Submitted" | 357 |
| Error | keep | 361 |
| Question | keep | 401 |
| Type your answer here or upload an image... | keep | 445 |
| File too large | keep | 462 |
| Max 5MB allowed | keep | 462 |
| Uploaded answer | keep | 492 |
| One at a time | keep | 584 |
| View all | keep | 584 |
| Submitting... | keep | 677 |
| Submit | keep | 677 |
| Could not read answer for Q${questions.indexOf(q) + 1}, but your image was saved. | keep | 185 |
| Practice - ${new Date().toLocaleDateString()} | keep | 305 |

Any other visible literal not listed above: keep.

## SKIP
None.
