# ForumGroupChat.tsx redesign spec (Lumora)

Page: `src/pages/ForumGroupChat.tsx` (route `/forum/group/:groupId`, noindex via Helmet). A full-height chat: site `Header`, `GroupChatHeader`, scrolling `MessageList`, typing indicator, `MessageInput`, `GroupInfoSheet`, `BottomNav`. Data: group details, messages, membership, profile, typing users; send-message mutation.

The chat components (`GroupChatHeader`, `MessageList`, `MessageBubble`, `MessageInput`, `GroupInfoSheet`, pickers) live in `src/components/forum/` and are NOT editable here. They already use theme tokens (`bg-card`, `bg-primary/10`, `text-muted-foreground`), so they will follow the Lumora palette as is. Page work only touches the page shell and its three fallback screens.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| Loading screen ("Loading...") | CHANGE | Restyle + copy. |
| Group not found screen (text + "Back to Forum") | CHANGE | Restyle + copy. |
| Not a member card (lock, "Access Restricted", private/public message, "Back to Forum") | CHANGE | Restyle + copy. |
| `Helmet` robots noindex | KEEP | Untouched. |
| `Header` | KEEP | Untouched. |
| `GroupChatHeader` | KEEP | Untouched component, same props. |
| Messages scroll area + `MessageList` + end ref | KEEP | Restyle the wrapper only (`bg-muted/30`). Keep `ref={messagesEndRef}` div. |
| Typing indicator line | CHANGE | Restyle + copy. |
| `MessageInput` | KEEP | Untouched component, same props. |
| `GroupInfoSheet` | KEEP | Untouched component, same props. |
| `BottomNav` | KEEP | Untouched. |

Nothing REMOVED.

## b. New layout
- Chat shell: `flex flex-col h-screen bg-background`. Do not add padding or max-width to the shell (the chat must stay full height).
- Message area wrapper: `flex-1 overflow-y-auto bg-muted/30` (a faint paper tint behind bubbles). Optional inner `mx-auto w-full max-w-4xl` wrapper around `MessageList` + end div is allowed only if it does not move `messagesEndRef` out of the scroll container.
- Typing indicator: `px-4 py-2 text-xs text-muted-foreground italic bg-background border-t border-border` with a small `inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse mr-2` dot before the text.
- **Fallback screens** (loading / not found / not a member): `min-h-screen bg-background grid place-items-center p-4`.
  - Loading: `animate-pulse text-muted-foreground text-sm`.
  - Not found and not-a-member: card `max-w-md w-full rounded-2xl border border-border bg-card p-8 text-center shadow-soft`. Icon tile `mx-auto mb-4 h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center` (Lock for no access; for not-found use an existing lucide icon such as `Users` or `SearchX`, decorative only). `h2 text-2xl font-semibold mb-2`; text `text-muted-foreground mb-5`; button `rounded-full` with ArrowLeft.

## c. Copy changes
| Old | New |
|---|---|
| Loading... | Opening the group chat... |
| Group not found | We couldn't find this group |
| (new line under it, not-found) | It may have been deleted, or the link is old. |
| Back to Forum (both screens) | Back to the forum |
| Access Restricted | This group is members-only |
| This is a private group. Only invited members can access it. | This is a private group. Ask a group admin to add you. |
| You need to join this group to view messages. | Join this group from the forum to see the chat. |
| {names} is/are typing... | {names} is/are typing... (keep, dynamic) |

## d. Files Haiku may edit
- `src/pages/ForumGroupChat.tsx`
- New files only under `src/components/redesign/ForumGroupChat/` (optional presentational `ChatFallbackCard.tsx` taking icon, title, text).

Must NOT edit: `src/components/forum/**`, `src/hooks/useGroupChat*`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same: the auto-scroll effect, `handleSendMessage`, `handleTyping`, `replyTo` handling, `isAdmin` / `isCreator`, every prop passed to `GroupChatHeader`, `MessageList`, `MessageInput`, `GroupInfoSheet`, and the early returns for loading / not found / not a member.
- No hard-coded purple, green, blue colour classes; theme tokens only.
