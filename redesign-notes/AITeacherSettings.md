# AITeacherSettings.tsx redesign spec (Lumora)

Page: `src/pages/AITeacherSettings.tsx` (route `/aiteacher/settings`). A thin shell: auth gate, a sticky header with Back and "How to Use Guide", then `<AITeacherSettingsPanel />` and `<AITeacherGuideModal />`.

The panel and the guide modal live in `src/components/aiteacher/` and are NOT editable by page work. They still use emerald and amber classes inside; that stays until a separate spec covers them. This page only restyles its own shell, which today is emerald (`text-emerald-700`, `from-emerald-50/70`, `bg-emerald-100`, `bg-emerald-700`, `border-emerald-300`, `text-emerald-800`, `hover:bg-emerald-50`, `text-emerald-600`): all of these must go.

Note: the panel renders its own `h1` "AI Teacher settings". To avoid two identical titles, the page header label becomes a short breadcrumb (copy below) instead of a second big title.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `document.title` effect | KEEP | Untouched. |
| Auth loading state (spinner + "Loading settings...") | CHANGE | Restyle spinner to `text-primary`; copy. |
| Logged-out card: lock icon, "Login Required", text, "Log In to Lumora" button, "Back to Home" button | CHANGE | Restyle and copy; keep link targets (`/auth?tab=login&redirect=/aiteacher/settings`, `/`). |
| Sticky header: Back button, title "AI Teacher settings" | CHANGE | Title becomes breadcrumb label. |
| "How to Use Guide" button | CHANGE | Restyle and copy. |
| `AITeacherSettingsPanel` | KEEP | Untouched component. |
| `AITeacherGuideModal` | KEEP | Untouched component, keep `defaultTab="how-to-use"`. |

Nothing REMOVED.

## b. New layout
- Page wrapper (logged in and logged out): `min-h-screen bg-background` with a soft top wash `bg-[linear-gradient(180deg,hsl(var(--secondary))_0%,hsl(var(--background))_320px)]` (theme variables only). Or simply `bg-gradient-hero` (defined in tailwind config) if preferred.
- **Loading**: `min-h-screen bg-background flex flex-col items-center justify-center p-4`; `Loader2 h-8 w-8 text-primary animate-spin mb-2`.
- **Logged out**: centred card `max-w-md w-full rounded-2xl border border-border bg-card p-6 sm:p-8 text-center space-y-5 shadow-soft`. Icon tile `mx-auto h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center`. `h1 text-2xl font-semibold`. Text `text-sm text-muted-foreground`. Primary button `w-full rounded-full` (default variant, no colour override). Secondary `variant="outline" size="sm" className="w-full rounded-full"`.
- **Header**: `sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur`; inner `mx-auto flex max-w-2xl items-center justify-between px-4 py-3`.
  - Left: Back `variant="outline" size="sm" className="gap-1.5 rounded-full"`; then label `text-sm font-medium text-muted-foreground` (not h1).
  - Right: guide button `variant="outline" size="sm" className="gap-1.5 rounded-full text-xs border-accent/40 text-accent hover:bg-secondary"`, icon `text-accent`.
- **Main**: `mx-auto max-w-2xl px-4 py-6 pb-16 space-y-4`. Optionally wrap the panel in `rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-soft` so the panel sits on a card (wrapper is page JSX, panel unchanged).

## c. Copy changes
| Old | New |
|---|---|
| Loading settings... | Loading your settings... |
| Login Required | Log in to set up your AI Teacher |
| Please log in to manage your AI Teacher settings. | Choose how your AI Teacher talks and teaches. Log in to save your choices. |
| Log In to Lumora | Log in to Lumora |
| Back to Home | Back to home |
| Header title "AI Teacher settings" | AI Teacher |
| Back | Back |
| How to Use Guide | How it works |

## d. Files Haiku may edit
- `src/pages/AITeacherSettings.tsx`
- New files only under `src/components/redesign/AITeacherSettings/` (none needed).

Must NOT edit: `src/components/aiteacher/**` (including `AITeacherSettingsPanel.tsx`, `AITeacherGuideModal.tsx`), `src/lib/aiTeacherKeys`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same (`goBack`, `guideOpen`, the `useLocation` / `useQueryClient` calls and the currently unused imports may stay as they are).
- No emerald, green, purple, blue or amber classes in this file after the change; theme tokens only.
