# learn-ImportantNotesTab spec (Lumora)

File: `src/components/learning/notes/ImportantNotesTab.tsx` (631 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-amber-300/20` | `bg-warning/10` | 559 |
| `bg-amber-50` | `bg-warning/5` | 163 |
| `bg-emerald-100` | `bg-accent/10` | 610 |
| `bg-emerald-50/80` | `bg-accent/5` | 120 |
| `bg-emerald-500/10` | `bg-accent/10` | 560 |
| `bg-emerald-900` | `bg-accent` (pair with text-accent-foreground) | 91, 484, 563, 586 |
| `bg-white` | `bg-card` | 103, 156 |
| `bg-white/60` | `bg-card/60` | 576 |
| `bg-white/70` | `bg-card/70` | 89, 125 |
| `bg-white/80` | `bg-card/80` | 140 |
| `border-amber-200` | `border-warning/30` | 163 |
| `border-emerald-200` | `border-accent/30` | 125 |
| `border-emerald-900/10` | `border-accent/10` | 89, 558 |
| `border-emerald-900/20` | `border-accent/20` | 576 |
| `hover:bg-emerald-800` | `hover:bg-accent/90` | 484 |
| `text-amber-600` | `text-foreground` | 569 |
| `text-amber-950` | `text-foreground` | 163 |
| `text-emerald-600` | `text-accent` | 132 |
| `text-emerald-800` | `text-accent` | 104, 114, 126 |
| `text-emerald-900` | `text-accent` | 576, 610 |
| `text-emerald-900/65` | `text-muted-foreground` | 571 |
| `text-emerald-950` | `text-foreground` | 568 |
| `text-stone-500` | `text-muted-foreground` | 172 |
| `text-stone-700` | `text-foreground` | 121, 129 |
| `text-stone-800` | `text-foreground` | 95 |
| `text-white` | `text-accent-foreground` | 91, 563 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Arbitrary values
| Line | Current | Replacement |
|---|---|---|
| 558 | `bg-[#f5f0df]` | `bg-secondary` (warm paper) |

## Colour notes
- Deep-green paper styling becomes deep-teal accent: solid `bg-emerald-900` badges/icon tiles become `bg-accent text-accent-foreground`; `hover:bg-emerald-800` becomes `hover:bg-accent/90`; borders `border-emerald-900/10` become `border-border`.
- The page-turn CSS class names (`important-book-page--*`) are logic-driven; keep them.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Key points | keep | 127 |
| Memory tip | keep | 166 |
| Remember | keep | 283 |
| This topic does not have any generated note pages yet. | keep | 384 |
| Quick reference | keep | 414 |
| Important formulas | keep | 415 |
| Test yourself | keep | 433 |
| Important questions | keep | 434 |
| Previous page | keep | 462 |
| Next page | keep | 485 |
| Couldn't load important notes | keep | 526 |
| Try again | keep | 532 |
| Important notes are not available yet | keep | 545 |
| Important Notes | "Important notes" | 568 |
| Carefully generated study notes, key points and revision questions | "Study notes, key points and revision questions for this topic" | 571 |
| Page illustrations | keep | 314 |
| Previous illustration | keep | 317 |
| Next illustration | keep | 340 |
| Please try again. | keep | 528 |
| Hide answer | keep | 115 |
| Show answer | keep | 115 |
| Section ${page.sectionIndex + 1} | keep | 274 |
| Show illustration ${index + 1} | keep | 331 |
| Open page ${index + 1} | keep | 472 |
| Topic ${index + 1} | keep | 614 |

Any other visible literal not listed above: keep.

## SKIP
None.
