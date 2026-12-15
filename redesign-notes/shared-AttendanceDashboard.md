# shared: AttendanceDashboard (src/components/learning/AttendanceDashboard.tsx)

## Importers
- src/pages/Live.tsx

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 37 getPercentageColor >= 80 | `text-green-600 dark:text-green-400` | `text-success` |
| 38 >= 60 | `text-yellow-600 dark:text-yellow-400` | `text-primary` |
| 39 else | `text-red-600 dark:text-red-400` | `text-destructive` |
| 65 icon wrapper | `p-2 rounded-full bg-green-500/10` | `p-2 rounded-xl bg-accent/10` |
| 66 CheckCircle | `text-green-500` | `text-accent` |
| other icon wrappers | `p-2 rounded-full bg-primary/10` | `p-2 rounded-xl bg-primary/10` (ICON-TILE look) |
| stat Cards and per-course Card | default Card | add `rounded-2xl border-border shadow-soft` |
| empty Card | `p-8 text-center`; icon `text-muted-foreground opacity-50` | EMPTY: `rounded-2xl border border-border bg-card shadow-soft p-10 text-center`; icon `text-primary` |

Keep getPercentageColor's name and signature (returns a string).

## Copy
No SimpleLecture or old contact details.

## Rule
Only className strings and visible copy may change. Logic, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
