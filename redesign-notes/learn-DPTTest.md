# learn-DPTTest spec (Lumora)

File: `src/components/learning/DPTTest.tsx` (509 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-amber-50` | `bg-warning/5` | 131 |
| `bg-green-100` | `bg-success/10` | 365 |
| `bg-red-100` | `bg-destructive/10` | 366 |
| `border-amber-500/50` | `border-warning/50` | 131 |
| `border-green-500` | `border-success/60` | 283 |
| `dark:bg-amber-950/20` | REMOVE (theme tokens handle dark mode) | 131 |
| `dark:bg-green-900/30` | REMOVE (theme tokens handle dark mode) | 365 |
| `dark:bg-red-900/30` | REMOVE (theme tokens handle dark mode) | 366 |
| `dark:from-green-950` | REMOVE (theme tokens handle dark mode) | 283 |
| `dark:text-amber-400` | REMOVE (theme tokens handle dark mode) | 425 |
| `dark:text-green-300` | REMOVE (theme tokens handle dark mode) | 365 |
| `dark:text-red-300` | REMOVE (theme tokens handle dark mode) | 366 |
| `dark:to-emerald-950` | REMOVE (theme tokens handle dark mode) | 283 |
| `from-green-50` | `from-success/5` | 283 |
| `text-amber-500` | `text-foreground` | 133 |
| `text-amber-600` | `text-foreground` | 425 |
| `text-green-500` | `text-success` | 306, 353 |
| `text-green-700` | `text-success` | 365 |
| `text-orange-500` | `text-primary` | 299, 398 |
| `text-red-500` | `text-destructive` | 313, 355 |
| `text-red-700` | `text-destructive` | 366 |
| `text-yellow-500` | `text-foreground` | 286 |
| `to-emerald-50` | `to-success/5` | 283 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Back | keep | 127 |
| No DPP Questions Available | "No DPP questions available" | 134 |
| DPP questions for this topic have not been uploaded yet. | keep | 135 |
| Please check back later or contact your teacher. | "Check back later or ask your teacher." | 137 |
| Exit | keep | 162 |
| Previous | keep | 224 |
| Submitting... | keep | 235 |
| Next | keep | 243 |
| DPP Completed! | "DPP completed" | 286 |
| Day Streak | "Day streak" | 302 |
| Correct | keep | 309 |
| Incorrect | keep | 316 |
| Back to Dashboard | "Back to dashboard" | 329 |
| Review Your Answers | "Review your answers" | 339 |
| Explanation: | keep | 378 |
| Daily Practice Problems | "Daily practice problems" | 396 |
| Today's Challenge | "Today's challenge" | 406 |
| Test your knowledge with 10 questions on this topic | "Test your knowledge with today's questions on this topic" | 407 |
| Loading... | keep | 417 |
| No DPP questions available yet for this topic | keep | 425 |
| Questions | keep | 434 |
| Mixed | keep | 437 |
| Difficulty | keep | 438 |
| Your Progress | "Your progress" | 447 |
| No DPP completed on this day | keep | 483 |
| Score | keep | 492 |
| Time Taken | "Time taken" | 496 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: Line 433 shows a hard-coded "10" under "Questions". Showing the real count needs `{questions.length}` (logic change). Keep as is and flag it.
- SKIP: Inline style at line ~463 already uses `hsl(var(--primary))`; keep.
