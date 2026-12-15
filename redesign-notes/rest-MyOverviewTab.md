# rest: MyOverviewTab (src/components/student/tabs/MyOverviewTab.tsx)

## Used by
- src/pages/StudentDashboard.tsx only. Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 104 Flame | `text-orange-500` | `text-primary` |
| all stat `<Card>` | default | add `rounded-2xl border-border bg-card shadow-soft` |
| stat numbers `text-2xl font-bold` | | add `[font-family:var(--font-display)]` |
| other stat icons `text-muted-foreground` | | keep |

## Copy
No change. `DPP Streak`, `days` and all values are real data.

## Rule (for Haiku)
Change ONLY className strings. Keep logic, props, types, hooks, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
