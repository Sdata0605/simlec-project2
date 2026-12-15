# rest: ChatInterface (src/components/SalesAssistant/ChatInterface.tsx)

## Used by
- No importer found by grep (currently unused). Isolated; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 305 message bubble | `max-w-[80%] rounded-lg p-3` | `max-w-[80%] rounded-2xl p-3` (user `bg-primary text-primary-foreground` and assistant `bg-muted text-foreground` stay) |
| 318 loading bubble | `bg-muted rounded-lg p-3` | `bg-muted rounded-2xl p-3` |
| 340 listening dot | `bg-green-500` | `bg-accent` |
| 341 listening text | `text-green-600` | `text-accent` |
| 344 level bar | `bg-green-500` | `bg-accent` |
| 355 input area | `border-t p-4` | `border-t border-border p-4` |
| send / mic buttons | default variant | add `rounded-full` |

## Copy
No change (`AI is speaking...`, `Tap anywhere or just speak to interrupt`, `Listening for your voice...` are accurate).

## Rule (for Haiku)
Change ONLY className strings (including template-literal class strings). Keep logic, props, types, hooks, state, VAD and speech handlers, inline `style` widths, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
