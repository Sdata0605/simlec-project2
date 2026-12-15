# shared: TimetableTab (src/components/admin/students/tabs/TimetableTab.tsx)

NOT SKIP: student-visible. Imported by src/pages/StudentDashboard.tsx (/student-dashboard) as well as by the admin StudentDetailView. The real path is `tabs/TimetableTab.tsx`, not `admin/students/TimetableTab.tsx`.

## Importers
- src/pages/StudentDashboard.tsx
- src/components/admin/students/StudentDetailView.tsx (admin; gets the same restyle)

## Colour classes -> replacement
getTypeColor (line 50; used at lines 142 and 179):
| Case | Old | New |
|---|---|---|
| live_class | `bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400` | `bg-primary/10 text-primary` |
| recorded | `bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400` | `bg-accent/10 text-accent` |
| self_study | `bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400` | `bg-success/10 text-success` |
| default | `bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400` | `bg-secondary text-secondary-foreground` |

getSubjectColor (lines 63-69); keep array length 5:
| Old | New |
|---|---|
| `border-l-4 border-l-blue-500` | `border-l-4 border-l-primary` |
| `border-l-4 border-l-green-500` | `border-l-4 border-l-accent` |
| `border-l-4 border-l-purple-500` | `border-l-4 border-l-success` |
| `border-l-4 border-l-orange-500` | `border-l-4 border-l-warning` |
| `border-l-4 border-l-pink-500` | `border-l-4 border-l-primary/50` |

Badges that use getTypeColor: add `rounded-full`. Cards: add `rounded-2xl border-border shadow-soft`.

## Copy
No SimpleLecture or old contact details.

## Rule
Only className strings and visible copy may change. Logic (useMemo filtering, grouping), props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
