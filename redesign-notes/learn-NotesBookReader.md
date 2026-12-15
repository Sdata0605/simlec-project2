# learn-NotesBookReader spec (Lumora)

File: `src/components/learning/notes/NotesBookReader.tsx` (621 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-amber-500/5` | `bg-primary/5` | 534 |
| `bg-white/40` | `bg-card/40` | 405 |
| `border-amber-500/60` | `border-primary/60` | 534 |
| `hover:bg-white/10` | `hover:bg-card/10` | 265 |
| `text-amber-700` | `text-primary` | 537 |
| `text-emerald-700` | `text-success` | 601 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Arbitrary values
| Line | Current | Replacement |
|---|---|---|
| 252 | `bg-[hsl(var(--book-ink))]` | `bg-foreground` |
| 252 | `text-[hsl(var(--book-page))]` | `text-background` |
| 265 | `text-[hsl(var(--book-page))]` | `text-background` |
| 329 | `bg-[hsl(var(--book-accent))]` | `bg-accent` |
| 335 | `first-letter:text-[hsl(var(--book-accent))]` | `first-letter:text-accent` |
| 370 | `border-[hsl(var(--book-accent))]/25` | `border-accent/25` |
| 387 | `border-[hsl(var(--book-accent))]` | `border-accent` |
| 387 | `bg-[hsl(var(--book-accent))]/10` | `bg-accent/10` |
| 389 | `text-[hsl(var(--book-accent))]` | `text-accent` |
| 405 | `border-[hsl(var(--book-accent))]/25` | `border-accent/25` |
| 443 | `border-[hsl(var(--book-accent))]/25` | `border-accent/25` |
| 443 | `bg-[hsl(var(--book-page))]` | `bg-card` |
| 443 | `text-[hsl(var(--book-ink))]` | `text-foreground` |
| 451 | `hover:bg-[hsl(var(--book-accent))]/10` | `hover:bg-accent/10` |
| 463 | `hover:bg-[hsl(var(--book-accent))]/10` | `hover:bg-accent/10` |
| 535 | `border-[hsl(var(--book-accent))]/50` | `border-accent/50` |
| 535 | `bg-[hsl(var(--book-accent))]/5` | `bg-accent/5` |
| 537 | `text-[hsl(var(--book-accent))]` | `text-accent` |

## Colour notes
- Line 444 `shadow-[0_-2px_8px_rgba(0,0,0,0.06)]` becomes `shadow-soft`.
- `QuestionBlock` (line ~533): change only the class strings in `accentClass` / `headClass`; keep the `accent === "amber"` comparison.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Notes not available yet | keep | 235 |
| Book will appear once this topic has a published AI lecture. | "The book appears once this topic has a published AI lecture." | 236 |
| Contents | keep | 266 |
| Table of contents | keep | 271 |
| Key points | keep | 348 |
| — continued — | keep | 380 |
| Prev | keep | 453 |
| Next | keep | 464 |
| Show solution | keep | 594 |
| Answer: | keep | 601 |
| Explanation: | keep | 607 |
| Important questions | keep | 422 |
| Practice from this topic | keep | 430 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: `<style>` block (lines ~470-520) styles `.book-page`/`.book-prose` with `--book-*` CSS variables: not className. Keep; the variables can be retuned in index.css by the theme owner.
