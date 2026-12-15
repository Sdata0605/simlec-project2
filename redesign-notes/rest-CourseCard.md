# rest: CourseCard (src/components/mobile/CourseCard.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 30 Card | `overflow-hidden hover:shadow-lg transition-shadow cursor-pointer` | `overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer` |
| 38 badge | `absolute top-2 left-2 bg-yellow-500 text-black hover:bg-yellow-600` | `absolute top-2 left-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90` |
| 48 WhatsApp button | `bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors` | `bg-accent text-accent-foreground p-2 rounded-full hover:bg-accent/90 transition-colors` |
| 66 language badge | `text-xs` | `rounded-full text-xs` |

## Copy
No change. Price, original price and title come from props (real data). `incl. 18% GST` is the existing tax note: keep.

## Rule (for Haiku)
Change ONLY className strings. Keep logic, props, types, formatINR calls, handlers, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
