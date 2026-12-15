# rest: ChatMode (src/components/aiteacher/ChatMode.tsx)

## Used by
- No importer found by grep (currently unused). Change is isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 276 assistant avatar branch | `bg-emerald-100 text-emerald-700` | `bg-accent/10 text-accent` (user branch `bg-primary text-primary-foreground` stays) |
| 316 thinking avatar | `bg-emerald-100 text-emerald-700` | `bg-accent/10 text-accent` |
| outer section / cards with `rounded-2xl border bg-card shadow-sm` | as written | `rounded-2xl border border-border bg-card shadow-soft` |
| assistant bubble `border bg-background` (if present) | | `border border-border bg-muted/50` |
| suggestion chip buttons (variant outline) | | add `rounded-full border-border` |

## Copy
No change. Chat replies with emojis (🎉 💪 😊 👇 ➡️) are message content, not headings: keep.

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments and ternaries). Keep logic, props, types, hooks, state, handlers, chip data, exports, imports and JSX structure exactly the same. Do not add or remove elements. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
