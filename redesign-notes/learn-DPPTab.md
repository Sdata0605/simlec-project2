# learn-DPPTab spec (Lumora)

File: `src/components/learning/DPPTab.tsx` (643 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-green-100` | `bg-success/10` | 291, 331, 368, 441 |
| `bg-green-100/50` | `bg-success/5` | 379 |
| `bg-green-50` | `bg-success/5` | 458, 502, 557, 585 |
| `bg-green-500` | `bg-primary (CHIP-ACTIVE; line 521 answered chip)` | 521 |
| `bg-green-600` | `bg-primary (BTN-PRIMARY, add rounded-full)` | 302, 400, 627, 631 |
| `bg-red-100` | `bg-destructive/10` | 332, 442 |
| `bg-red-100/50` | `bg-destructive/5` | 384 |
| `border-green-500` | `border-success/60` | 441, 557, 585 |
| `border-l-green-500` | `border-l-success/60` | 425 |
| `border-l-red-500` | `border-l-destructive/60` | 425 |
| `border-red-500` | `border-destructive/60` | 442 |
| `dark:bg-green-900/20` | REMOVE (theme tokens handle dark mode) | 458, 557, 585 |
| `dark:bg-green-900/30` | REMOVE (theme tokens handle dark mode) | 379, 441 |
| `dark:bg-green-900/50` | REMOVE (theme tokens handle dark mode) | 291, 331, 368 |
| `dark:bg-green-950/30` | REMOVE (theme tokens handle dark mode) | 502 |
| `dark:bg-red-900/30` | REMOVE (theme tokens handle dark mode) | 384, 442 |
| `dark:bg-red-900/50` | REMOVE (theme tokens handle dark mode) | 332 |
| `dark:from-green-950/50` | REMOVE (theme tokens handle dark mode) | 289, 366 |
| `dark:text-green-300` | REMOVE (theme tokens handle dark mode) | 331 |
| `dark:text-green-400` | REMOVE (theme tokens handle dark mode) | 292, 369, 375, 380, 381 |
| `dark:text-red-300` | REMOVE (theme tokens handle dark mode) | 332 |
| `dark:text-red-400` | REMOVE (theme tokens handle dark mode) | 385, 386 |
| `dark:to-emerald-950/50` | REMOVE (theme tokens handle dark mode) | 289, 366 |
| `from-green-50` | `from-success/5` | 289, 366 |
| `hover:bg-green-700` | `hover:bg-primary/90` | 302, 400, 627, 631 |
| `ring-green-500` | `ring-success` | 520 |
| `ring-orange-500` | `ring-primary` | 522 |
| `text-green-600` | `text-success` | 292, 356, 369, 375, 380, 381 |
| `text-green-700` | `text-success` | 331 |
| `text-orange-500` | `text-primary` | 538 |
| `text-red-600` | `text-destructive` | 385, 386 |
| `text-red-700` | `text-destructive` | 332 |
| `text-white` | `text-primary-foreground` | 302, 521 |
| `to-emerald-50` | `to-success/5` | 289, 366 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- Start / submit buttons with `bg-green-600 hover:bg-green-700 text-white` (line 302) use BTN-PRIMARY instead of success. Answered palette chips (line 521) `bg-green-500 text-white` become CHIP-ACTIVE (`bg-primary text-primary-foreground`). Correct/incorrect markers keep the success/destructive mapping.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Daily Practice Problems | "Daily practice problems" | 294 |
| 5 random questions from this topic — mixed types. Test yourself daily! | "5 random questions from this topic, mixed types." | 295 |
| Loading… | keep | 308 |
| Start DPP | keep | 313 |
| Past Attempts | "Past attempts" | 324 |
| Grading your answers… | keep | 357 |
| DPP Completed! | "DPP completed" | 371 |
| Correct | keep | 382 |
| Incorrect | keep | 387 |
| Unanswered | keep | 392 |
| Back | keep | 397 |
| Try Again | "Try again" | 401 |
| Question Review | "Question review" | 410 |
| Your answer: | keep | 456 |
| Not answered | keep | 456 |
| Correct answer: | keep | 459 |
| Solution: | keep | 467 |
| Previous | keep | 623 |
| Next | keep | 627 |
| Submit DPP | keep | 631 |
| Select a topic | keep | 117 |
| Please select a topic first. | keep | 117 |
| No questions | keep | 132, 142 |
| No questions available for this topic yet. | keep | 132, 142 |
| Error | keep | 169 |
| Failed to load questions. | keep | 169 |
| Enter your numerical answer | keep | 601 |
| Type your answer here… | keep | 611 |
| Graded | keep | 342 |
| Pending | keep | 342 |

Any other visible literal not listed above: keep.

## SKIP
None.
