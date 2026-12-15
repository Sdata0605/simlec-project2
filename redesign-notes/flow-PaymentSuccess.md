# flow-PaymentSuccess (src/pages/PaymentSuccess.tsx) — route /payment-success

Tokens: see `_lumora-tokens.md`. Status cards and page shell: `flow-PaymentStatusViews.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `PRINT_CSS` (white background, `#fff`, `#000`, `#ddd`) | KEEP | Print-only CSS, not Tailwind classes. Leave exactly as is. |
| 2 | `usePaymentOrderId`, `usePaymentOrder`, confetti effect, failed redirect, `switch (state.kind)` | KEEP | |
| 3 | `PaymentPageShell` title/description props | KEEP | |
| 4 | `Row` helper | CHANGE | Classes only. |
| 5 | Receipt Card `id="payment-receipt"` | CHANGE | CARD. Keep `id`. |
| 6 | Success icon (`text-green-500`) + heading + sub | CHANGE | Success token. |
| 7 | Receipt meta block (`receipt-muted` class, receipt number, date, payment ID, student name/email) | CHANGE | Keep the `receipt-muted` class name (print CSS targets it). |
| 8 | Course list with check icons (`text-green-500`) | CHANGE | |
| 9 | Amount rows (price incl. GST + discount only if discount, base, GST, total paid) | KEEP | Classes + labels. All values from `receipt`. |
| 10 | "Keep this receipt..." line with Contact support link | CHANGE | Copy. |
| 11 | Buttons: Go to My Courses (Link), Download receipt `onClick={() => downloadReceipt(receipt)}` | KEEP | Classes + copy. |
| 12 | "Start learning now" link (when `firstSlug`) | KEEP | Classes + copy. |
| 13 | All `print:*` classes | KEEP | Must remain in the new class strings. |

## b. Layout

- Receipt Card: `max-w-2xl w-full rounded-2xl border border-border bg-card shadow-soft p-5 md:p-8`.
- Header `text-center mb-6 md:mb-8`. Icon `h-14 w-14 md:h-16 md:w-16 text-success mx-auto mb-4 print:h-10 print:w-10`. h1 H1 `mb-2`. Sub BODY `md:text-base`.
- Meta block: `receipt-muted rounded-xl bg-muted/50 border border-border p-4 md:p-5 mb-5 md:mb-6`. Inner grid unchanged. Labels `text-xs text-muted-foreground`, values `font-semibold text-foreground` (mono stays for IDs).
- Courses label `text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-2` (EYEBROW). List icons `h-4 w-4 text-success shrink-0`.
- Amount block `border-t border-b border-border py-3 mb-6 text-sm`; inner total divider `border-t border-border mt-2 pt-2`. Row: label `text-muted-foreground` / strong `font-semibold`; value `font-medium text-right` / strong `text-lg font-semibold [font-family:var(--font-display)] text-primary`.
- Help line `text-xs text-muted-foreground text-center mb-6`; link `text-primary underline print:no-underline`.
- Buttons row unchanged structure: Go to My Courses BTN-PRIMARY `flex-1 rounded-full`; Download BTN-SECONDARY `sm:flex-none rounded-full border-border`.
- Start learning link `text-primary font-medium hover:underline`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Heading | Payment successful | Payment successful (keep) |
| Sub | You're enrolled. This is your payment receipt. | You're enrolled. Here is your receipt. |
| Meta labels | Receipt number / Date / Payment ID / Student | Receipt number / Date / Payment ID / Student (keep) |
| Course label | Course / Courses | Course / Courses (keep) |
| Row labels | Course price (incl. GST) / Discount ({code}) / Base amount / GST 18% (included) / Total paid | Course price (incl. GST) / Discount ({code}) / Price before GST / GST 18% (included) / Total paid |
| Help line | Lumora · Keep this receipt for your records. Need help? Contact support | Lumora · Keep this receipt for your records. Questions? Contact support |
| Buttons | Go to My Courses / Download receipt | Go to my courses / Download receipt |
| Link | Start learning now | Start learning |

## d. Files Haiku may edit

- `src/pages/PaymentSuccess.tsx`
- `src/components/payment/PaymentStatusViews.tsx` (per its own spec).

## e. Rules

Change only `className` strings and visible copy. Keep `id="payment-receipt"`, the `receipt-muted` class token, every `print:` class, `PRINT_CSS`, `downloadReceipt`, every amount/ID value and `formatRupees` / `formatReceiptDate` call, and the state switch. No forbidden colour names (`text-green-500` must go), no hex in classes.
