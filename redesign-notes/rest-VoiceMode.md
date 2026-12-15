# rest: VoiceMode (src/components/aiteacher/VoiceMode.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 41 section | `rounded-2xl border bg-card shadow-sm` | `rounded-2xl border border-border bg-card shadow-soft` |
| 47 speaking ping | `bg-emerald-400/30` | `bg-accent/30` |
| 49 teacher avatar | `bg-gradient-to-br from-emerald-600 to-emerald-800 text-white` | `bg-accent text-accent-foreground` |
| 66 Start class | `gap-1.5 bg-emerald-700 hover:bg-emerald-800` | `gap-1.5 rounded-full bg-accent text-accent-foreground hover:bg-accent/90` |
| 71 mute button | `h-9 w-9` | `h-9 w-9 rounded-full border-border` |
| 76 End class | `gap-1.5` | `gap-1.5 rounded-full` |
| 82 notice | `text-amber-700` | `text-primary` |
| 138 note card | `rounded-2xl border bg-gradient-to-br from-emerald-50 to-white p-3.5 shadow-sm` | `rounded-2xl border border-border bg-card p-3.5 shadow-soft` |
| 139 note title | `text-emerald-900` | `text-foreground` |
| 149 teacher bubble | `border bg-background` | `border border-border bg-muted/50` |
| 174 teacher avatar | `bg-emerald-100 text-emerald-700` | `bg-accent/10 text-accent` |

## Copy
No change.

## SKIP
- Line 50 `style={{ boxShadow: ... rgba(16,185,129,0.25) }}`: the emerald colour is in an inline style, not a className. Leave it unless the user approves a style-string edit (suggested `hsl(var(--accent) / 0.25)`).

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments and ternaries). Keep logic, props, types, hooks, state, handlers, inline styles, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
