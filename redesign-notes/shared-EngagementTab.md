# shared: EngagementTab (src/components/admin/students/tabs/EngagementTab.tsx)

NOT SKIP: student-visible. Imported by src/pages/StudentDashboard.tsx (/student-dashboard) as well as by the admin StudentDetailView. The real path is `tabs/EngagementTab.tsx`.

## Importers
- src/pages/StudentDashboard.tsx
- src/components/admin/students/StudentDetailView.tsx (admin; gets the same restyle)

## Colours -> replacement
| Line | Old | New |
|---|---|---|
| 104 chart data `color` | `"#22c55e"` | `"hsl(var(--success))"` |
| 105 chart data `color` | `"#f59e0b"` | `"hsl(var(--warning))"` |
| 121 TrendingUp | `text-green-500` | `text-success` |
| 122 span | `text-green-500` | `text-success` |
| 142 Line stroke | `hsl(var(--primary))` | keep |
| 168 attendance % | `text-green-500` | `text-success` |
| 210 Video icon | `text-purple-500` | `text-accent` |
| 249 Pie `fill` | `"#8884d8"` | `"hsl(var(--primary))"` |
| stat tiles | `bg-muted rounded-lg` | `bg-muted/50 rounded-xl` |
| Cards | default | add `rounded-2xl border-border shadow-soft` |

The chart `color`/`fill` string literals above are the only non-className values that may change.

## Copy
No SimpleLecture or old contact details. "Class Average: 75" is hard-coded copy; leave it (out of scope).

## Rule
Only className strings, the chart colour literals listed above, and visible copy may change. Data shaping, queries, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
