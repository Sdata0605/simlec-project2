# rest: SupportFeedbackButtons (src/components/support/SupportFeedbackButtons.tsx)

## Used by
- src/components/support/SupportChat.tsx
- src/components/SalesAssistant/SupportChatTab.tsx
Both support chats get the same look; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| compact wrapper (~12) | `rounded-lg ...` | `rounded-2xl` (keep the rest) |
| 22 Resolved (compact) | `gap-1 text-xs h-7 px-2 text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700` | `gap-1 text-xs h-7 px-2 rounded-full text-accent border-accent/40 hover:bg-accent/10 hover:text-accent` |
| 31 Need Help (compact) | `gap-1 text-xs h-7 px-2 text-orange-600 border-orange-600 hover:bg-orange-50 hover:text-orange-700` | `gap-1 text-xs h-7 px-2 rounded-full text-primary border-primary/40 hover:bg-primary/10 hover:text-primary` |
| 43 full wrapper | `bg-muted/50 rounded-lg p-4 border` | `bg-muted/50 rounded-2xl p-4 border border-border` |
| 50 Yes, Resolved | `gap-2 text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700` | `gap-2 rounded-full text-accent border-accent/40 hover:bg-accent/10 hover:text-accent` |
| 58 Need Human Support | `gap-2 text-orange-600 border-orange-600 hover:bg-orange-50 hover:text-orange-700` | `gap-2 rounded-full text-primary border-primary/40 hover:bg-primary/10 hover:text-primary` |

## Copy
| Old | New |
|---|---|
| `Need Human Support` | `Talk to our team` |
All other copy stays.

## Rule (for Haiku)
Change ONLY className strings and the copy above. Keep logic, props (onResolve, onEscalate, compact), types, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
