# shared: PerformanceTierBanner (src/components/tests/PerformanceTierBanner.tsx)

## Importers
- src/pages/MyTestResult.tsx (PerformanceTierBanner, getTier)
- src/pages/MyTestTake.tsx (getTier, getTierMessage only; no visual impact)

## Colour classes -> replacement (TIER_STYLES object; keep its keys, shape and type)
| Tier / field | Old | New |
|---|---|---|
| weak.box | `bg-destructive/10 border-destructive/40 text-destructive-foreground` | `bg-destructive/10 border-destructive/30 text-foreground` (destructive-foreground is white and unreadable on a light tint) |
| weak.iconColor | `text-destructive` | keep |
| average.box | `bg-amber-500/10 border-amber-500/40` | `bg-warning/15 border-warning/40 text-foreground` (STATUS-WARN) |
| average.iconColor | `text-amber-600 dark:text-amber-400` | `text-primary` |
| good.box | `bg-green-500/10 border-green-500/40` | `bg-success/10 border-success/30 text-foreground` (STATUS-OK) |
| good.iconColor | `text-green-600 dark:text-green-400` | `text-success` |
| Card (line 66) | `p-6 border-2` | `p-6 rounded-2xl border shadow-soft` |
| icon circle | `shrink-0 rounded-full p-3 bg-background/40` | `shrink-0 rounded-full p-3 bg-card` |
| percentage span | `text-3xl font-bold tabular-nums` | add `[font-family:var(--font-display)]` (SERIF) |
| tier label span | `... opacity-70` | replace `opacity-70` with `text-muted-foreground` |
| body p | `opacity-90` | replace with `text-muted-foreground` |

## Copy
No SimpleLecture or old contact details. The emoji in getTierMessage titles are returned data also used by MyTestTake; leave those strings unchanged.

## Rule
Only className strings and visible copy may change. Logic, props, exports (getTier, getTierMessage, PerformanceTierBanner, PerformanceTier), types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
