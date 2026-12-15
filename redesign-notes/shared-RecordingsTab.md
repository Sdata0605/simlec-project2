# shared: RecordingsTab (src/components/learning/RecordingsTab.tsx)

## Importers
- src/pages/Live.tsx

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 210 recording Card | `overflow-hidden hover:shadow-md transition-shadow group` | `overflow-hidden rounded-2xl border-border shadow-soft hover:shadow-hover transition-shadow group` |
| 211 thumbnail | `bg-gradient-to-br from-primary/20 to-primary/5` | `bg-gradient-hero` |
| 212 Video icon | `text-primary/50` | keep |
| 217 Ready badge | `bg-green-500/90 text-white` | `bg-success text-success-foreground` |
| 223 Processing badge | `bg-primary/90 text-white` | `bg-primary text-primary-foreground` |
| 239 duration badge | `bg-black/60 text-white` | `bg-foreground/75 text-background` (a thumbnail, not a video surface, so the black exception does not apply) |
| 248 Watched badge | `bg-green-500 text-white` | `bg-accent text-accent-foreground` |
| 257 play overlay | `bg-black/40` | `bg-foreground/30` |
| all Badges | | add `rounded-full` |
| search Input and filter Selects | | add `rounded-full` |

## Copy
No SimpleLecture or old contact details.

## Rule
Only className strings and visible copy may change. Filtering/grouping logic, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
