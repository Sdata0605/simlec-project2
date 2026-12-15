# rest: SubjectProgressTable (src/components/dashboard/SubjectProgressTable.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| Card root | none / default | `rounded-2xl border-border bg-card shadow-soft` |
| 80 >= 75% bar | `[&>div]:bg-green-500` | `[&>div]:bg-accent` |
| 82 >= 50% bar | `[&>div]:bg-yellow-500` | `[&>div]:bg-primary` |
| 83 < 50% bar | `[&>div]:bg-red-500` | `[&>div]:bg-destructive` |
| 78 Progress | `h-2` | `h-2 rounded-full bg-muted` |

## Copy
No change. `{completed} of {total} chapters completed` and the percentages are real data.

## Rule (for Haiku)
Change ONLY className strings (the ternary class strings included). Keep the 75 / 50 thresholds, logic, props, types, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
