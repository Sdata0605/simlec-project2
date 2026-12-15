# flow-PaymentFailed (src/pages/PaymentFailed.tsx) — route /payment-failed

Tokens: see `_lumora-tokens.md`. Shared status cards: `flow-PaymentStatusViews.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `str`, `retryPath`, `usePaymentOrder`, success redirect, `switch (state.kind)` | KEEP | |
| 2 | `PaymentPageShell` title/description | KEEP | |
| 3 | `FailedCard` Card | CHANGE | CARD. |
| 4 | XCircle icon | CHANGE | Wrapped look via classes only. |
| 5 | Heading "Payment not completed" | KEEP | Restyle. |
| 6 | Body text (contains "it is usually refunded to your account automatically by your bank") | CHANGE | Copy: remove the refund promise. |
| 7 | Reason box (`Reason: {reason}`) | CHANGE | STATUS-BAD. |
| 8 | Order ID box | CHANGE | CARD-QUIET. |
| 9 | Try again (Link to `tryAgainTo`), Contact support (Link `/support`) | KEEP | Classes + copy. |
| 10 | Timeout case extra "Try again" button passed as children | KEEP | Classes. |

## b. Layout

- FailedCard: `max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center`.
- Icon `h-14 w-14 md:h-16 md:w-16 text-destructive mx-auto mb-4`.
- h1 H1 `text-2xl md:text-3xl mb-2`.
- Body BODY `md:text-base`.
- Reason `mt-4 rounded-xl border p-3 text-sm text-left bg-destructive/10 text-destructive border-destructive/30`.
- Order ID box `rounded-xl bg-muted/50 border border-border p-3 my-4`; label `text-xs text-muted-foreground`; value `font-mono font-semibold break-all`.
- Buttons `space-y-3 mt-6`: Try again BTN-PRIMARY `w-full rounded-full`; Contact support BTN-SECONDARY `w-full rounded-full border-border`.
- Timeout children button: `w-full rounded-full border-border`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Heading | Payment not completed | Payment not completed (keep) |
| Body | Your payment didn't go through, so you have not been enrolled. If any money was deducted, it is usually refunded to your account automatically by your bank. | Your payment didn't go through, so you haven't been enrolled. If money was deducted from your account, contact support with the order ID below. |
| Reason prefix | Reason: | Reason: (keep) |
| Order ID label | Order ID | Order ID (keep) |
| Buttons | Try again / Contact support | Try again / Contact support (keep) |

## d. Files Haiku may edit

- `src/pages/PaymentFailed.tsx`
- `src/components/payment/PaymentStatusViews.tsx` (per its own spec).

## e. Rules

Change only `className` strings and visible copy. Keep `retryPath`, every Link `to`, the redirect effect, the switch and props. No forbidden colour names, no hex.
