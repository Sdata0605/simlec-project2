# shared: AttendanceCalendar (src/components/admin/students/AttendanceCalendar.tsx)

NOT SKIP: student-visible. It is imported by src/pages/StudentDashboard.tsx (route /student-dashboard). Only that page imports it today; if admin pages reuse it later they get the same theme look, which is fine.

## Importers
- src/pages/StudentDashboard.tsx

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 37 present | `bg-green-500 hover:bg-green-600` | `bg-success text-success-foreground hover:bg-success/90` |
| 39 absent | `bg-red-500 hover:bg-red-600` | `bg-destructive text-destructive-foreground hover:bg-destructive/90` |
| 41 upcoming | `bg-blue-500 hover:bg-blue-600` | `bg-accent text-accent-foreground hover:bg-accent/90` |
| default | `bg-muted hover:bg-muted/80` | keep |
| 62 legend swatch | `w-3 h-3 rounded bg-green-500` | `w-3 h-3 rounded-full bg-success` |
| 66 legend swatch | `w-3 h-3 rounded bg-red-500` | `w-3 h-3 rounded-full bg-destructive` |
| 70 legend swatch | `w-3 h-3 rounded bg-blue-500` | `w-3 h-3 rounded-full bg-accent` |
| 94 day cell | `rounded-md` | `rounded-lg` |
| Card | default | add `rounded-2xl border-border shadow-soft` |

Keep getStatusColor's name and signature.

## Copy
No SimpleLecture or old contact details.

## Rule
Only className strings and visible copy may change. Logic, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
