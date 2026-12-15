# flow-Enroll (src/pages/Enroll.tsx) — route /enroll/:courseSlug

Tokens: see `_lumora-tokens.md`. Child components: `flow-EnrollStepIndicator.md`, `flow-EnrollAuthStep.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | All logic: Razorpay script load, course + featured promo queries, enrollment check, `handleApplyPromo`, `handleSubmit` (free path, `create-payment-order`, Razorpay options incl. `theme: { color: '#6366f1' }`, verify, navigation), `getCoursePriceBreakdown` | KEEP | Do not touch. The Razorpay `theme.color` hex is gateway config, not a class; leave it. |
| 2 | Loading state (`SmartHeader minimal`, Skeleton) | CHANGE | Classes only. |
| 3 | Not-found state ("Course Not Found", Browse All Programs) | CHANGE | EMPTY style. |
| 4 | Coming-soon state | CHANGE | EMPTY style. |
| 5 | `SEOHead`, `SmartHeader minimal`, `Footer`, `BottomNav` | KEEP | |
| 6 | Back button "Back to Course" | CHANGE | BTN-SECONDARY ghost style. |
| 7 | `EnrollStepIndicator` | KEEP | Restyled in its own spec. |
| 8 | `EnrollAuthStep` | KEEP | Restyled in its own spec. |
| 9 | Payment form skeleton card | CHANGE | CARD classes. |
| 10 | Payment form card (`fullName`, `email`, `phone`, `state`, `city`, `terms` checkbox, submit `Pay ₹{total}` / `Enroll Free`) | KEEP | Classes + copy. Button text keeps `₹${total.toLocaleString()}` from the breakdown. |
| 11 | Course Summary card (thumbnail, name, subject Badges) | CHANGE | |
| 12 | Promo card: featured promo button (code, % or ₹ OFF badge from DB, description, "Tap to apply") | CHANGE | Remove `via-purple-500/10 to-pink-500/10`, `from-primary to-purple-600 text-white`, shimmer `via-white/30`. Values stay from `featuredPromo`. |
| 13 | Promo input + Apply/Remove buttons | KEEP | Classes + copy. Apply `onClick={() => handleApplyPromo()}`, Remove onClick unchanged. |
| 14 | Applied promo note (`bg-green-50 ... text-green-700`) | CHANGE | STATUS-OK. |
| 15 | Price Details card (price incl. GST, discount line `text-green-600`, subtotal, GST (18%), total, formula line) | CHANGE | Classes + labels. All numbers stay from `breakdown`. |
| 16 | "What's Included" card | CHANGE | Keep "Full course access" and "Secure payment". REMOVE "1 Year validity" and "Certificate on completion" rows (not backed by course data; see note). |

## b. Layout

Page: `min-h-screen flex flex-col pb-20 md:pb-0 bg-background text-foreground`. `<main className="flex-1 bg-background">`. Inner `container mx-auto max-w-6xl px-4 md:px-6 py-6 md:py-10`.

1. Back button: `variant="ghost"` stays; className `mb-4 md:mb-6 -ml-2 rounded-full text-muted-foreground hover:text-foreground`.
2. Step indicator (own spec).
3. Grid `grid lg:grid-cols-3 gap-6 md:gap-8` (unchanged order classes).
4. Left: payment form Card → CARD (`rounded-2xl border border-border bg-card shadow-soft`). CardHeader `p-5 md:p-6 pb-2 md:pb-4`; CardTitle H2; sub BODY. CardContent `p-5 md:p-6 pt-0`. Inputs `h-11 rounded-xl border-border bg-background`. Labels `text-sm font-medium`. Terms row `flex items-start gap-2 rounded-xl bg-muted/50 p-3`; label BODY. Submit BTN-PRIMARY `w-full h-12 text-base rounded-full`.
5. Right column `space-y-4 md:space-y-5`:
   - Course Summary: CARD. Image `w-full h-40 object-cover rounded-xl`. Name H3 `text-lg`. Subject Badges `variant="secondary"` + className `rounded-full`.
   - Promo: CARD. Title `text-base font-semibold flex items-center gap-2`, Tag icon `h-4 w-4 text-accent`. Featured promo button: `group relative w-full overflow-hidden rounded-xl border-2 border-dashed border-primary/50 bg-primary/5 p-3 text-left transition hover:border-primary hover:bg-primary/10`. Shimmer div → `hidden`. Sparkles `h-5 w-5 text-primary shrink-0` (drop `animate-pulse`). Code `font-mono font-bold text-primary`. OFF badge `rounded-full bg-primary text-primary-foreground border-0`. "Tap to apply" `text-xs font-semibold text-primary whitespace-nowrap`. Input `h-10 rounded-xl uppercase`; Apply BTN-PRIMARY `rounded-full`; Remove BTN-SECONDARY.
   - Applied note: `rounded-xl border p-3 bg-success/10 border-success/30`, text `text-sm font-medium text-success`.
   - Price Details: CARD. Rows `flex justify-between text-sm`, label `text-muted-foreground`, value `text-foreground`. Discount row `text-success`. Total row `border-t border-border pt-3 flex justify-between font-semibold text-lg`, amount `[font-family:var(--font-display)] text-primary`. Formula line `text-xs text-muted-foreground text-right`.
   - What's Included: CARD-QUIET (replaces `bg-primary/5 border-primary/20`); title H3 with Sparkles `text-accent`; rows `flex items-center gap-2 text-sm`, icons `h-4 w-4 text-accent`.
6. Loading/not-found/coming-soon wrappers: `min-h-screen flex flex-col bg-background`. Not-found and coming-soon inner block: EMPTY (`rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md`); h1 H2; button BTN-PRIMARY. Skeleton `h-96 mb-8 rounded-2xl`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found h1 | Course Not Found | We couldn't find that course |
| Browse button (both states) | Browse All Programs | Browse programs |
| Coming soon text | Enrollment for this course is not open yet. | Enrolment for this course hasn't opened yet. |
| Back button | Back to Course | Back to course |
| Form title | Complete Your Enrollment | Your details |
| Form sub | Fill in your details to get started | We'll use these for your receipt and account. |
| Labels | Full Name * / Email Address * / Phone Number * / State / City | Full name * / Email * / Mobile number * / State / City |
| Placeholders | Enter your full name / your@email.com / +91 XXXXX XXXXX / Your state / Your city | Your full name / you@example.com / 10-digit mobile number / State / City |
| Terms | I agree to the terms and conditions and privacy policy | I agree to the terms and conditions and the privacy policy |
| Submit | Processing... / Enroll Free / Pay ₹{total} | Processing... / Enrol for free / Pay ₹{total} |
| Course card title | Course Summary | Your course |
| Promo title | Have a Promo Code? | Promo code |
| Featured promo action | Tap to apply → | Apply |
| Featured badge | {n}% OFF / ₹{amount} OFF | KEEP (values from DB) |
| Promo placeholder | Enter code | Enter code (keep) |
| Promo buttons | Apply / Checking... / Remove | Apply / Checking... / Remove (keep) |
| Applied note | ✓ {discount.description} | ✓ {discount.description} (keep) |
| Price title | Price Details | Price details |
| Rows | Course Price (incl. GST) / Discount / Subtotal (before GST) / GST (18%) / Total Amount | Course price (incl. GST) / Discount / Price before GST / GST (18%) / Total |
| Included title | What's Included | What you get |
| Included rows | Full course access / 1 Year validity / Certificate on completion / Secure payment | Full course access / Secure payment through Razorpay (remove the other two rows) |
| Toasts | (all) | KEEP |

## d. Files Haiku may edit

- `src/pages/Enroll.tsx`
- `src/components/enroll/EnrollStepIndicator.tsx`, `src/components/enroll/EnrollAuthStep.tsx` (per their specs).
- Optional `src/components/redesign/flow/flowClasses.ts` (string constants only).

## e. Rules

Change only `className` strings (adding a `className` prop to an element that has none is allowed) and visible copy. Deletion allowed only for the two What's Included rows marked REMOVE. Do not touch: `handleSubmit`, `handleApplyPromo`, queries, Razorpay options (including `theme.color`), request bodies, `formData` keys, input `id`s, `type`, `required`, `value`, `onChange`, any `onClick`, `disabled` expressions, `total`/`breakdown` maths, or toast strings. No forbidden colour names, no hex in classes, no `bg-gradient-to-*`.
