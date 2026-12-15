# shared: StudentIDCard (src/components/dashboard/StudentIDCard.tsx)

## Importers
- src/pages/Dashboard.tsx (rendered at lines 103 and 138: mobile and desktop branches)

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 37 mobile Card | `p-5 bg-gradient-to-br from-primary/5 via-background to-primary/10 border-primary/20` | `p-5 rounded-2xl bg-gradient-hero border-border shadow-soft` |
| 39 Avatar ring | `ring-primary/20` | keep |
| 44, 132 name h2 | `font-bold` | `font-semibold text-foreground` |
| 58, 63 stat tiles | `bg-background/80 rounded-xl p-3 text-center border` | `bg-card rounded-2xl p-3 text-center border border-border` |
| 60 big % | `text-2xl font-bold text-primary` | add `[font-family:var(--font-display)]` |
| 64 Flame | `text-orange-500` | `text-primary` |
| 83 DPP Card | `p-5` | `p-5 rounded-2xl border-border shadow-soft` |
| 97 day cells | `bg-primary/15 text-primary` / `bg-muted text-muted-foreground` | keep |
| 104, 108 tiles | `bg-muted/50 rounded-lg` | `bg-muted/50 rounded-xl` |
| 110 Trophy | `text-amber-500` | `text-accent` |
| 123 desktop Card | `p-6` | `p-6 rounded-2xl border-border shadow-soft` |
| 129 AvatarFallback | `text-3xl` | `text-3xl bg-primary/10 text-primary` |
| 151 Flame | `text-orange-500` | `text-primary` |
| attendance dots | `bg-primary` / `bg-muted` | keep |

## Copy
No SimpleLecture or old contact details.

## Rule
Only className strings and visible copy may change. Logic, hooks, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
