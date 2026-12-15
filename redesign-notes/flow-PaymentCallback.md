# flow-PaymentCallback (src/pages/PaymentCallback.tsx) — route /payment-callback

Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `handleCallback` effect (query params, payments lookup, verify-payment body, redirects, timeouts) | KEEP | Do not touch. |
| 2 | `setError(...)` message strings | KEEP | They live inside the logic. The "Your payment is safe" line is noted in the summary but not edited here. |
| 3 | Error view (error text, "Redirecting you shortly...") | CHANGE | Card + STATUS-BAD look. |
| 4 | Verifying view (`PageLoader`, heading, sub) | CHANGE | Card look. |

## b. Layout

- Both wrappers: `min-h-screen bg-background text-foreground flex items-center justify-center p-4`.
- Inner div (both): `max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-8 text-center space-y-4`.
- Error text `text-base font-semibold text-destructive`; sub BODY.
- Verifying heading `text-lg font-semibold text-foreground`; sub BODY. `PageLoader` unchanged (shared component).

## c. Copy

| Where | Old | New |
|---|---|---|
| Error sub | Redirecting you shortly... | Taking you back in a few seconds... |
| Verifying heading | Verifying your payment... | Confirming your payment... |
| Verifying sub | Please wait, do not close this page. | This takes a few seconds. Please keep this page open. |
| `setError` strings | (all) | KEEP |

Note: when verification fails the error view shows but there is no redirect, so the "Taking you back" line is shown wrongly in that one case. That is existing logic; do not change it.

## d. Files Haiku may edit

- `src/pages/PaymentCallback.tsx` only.

## e. Rules

Change only `className` strings and the three JSX text strings above. Nothing inside `useEffect`. No forbidden colour names, no hex.
