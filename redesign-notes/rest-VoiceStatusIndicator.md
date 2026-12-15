# rest: VoiceStatusIndicator (src/components/SalesAssistant/VoiceStatusIndicator.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

The avatar is a still image (or emoji), not a video, so the video-surface black/white exception does NOT apply.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 27 listening `color` | `border-green-500` | `border-accent` |
| 31 processing `color` | `border-yellow-500` | `border-warning` |
| 46 avatar frame | `rounded-2xl shadow-2xl` | `rounded-2xl shadow-soft` |
| 52 listening glow | `bg-green-500/30 animate-pulse` | `bg-accent/30 animate-pulse` |
| 54 processing glow | `bg-yellow-500/30` | `bg-warning/30` |
| 61, 76 placeholder | `bg-gradient-to-br from-primary/20 to-secondary/20` / `from-primary/30 to-secondary/30` | `bg-gradient-card` |
| 84 name overlay | `bg-gradient-to-t from-black/80 via-black/40 to-transparent` | `bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent` |
| 86 name | `text-white` | `text-background` |
| 87 role | `text-white/80` | `text-background/80` |
| 92 processing overlay | `bg-black/50` | `bg-foreground/50` |
| 93 Loader2 | `text-white` | `text-background` |
| 114 listening ring | `border-green-500/50` | `border-accent/50` |
| 133 VAD pill | `bg-green-500/10` | `bg-accent/10` |
| 134 dot | `bg-green-500` | `bg-accent` |
| 135 text | `text-green-600` | `text-accent` |
| 138 level bar | `bg-green-500` | `bg-accent` |

`text-background` on `from-foreground` keeps contrast in both light and dark mode.

## Copy
No change. `Rahul` / `Priya` / `Educational Counselor` are the existing persona names; keep.

## Rule (for Haiku)
Change ONLY className strings (including the `color` field values in getStateConfig and template-literal class strings). Keep logic, props, types, state names, `text` values, onError handler, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
