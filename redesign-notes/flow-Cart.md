# flow-Cart (src/pages/Cart.tsx) — route /cart

Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Logic: auth check, `applyDiscount` (discount_codes query, validity checks, `applyPromoToInclusive`), `finalAmount`, `splitInclusiveGST`, toasts, `navigate('/checkout', { state: { discount, discountCode } })` | KEEP | Do not touch. |
| 2 | Loading state ("Loading...") | CHANGE | Classes + copy. |
| 3 | Logged-out card (LogIn icon, heading, text, Login / Sign Up links) | CHANGE | EMPTY style. |
| 4 | Empty-cart card (ShoppingBag, heading, text, Explore Programs) | CHANGE | EMPTY style. |
| 5 | Mobile header (`bg-gradient-to-br from-primary via-primary to-primary`, `text-white`, back button `onClick={() => navigate(-1)}`) | CHANGE | HERO band. |
| 6 | Mobile item cards (grey placeholder square, name, `formatINR(course_price)`, remove button `onClick={() => removeFromCart(item.id)}`) | KEEP | Restyle. |
| 7 | Mobile discount card (label, input, Apply `onClick={applyDiscount}`) | KEEP | Restyle. |
| 8 | Mobile order summary (subtotal, discount `text-green-600`, before GST, GST (18%), total) | CHANGE | Discount → `text-success`. |
| 9 | Mobile sticky checkout bar | KEEP | Restyle; amount stays `formatINR(finalAmount)`. |
| 10 | Desktop "Continue Shopping" link to `/courses` | KEEP | Restyle + copy. |
| 11 | Desktop H1 | CHANGE | H1 token + copy. |
| 12 | Desktop item cards | KEEP | Restyle. |
| 13 | Desktop order summary + discount + Proceed button | CHANGE | Discount → `text-success`. |
| 14 | `SEOHead`, `SmartHeader`, `Footer`, `BottomNav` | KEEP | |

## b. Layout

Loading: `min-h-screen flex items-center justify-center bg-background`; text BODY.

Logged-out / empty: wrapper `min-h-screen bg-background flex items-center justify-center` (empty: add the same flex classes), container `container mx-auto px-4 py-16`. Card → EMPTY `max-w-md mx-auto rounded-2xl border border-border bg-card shadow-soft p-10 text-center`. Icon: `mx-auto mb-4 h-12 w-12 text-primary` (empty cart: `text-primary` instead of `text-muted-foreground`). h2 H2. Text BODY `mb-6`. Buttons: Login BTN-PRIMARY `w-full rounded-full`; Sign Up BTN-SECONDARY `w-full rounded-full border-border`; Explore BTN-PRIMARY `rounded-full`.

Mobile:
- Header: `bg-gradient-hero border-b border-border rounded-b-3xl px-4 pt-10 pb-6`. Back button `h-9 w-9 rounded-full border border-border bg-card text-foreground hover:bg-muted`. h1 `text-lg font-semibold text-foreground`.
- Body `min-h-screen bg-background pb-40 px-4 pt-5`.
- Item card: CARD `p-3`; placeholder square `w-16 h-16 rounded-xl bg-gradient-card flex-shrink-0`; name `font-medium text-sm line-clamp-2`; price `text-base font-semibold text-primary mt-1`; remove button `shrink-0 h-8 w-8 rounded-full hover:bg-destructive/10`, icon `text-destructive`.
- Discount card: CARD `p-4 mb-4`; label `text-sm font-medium mb-2 block`; input `text-sm h-10 rounded-xl`; Apply BTN-SECONDARY `rounded-full border-border`.
- Summary: CARD `p-4`; h2 H3 `mb-3`; rows as now; discount row `text-success`; total row amount `text-primary`.
- Sticky bar: `fixed bottom-16 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur p-4`; button BTN-PRIMARY `w-full rounded-full` (drop `bg-primary hover:bg-primary`).

Desktop:
- No separate hero band on desktop (it would need new JSX). Outer div `min-h-screen bg-background`; container `container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10`; "Continue Shopping" ghost button `mb-4 rounded-full text-muted-foreground hover:text-foreground`; h1 H1 `mb-6 md:mb-8`.
- Grid unchanged. Item card CARD `p-5 md:p-6`; placeholder `w-16 h-16 md:w-24 md:h-24 rounded-xl bg-gradient-card`; name H3 `md:text-lg mb-1 line-clamp-2`; price `text-xl md:text-2xl font-semibold text-primary [font-family:var(--font-display)]`; remove button `shrink-0 rounded-full hover:bg-destructive/10`.
- Summary Card CARD `p-5 md:p-6 sticky top-24`; h2 H2 `mb-4`; separators default; discount row `text-success`; total `text-lg font-semibold`, amount `[font-family:var(--font-display)] text-primary`. Discount input `rounded-xl`; Apply BTN-SECONDARY. Proceed BTN-PRIMARY `w-full h-12 rounded-full`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Loading | Loading... | Loading your cart... |
| Logged-out heading | Login Required | Log in to see your cart |
| Logged-out text | Please login or sign up to view your cart and make purchases | Your cart is saved to your account. Log in or create one to continue. |
| Logged-out buttons | Login / Sign Up | Log in / Sign up |
| Empty heading | Your cart is empty | Your cart is empty (keep) |
| Empty text | Start exploring our programs | Browse programs and add one to get started. |
| Empty button | Explore Programs | Browse programs |
| Mobile + desktop H1 | Shopping Cart | Your cart |
| Continue link | Continue Shopping | Keep browsing |
| Discount label | Discount Code | Promo code |
| Input placeholder | Enter code | Enter code (keep) |
| Apply | Apply | Apply (keep) |
| Summary title | Order Summary | Order summary |
| Rows | Subtotal (incl. GST) / Discount / Subtotal before GST / GST (18%) / Total | Subtotal (incl. GST) / Discount / Price before GST / GST (18%) / Total |
| Mobile sticky | Proceed to Checkout • {amount} | Checkout • {amount} |
| Desktop button | Proceed to Checkout | Go to checkout |
| SEO, toasts | (all) | KEEP |

## d. Files Haiku may edit

- `src/pages/Cart.tsx` only.

## e. Rules

Change only `className` strings and visible copy. Keep `applyDiscount`, `useCart`, all maths, `navigate` calls and their `state` object, every `onClick`, `onChange`, `disabled`, `value`, Link `to`. No forbidden colour names (`text-white`, `hover:bg-white/10`, `text-green-600` must go), no hex, no `bg-gradient-to-*`.
