# NotFound (src/pages/NotFound.tsx) — route `*`

Tokens: `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `useLocation` + `useEffect` console.error | KEEP | |
| 2 | `Helmet` title + robots noindex | KEEP | |
| 3 | `SmartHeader` / `Footer` | KEEP | |
| 4 | "404" h1 | CHANGE | Restyle as big serif number. |
| 5 | Two text lines | CHANGE | Copy. |
| 6 | Return Home button (`Link to="/"`, Home icon) | CHANGE | BTN-PRIMARY + copy. |
| 7 | Second action | (new) | BTN-SECONDARY `Link to="/support"` (existing route). Needs no new import (`Link`, `Button` already imported). |

## b. Layout

Root `min-h-screen flex flex-col bg-background text-foreground`.
`main` → `flex-1 flex items-center justify-center px-4 py-16`.
Inner: CARD `max-w-lg w-full p-8 md:p-10 text-center`.
- EYEBROW "Error 404" (`mb-2`).
- h1 "404" → `text-6xl md:text-7xl font-semibold tracking-tight text-primary` (h1 already gets the serif font).
- Title line `p` → H2 classes `mt-4`.
- Body line → BODY `max-w-sm mx-auto mt-2`.
- Buttons row `mt-6 flex flex-col sm:flex-row gap-3 justify-center`: BTN-PRIMARY (Home), BTN-SECONDARY (Help).
- Optional: show the missing path under the body as `<code className="mt-3 inline-block rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">{location.pathname}</code>` (uses existing `location`; no new data).

## c. Copy

| Where | Old | New |
|---|---|---|
| Helmet title | Page Not Found \| Lumora | unchanged |
| Eyebrow | (new) | Error 404 |
| h1 | 404 | 404 |
| Title line | Oops! Page not found | This page doesn't exist |
| Body | The page you're looking for doesn't exist or has been moved. | The link may be broken, or the page may have moved. |
| Button 1 | Return to Home | Go to home |
| Button 2 | (new) | Get help |

## d. Files Haiku may edit
- `src/pages/NotFound.tsx` only.

## e. Rules
- Change only className strings and visible copy (plus the second button and optional path chip). Keep the hook, effect, Helmet, imports, and `export default NotFound`. Theme colour names only.
