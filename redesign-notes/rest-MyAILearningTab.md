# rest: MyAILearningTab (src/components/student/tabs/MyAILearningTab.tsx)

## Used by
- src/pages/StudentDashboard.tsx only. Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| all `<Card>` | default | add `rounded-2xl border-border bg-card shadow-soft` |
| 113 icon tile | `p-2 bg-green-500/10 rounded-lg` | `p-2 bg-accent/10 rounded-xl` |
| 114 TrendingUp | `text-green-500` | `text-accent` |
| other icon tiles in the stat cards (`bg-primary/10 rounded-lg`) | | `rounded-xl` |
| 175 Present legend dot | `bg-green-500` | `bg-success` |
| 179 Absent legend dot | `bg-red-500` | `bg-destructive` |
| ~193 recent class row | `p-3 bg-muted/50 rounded-lg` | `p-3 bg-muted/50 rounded-2xl` |
| 201 CheckCircle | `text-green-500` | `text-success` |
| 203 XCircle | `text-red-500` | `text-destructive` |
| 222 present pill | `bg-green-500/10 text-green-600` | `bg-success/10 text-success` |
| 223 absent pill | `bg-red-500/10 text-red-600` | `bg-destructive/10 text-destructive` |
| big stat numbers `text-2xl font-bold` | | add `[font-family:var(--font-display)]` |

## Copy
No change. Attendance counts, rates, minutes and dates are real data.

## SKIP
- Lines 44-45 and 49-50: hex `#22c55e` / `#ef4444` in `attendanceChartData.fill` and `chartConfig.color` are chart data, not className. Leave unless the user approves a data-string edit (suggested `hsl(var(--success))` and `hsl(var(--destructive))`). Until then the pie keeps the old green/red while the legend dots use the theme success/destructive tones (close, not identical).

## Rule (for Haiku)
Change ONLY className strings (ternary class strings included). Keep logic, chart data and config objects, props, types, hooks, format() calls, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes. Tokens: see `_lumora-tokens.md`.
