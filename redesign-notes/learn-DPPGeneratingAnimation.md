# learn-DPPGeneratingAnimation spec (Lumora)

File: `src/components/learning/DPPGeneratingAnimation.tsx` (334 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `fill-amber-300` | `fill-warning` | 178 |
| `fill-blue-200` | `fill-accent-foreground` | 21 |
| `fill-blue-400` | `fill-accent` | 17, 164 |
| `fill-blue-400/50` | `fill-accent/50` | 138 |
| `fill-blue-500` | `fill-accent` | 63 |
| `fill-cyan-200` | `fill-accent-foreground` | 22, 33 |
| `fill-cyan-300` | `fill-accent` | 110 |
| `fill-cyan-400/20` | `fill-accent/20` | 70 |
| `fill-emerald-300` | `fill-success` | 30, 53 |
| `fill-emerald-400/30` | `fill-success/30` | 29 |
| `fill-fuchsia-300` | `fill-primary` | 43 |
| `fill-fuchsia-400/70` | `fill-primary/70` | 100 |
| `fill-gray-400` | `fill-muted-foreground` | 135, 137, 177 |
| `fill-gray-500` | `fill-muted-foreground` | 136 |
| `fill-green-300` | `fill-success` | 52 |
| `fill-green-400` | `fill-success` | 88 |
| `fill-green-500/50` | `fill-success/50` | 118 |
| `fill-green-600` | `fill-success` | 119 |
| `fill-indigo-400` | `fill-primary` | 128 |
| `fill-lime-300` | `fill-success` | 54 |
| `fill-lime-300/50` | `fill-success/50` | 120, 121 |
| `fill-lime-400/30` | `fill-success/30` | 117 |
| `fill-orange-300/50` | `fill-primary/50` | 81 |
| `fill-orange-400` | `fill-primary` | 79 |
| `fill-pink-300` | `fill-primary` | 41 |
| `fill-purple-400` | `fill-primary` | 40 |
| `fill-red-400` | `fill-destructive` | 165, 166 |
| `fill-red-500` | `fill-destructive` | 62, 176 |
| `fill-rose-400` | `fill-primary` | 185 |
| `fill-slate-400` | `fill-muted-foreground` | 192 |
| `fill-slate-600` | `fill-muted-foreground` | 193 |
| `fill-teal-200` | `fill-accent-foreground` | 32 |
| `fill-teal-400/50` | `fill-accent/50` | 31 |
| `fill-teal-400/60` | `fill-accent/60` | 72 |
| `fill-violet-300` | `fill-primary` | 42 |
| `fill-violet-400/20` | `fill-primary/20` | 98 |
| `stroke-amber-400` | `stroke-warning` | 175 |
| `stroke-blue-300` | `stroke-accent` | 18 |
| `stroke-blue-300/50` | `stroke-accent/50` | 146 |
| `stroke-blue-400` | `stroke-accent` | 107, 108, 138, 157 |
| `stroke-cyan-300` | `stroke-accent` | 19, 71 |
| `stroke-cyan-400` | `stroke-accent` | 70, 109 |
| `stroke-emerald-400` | `stroke-success` | 29 |
| `stroke-gray-400` | `stroke-muted-foreground` | 167, 168 |
| `stroke-gray-500` | `stroke-muted-foreground` | 137 |
| `stroke-green-400` | `stroke-success` | 50, 156 |
| `stroke-green-500` | `stroke-success` | 88, 90, 91, 118 |
| `stroke-green-600` | `stroke-success` | 89 |
| `stroke-lime-400` | `stroke-success` | 51, 117 |
| `stroke-orange-300` | `stroke-primary` | 80 |
| `stroke-pink-400` | `stroke-primary` | 153 |
| `stroke-red-400` | `stroke-destructive` | 61, 155 |
| `stroke-rose-500` | `stroke-primary` | 185 |
| `stroke-sky-300` | `stroke-accent` | 20 |
| `stroke-sky-400` | `stroke-accent` | 145 |
| `stroke-slate-500` | `stroke-muted-foreground` | 192 |
| `stroke-violet-300` | `stroke-primary` | 99 |
| `stroke-violet-400` | `stroke-primary` | 98 |
| `stroke-white` | `stroke-primary-foreground` | 154 |
| `to-pink-500` | `to-primary` | 308, 317 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- The SVG decorations use `stroke-*`/`fill-*` palette classes; map them per the table (cool hues to accent, warm hues to primary). Particles already use `bg-primary/20`; keep.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Generating Your DPP... | "Generating your DPP..." | 308 |
| AI is crafting personalized questions just for you | "Picking practice questions from this topic" | 311 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: inline `style` on particles and SVG ellipses (transform, random positions) is not colour; keep.
