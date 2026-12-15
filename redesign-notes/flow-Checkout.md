# flow-Checkout (src/pages/Checkout.tsx) — route /checkout

Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Logic: `location.state` discount/promo, `finalAmount`, `splitInclusiveGST`, `ensureRazorpay`, `handleSubmit` (create-payment-order body, Razorpay options incl. `theme.color '#6366f1'`, verify-payment, `clearCart`, navigation), toasts | KEEP | Do not touch. Razorpay `theme.color` hex is gateway config, leave it. |
| 2 | `SEOHead`, `SmartHeader`, `Footer`, `BottomNav` | KEEP | |
| 3 | H1 "Checkout" | CHANGE | H1 token + eyebrow-style sub not possible without JSX; copy only. |
| 4 | Contact form card (`fullName`, `email`, `phone`, `state`, `city`, `terms` checkbox + native `<label>`, submit `Pay {formatINR(finalAmount)}`) | KEEP | Classes + copy. |
| 5 | Order summary card (item rows, subtotal, discount row `text-green-600` with promo code, base, GST (18%), total) | CHANGE | Discount → `text-success`. All amounts stay. |

## b. Layout

- Outer `min-h-screen bg-background text-foreground pb-20 md:pb-0`. Container `container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10`.
- h1 H1 `mb-6 md:mb-8`.
- Grid `grid lg:grid-cols-3 gap-6 md:gap-8` (order classes unchanged).
- Form Card → CARD `p-5 md:p-6`. h2 H2 `mb-5`. Form `space-y-4`. Inputs: add `h-11 rounded-xl border-border bg-background`. Labels `text-sm font-medium`. Terms row `flex items-center gap-2 rounded-xl bg-muted/50 p-3 mt-2` (replace `space-x-2 pt-4`); label `text-sm text-muted-foreground cursor-pointer`. Submit BTN-PRIMARY `w-full h-12 text-base rounded-full`.
- Summary Card → CARD `p-5 md:p-6 lg:sticky lg:top-24`. h2 H2 `mb-4`. Item rows `flex justify-between gap-4 text-sm`, name `text-muted-foreground`, price `text-foreground font-medium`. Discount row `flex justify-between text-success`. Total row `flex justify-between items-baseline text-lg font-semibold`; amount `text-2xl [font-family:var(--font-display)] text-primary`.

## c. Copy

| Where | Old | New |
|---|---|---|
| H1 | Checkout | Checkout (keep) |
| Form title | Contact Information | Your details |
| Labels | Full Name * / Email * / Phone Number * / State / City | Full name * / Email * / Mobile number * / State / City |
| Terms | I accept the terms and conditions | I agree to the terms and conditions |
| Submit | Processing... / Pay {amount} | Processing... / Pay {amount} (keep) |
| Summary title | Order Summary | Order summary |
| Rows | Subtotal (incl. GST) / Discount ({code}) / Base (before GST) / GST (18%) / Total | Subtotal (incl. GST) / Discount ({code}) / Price before GST / GST (18%) / Total |
| SEO, toasts | (all) | KEEP |

No placeholders exist today; do not add any.

## d. Files Haiku may edit

- `src/pages/Checkout.tsx` only.

## e. Rules

Change only `className` strings (adding `className` to an `Input` that has none is allowed) and visible copy. Keep every `id`, `htmlFor`, `type`, `required`, `value`, `onChange`, `onCheckedChange`, `onSubmit`, button `type="submit"`, `disabled`, and all of `handleSubmit` / `ensureRazorpay`. No forbidden colour names, no hex in classes.
