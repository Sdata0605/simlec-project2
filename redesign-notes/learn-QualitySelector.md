# learn-QualitySelector spec (Lumora)

File: `src/components/learning/QualitySelector.tsx` (145 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Scope
Video quality dropdown (not part of the player tree). Only the trigger button, dropdown and connection colours are restyled.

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
| `text-green-500` | `text-success` | 59 |
| `text-red-500` | `text-destructive` | 63 |
| `text-yellow-500` | `text-foreground` | 61 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- `getConnectionColor()` returns class strings; change only the returned strings: good to `text-success`, fair to `text-foreground`, poor to `text-destructive`. Keep the conditions.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Network Status | "Network status" | 86 |
| Speed: | keep | 93 |
| Latency: | keep | 97 |
| Recommended: | keep | 101 |
| Video Quality | "Video quality" | 109 |
| Auto | keep | 115 |

Any other visible literal not listed above: keep.

## SKIP
None.
