# flow-PaymentStatusViews (src/components/payment/PaymentStatusViews.tsx)

Used only by PaymentSuccess and PaymentFailed. Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `PaymentPageShell` (SEOHead, SmartHeader, Footer, BottomNav, `print:*` wrappers) | CHANGE | Classes only; keep every `print:` class. |
| 2 | `OrderIdLine` | CHANGE | CARD-QUIET. |
| 3 | `PaymentLoadingCard` (Loader2, text prop default) | CHANGE | Copy + classes. |
| 4 | `PaymentPendingCard` | CHANGE | |
| 5 | `PaymentTimeoutCard` (Clock `text-amber-500`, copy with "usually confirmed within a few minutes", support link, Go to My Courses, children) | CHANGE | Amber → warning token; soften timing promise. |
| 6 | `OrderNotFoundCard` (SearchX, copy, Go to My Courses, Contact support, Reference line) | CHANGE | |
| 7 | `PaymentLookupErrorCard` (AlertTriangle `text-amber-500`, Reload `onClick={() => window.location.reload()}`, Contact support) | CHANGE | Amber → warning token. |
| 8 | Exports and props | KEEP | |

## b. Layout

- Shell content div: `min-h-screen bg-background text-foreground flex items-center justify-center p-4 pb-24 md:pb-8 print:min-h-0 print:block print:p-0`.
- Every status Card: `max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-6 md:p-8 text-center`.
- Icons `h-12 w-12 mx-auto mb-4`: Pending `animate-spin text-primary`; Timeout `text-warning`; NotFound `text-muted-foreground`; LookupError `text-warning`.
- Headings `text-2xl font-semibold tracking-tight text-foreground mb-2`.
- Body BODY.
- OrderIdLine `rounded-xl bg-muted/50 border border-border p-3 my-4`; label `text-xs text-muted-foreground`; value `font-mono font-semibold break-all`.
- Loading card: Loader2 `h-10 w-10 animate-spin mx-auto text-primary`; text `text-base text-muted-foreground`.
- Primary buttons BTN-PRIMARY `w-full rounded-full`; outline buttons BTN-SECONDARY `w-full rounded-full border-border`.
- Inline links `text-primary underline`.
- Reference line `text-xs text-muted-foreground mt-4 break-all`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Loading default | Loading your order details... | Loading your order... |
| Pending heading | Confirming your payment... | Confirming your payment... (keep) |
| Pending body | This usually takes a few seconds. Please don't close or refresh this page. | This can take a few seconds. Please keep this page open. |
| Timeout heading | We're still confirming your payment | We're still confirming your payment (keep) |
| Timeout body | We haven't received a confirmation for this order yet. If money was deducted, it is usually confirmed within a few minutes and your course will appear in My Courses. | We haven't received a confirmation for this order yet. Once it is confirmed, your course will appear in My Courses. |
| Timeout support line | Please contact support with this order ID if you were charged. | If you were charged, contact support with this order ID. (keep the Link around "contact support") |
| Buttons | Go to My Courses / Contact support / Reload | Go to my courses / Contact support / Reload page |
| Not found heading | Order not found | Order not found (keep) |
| Not found body | We couldn't find this order on your account. Make sure you're logged in with the account you used to pay. | We couldn't find this order on your account. Check that you're logged in with the account you paid from. |
| Reference | Reference: {id} | Reference: {id} (keep) |
| Lookup error heading | Couldn't load your order | Couldn't load your order (keep) |
| Lookup error body | Please check your connection and reload this page. | Check your connection and reload the page. |

## d. Files Haiku may edit

- `src/components/payment/PaymentStatusViews.tsx` only.

## e. Rules

Change only `className` strings and visible copy. Keep every export name, prop, Link `to`, the Reload `onClick`, and every `print:` class. No forbidden colour names (`text-amber-500` must go), no hex.
