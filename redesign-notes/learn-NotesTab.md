# learn-NotesTab spec (Lumora)

File: `src/components/learning/notes/NotesTab.tsx` (448 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-amber-500/10` | `bg-warning/10` | 299 |
| `bg-amber-500/20` | `bg-warning/20` | 303 |
| `border-amber-400/50` | `border-warning/50` | 299, 382 |
| `dark:text-amber-200` | REMOVE (theme tokens handle dark mode) | 303 |
| `dark:text-amber-300` | REMOVE (theme tokens handle dark mode) | 300, 307 |
| `hover:bg-amber-500/15` | `hover:bg-warning/15` | 299 |
| `text-amber-700` | `text-foreground` | 307 |
| `text-amber-800` | `text-foreground` | 300 |
| `text-amber-900` | `text-foreground` | 303 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Couldn't load notes. Please try again. | keep | 120 |
| Notes not available yet | keep | 132 |
| Notes appear once this topic has a published AI lecture. | keep | 133 |
| Key points | keep | 240 |
| Important questions | keep | 301 |
| Practice questions | keep | 322 |
| No questions in the Question Bank for this subtopic yet. | keep | 332 |
| Generating… | keep | 348 |
| Generate practice questions | keep | 350 |
| AI | keep | 407 |
| Answer | keep | 418 |
| Explanation | keep | 429 |
| Practice questions ready | keep | 91 |
| Couldn | keep | 98 |
| Hide answer | keep | 413 |
| Show answer | keep | 413 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: `<style>` print block (line ~362) with `color: #000`: print-only CSS, not className. Keep.
