# rest: DPTCard (src/components/dashboard/DPTCard.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 29 Card | none | `rounded-2xl border-border bg-card shadow-soft` |
| 31 CardTitle | `text-lg font-semibold ...` | keep, add `text-foreground`; Target icon add `text-primary` |
| 37 Completed Today | `bg-green-100 text-green-700` | `rounded-full bg-success/10 text-success border-success/30` |
| 41 Pending badge | variant destructive | add `className="rounded-full"` |
| 47 streak tile | `rounded-lg bg-orange-50 dark:bg-orange-950/20` | `rounded-2xl bg-primary/10` |
| 48 Flame | `text-orange-500` | `text-primary` |
| 49 streak number | `text-orange-600 dark:text-orange-400` | `text-primary` |
| 53 avg tile | `rounded-lg bg-primary/10 dark:bg-primary/20` | `rounded-2xl bg-accent/10` |
| 54-55 avg icon / number | `text-primary`, `text-primary dark:text-primary` | `text-accent` |
| 59 total tile | `rounded-lg bg-green-50 dark:bg-green-950/20` | `rounded-2xl bg-secondary` |
| 60 Calendar | `text-green-500` | `text-foreground` |
| 61 total number | `text-green-600 dark:text-green-400` | `text-foreground` |
| 2xl numbers (49, 55, 61) | `text-2xl font-bold` | add `[font-family:var(--font-display)]` |

## Copy
No change. All numbers (streak, averageScore, totalTests, completionRate) are real props.

## Rule (for Haiku)
Change ONLY className strings. Keep logic, props, types, loading branch, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
