# rest: MyCoursesTab (src/components/student/tabs/MyCoursesTab.tsx)

## Used by
- src/pages/StudentDashboard.tsx only. Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 21 Lectures `color` | `text-primary` | keep |
| 28 DPPs `color` | `text-orange-500` | `text-primary` |
| 35 Tests `color` | `text-green-500` | `text-accent` |
| 42 PYQ `color` | `text-primary` | `text-accent` |
| 49 Proficiency `color` | `text-yellow-600` | `text-foreground` |
| progress item tiles (~62) | `rounded-lg ... bg-muted...` | `rounded-2xl bg-muted/50` (keep padding) |
| subject / course `<Card>` | default | add `rounded-2xl border-border bg-card shadow-soft` |
| 154 chapter tick | `'text-green-600' : ... 'text-yellow-500' : 'text-muted-foreground'` | `'text-success' : ... 'text-primary' : 'text-muted-foreground'` |

The `color` fields are class strings applied via className, so changing them is a className change.

## Copy
No change (`No chapters available yet.` and all counts are real data).

## Rule (for Haiku)
Change ONLY className strings (including the `color` field values and ternary class strings). Keep logic, labels, hasContent checks, props, types, hooks, Accordion structure, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
