# learn-PresentationSlide spec (Lumora)

File: `src/components/learning/PresentationSlide.tsx` (539 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Scope
The slide frame is a presentation playback surface (inline `#303030` background). Black/white classes inside the slide stay under the video-surface exception; only raw palette hues are remapped.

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
| `bg-amber-500/10` | `bg-primary/10` | 358, 467 |
| `bg-amber-500/20` | `bg-primary/20` | 280 |
| `bg-black` | `keep (playback surface)` | 376 |
| `bg-black/50` | `keep (playback surface)` | 382 |
| `bg-slate-800/70` | `bg-foreground/70` | 252, 308, 329, 434, 487 |
| `bg-white/10` | `keep (playback surface)` | 500, 515 |
| `border-amber-500/20` | `border-primary/20` | 358, 465 |
| `border-slate-600/30` | `border-border/30` | 252, 308, 329, 434, 487 |
| `border-white/20` | `keep (playback surface)` | 378, 500, 515 |
| `dark:text-amber-400` | REMOVE (theme tokens handle dark mode) | 359 |
| `from-amber-500/5` | `from-primary/5` | 465 |
| `text-amber-600` | `text-primary` | 281, 468, 471 |
| `text-amber-700` | `text-primary` | 359 |
| `text-green-500` | `text-success` | 257, 334 |
| `text-white` | `keep (playback surface)` | 258, 289, 309, 312, 336, 383, 488, 491, 501, 519, 531 |
| `text-white/70` | `keep (playback surface)` | 244, 321, 438 |
| `to-orange-500/5` | `to-primary/5` | 465 |
| `to-pink-500/10` | `to-accent/10` | 348 |
| `to-pink-500/20` | `to-accent/20` | 276 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Arbitrary values
| Line | Current | Replacement |
|---|---|---|
| 531 | `bg-[#303030]/95` | `bg-black/90` (playback surface exception; the frame stays `#303030` via inline style) |

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Key Points | "Key points" | 245, 322 |
| Key Formula | "Key formula" | 309, 488 |
| Memory tricks to help you remember! | "Memory trick" | 351 |
| Real-world example! | "Real-world example" | 361 |
| Your browser does not support video playback. | keep | 411 |
| Visual Diagram | "Visual diagram" | 439 |
| Image could not be generated. Ask your question again to retry. | keep | 472 |
| Loading slide media... | keep | 533 |
| Visual diagram | keep | 236, 451 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: Line 221 `style={{ backgroundColor: '#303030' }}`: inline style, not className; changing it is outside the className-only rule. Keep.
- SKIP: Video element inside the slide (lines ~376-420): playback surface, keep.
