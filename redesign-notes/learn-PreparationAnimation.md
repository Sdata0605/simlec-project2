# learn-PreparationAnimation spec (Lumora)

File: `src/components/learning/PreparationAnimation.tsx` (216 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `fill-blue-400` | `fill-accent` | 7 |
| `fill-cyan-400` | `fill-accent` | 54 |
| `fill-green-200/60` | `fill-success-foreground/60` | 20 |
| `fill-green-300` | `fill-success` | 18 |
| `fill-green-300/60` | `fill-success/60` | 19 |
| `fill-green-400/20` | `fill-success/20` | 17 |
| `fill-indigo-400` | `fill-primary` | 47 |
| `fill-orange-300` | `fill-primary` | 62, 63 |
| `fill-orange-400` | `fill-primary` | 61 |
| `fill-purple-400` | `fill-primary` | 27 |
| `fill-rose-300/40` | `fill-primary/40` | 80 |
| `fill-rose-400/10` | `fill-primary/10` | 79 |
| `fill-rose-500` | `fill-primary` | 81 |
| `fill-violet-400/20` | `fill-primary/20` | 88 |
| `stroke-blue-300` | `stroke-accent` | 8 |
| `stroke-blue-400` | `stroke-accent` | 91 |
| `stroke-cyan-300` | `stroke-accent` | 9 |
| `stroke-green-400` | `stroke-success` | 17 |
| `stroke-orange-400` | `stroke-primary` | 64, 65 |
| `stroke-pink-200` | `stroke-primary-foreground` | 38, 39, 40 |
| `stroke-pink-300` | `stroke-primary` | 35, 37 |
| `stroke-pink-400` | `stroke-primary` | 34, 36 |
| `stroke-red-400` | `stroke-destructive` | 89 |
| `stroke-rose-400` | `stroke-primary` | 79, 80 |
| `stroke-sky-300` | `stroke-accent` | 10 |
| `stroke-teal-400` | `stroke-accent` | 72 |
| `stroke-violet-400` | `stroke-primary` | 88 |
| `stroke-yellow-400` | `stroke-warning` | 90 |
| `to-pink-500` | `to-primary` | 186, 193 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Preparing presentation... | keep | 186 |
| This may take a few minutes | keep | 201 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: `<style>` keyframes block and inline `style` (backgroundSize, animation) are not className; keep.
