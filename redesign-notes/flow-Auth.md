# flow-Auth (src/pages/Auth.tsx) — route /auth

Tokens: see `_lumora-tokens.md`. Hard rules for all flow pages: see section e.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `promos` / `benefits` arrays, `currentPromo` interval | KEEP | Not rendered. Do not touch. |
| 2 | `OtpVerifyForm` (Back button, "sent to" line, InputOTP 6 slots, submit, Resend) | KEEP | Restyle classes only. Keep `autoComplete="one-time-code"`, `aria-label`, `onChange` filter, `disabled` logic. |
| 3 | `MethodToggle` (Phone OTP / Email OTP / Password) | CHANGE | Becomes a segmented pill control (classes only). Keep `variant` ternaries and `onClick`. |
| 4 | All logic: handlers, `sendPhoneOtp`, `verifyPhoneOtp`, email OTP, `handleEmailLogin`, `handleEmailSignup`, Google handler, session storage, toasts, error dialog strings | KEEP | Toast and dialog copy unchanged (it lives inside handlers). |
| 5 | `GoogleButton`, `OrDivider` | KEEP | Defined but not rendered. Do not touch. The Google SVG hex fills are brand-required and not rendered; leave. |
| 6 | `SEOHead` | CHANGE | Only the signup `description` string changes (see copy). |
| 7 | Hidden mobile header (`<div className="hidden">`) | KEEP | |
| 8 | Page wrapper + 2-column grid | CHANGE | |
| 9 | Desktop promo aside: logo | KEEP | |
| 10 | Aside H1 "Learn Smarter / with AI" + paragraph | CHANGE | Copy + classes. |
| 11 | Aside 5 feature tiles | CHANGE | Keep 4 tiles; REMOVE the `₹2,950 Per Year` tile (hard-coded price, not from backend). |
| 12 | Aside testimonial card (Quote, "Ananya S.") | REMOVE | Unverifiable testimonial. Delete the whole `<div className="rounded-2xl bg-accent/40 ...">` block. |
| 13 | Aside "Trusted by students across Karnataka" line | CHANGE | Copy becomes a non-claim line. |
| 14 | Auth `Card` | CHANGE | CARD on desktop, transparent on mobile. |
| 15 | `Tabs` + `onValueChange` reset logic | KEEP | |
| 16 | `TabsList` (desktop) | CHANGE | Remove `bg-[hsl(140_30%_92%)]` (greenish arbitrary colour). |
| 17 | Login mobile step 1 (heading with emoji, logo glow, 3 method buttons, "Don't have an account?") | CHANGE | Drop emoji from heading; remove gradient glow classes; buttons become CARD-like rows. Keep all `onClick`s. |
| 18 | Login desktop heading "Welcome Back!" | CHANGE | |
| 19 | Mobile step 2 back button + method chip (login and signup) | CHANGE | Chip icon tile loses `from-cyan-500`, `from-amber-500 to-orange-500`, `text-white`. |
| 20 | Pinless Login checkbox + "Recommended" chip + Info tooltip | KEEP | Restyle only; keep `id="pinless-login"`, `onCheckedChange`. |
| 21 | Passwordless info card | CHANGE | Restyle to CARD-QUIET. |
| 22 | Phone OTP login form (+91 prefix box, `login-phone`, SMS/WhatsApp channel, Send OTP, Forgot Password link) | KEEP | Classes + placeholder copy only. |
| 23 | Email OTP login form (`login-email-otp`) | KEEP | Classes only. |
| 24 | Email + password login (`login-email`, `login-password`, `remember-me`, Forgot link, Login) | KEEP | Classes only. |
| 25 | Signup desktop heading | CHANGE | |
| 26 | Signup mobile step 1 (heading with 🚀, logo glow, 3 buttons, "Already have an account?") | CHANGE | Same as #17. |
| 27 | Phone OTP signup (`fullName`, `signup-email`, `signup-phone`, `terms`) | KEEP | Classes + placeholder copy. |
| 28 | Email OTP signup (`fullName-eotp`, `signup-email-eotp`, `signup-phone-eotp`, `terms-eotp`) | KEEP | Same. |
| 29 | Password signup (`signup-fullname-email`, `signup-email-method`, `signup-password` with `minLength={6}`, `terms-email`) | KEEP | Same. |
| 30 | "Your data is safe and secure with us" footer line | CHANGE | Copy softened (no guarantee). |
| 31 | `Footer` (desktop), `BottomNav`, error `AlertDialog` | KEEP | |

## b. Layout

Wrapper: PAGE + `pt-4 md:pt-10 pb-24 md:pb-10`. Inner `container mx-auto px-4 md:px-8`. Grid `md:grid md:grid-cols-2 md:gap-12 max-w-6xl mx-auto items-center`.

Left aside (desktop only): `hidden md:flex flex-col gap-8 rounded-3xl bg-gradient-hero border border-border p-10`.
- Logo `h-10`.
- EYEBROW "Lumora", then h1 as H1 at `md:text-5xl leading-tight`; the second line span `text-primary`. Paragraph BODY `text-base max-w-md mt-4`.
- Feature grid `grid grid-cols-2 gap-3 max-w-md` (4 tiles). Each tile `flex items-center gap-3 rounded-2xl bg-card/70 border border-border p-3`; icon wrapper ICON-TILE-ACCENT (replaces `w-14 h-14 rounded-2xl bg-accent/60`); icon `h-5 w-5` (drop `text-primary`, inherits `text-accent`); label `text-sm font-medium text-foreground`.
- Bottom line `flex items-center gap-2 text-sm text-muted-foreground`, Shield `h-4 w-4 text-accent`.

Right column `max-w-md w-full mx-auto md:mx-0`.
- Card: `w-full border-0 bg-transparent shadow-none md:rounded-2xl md:border md:border-border md:bg-card md:shadow-soft`. CardContent `p-0 md:p-8`.
- TabsList: `hidden md:grid w-full grid-cols-2 mb-6 p-1 h-12 rounded-full bg-muted`. TabsTrigger: `rounded-full h-10 text-sm font-semibold text-muted-foreground data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft`.
- Desktop headings (login + signup): h2 as H2 `md:text-3xl mb-1` (drop `text-primary`), sub BODY.
- MethodToggle wrapper `flex gap-1 mb-5 rounded-full bg-muted p-1`; each Button className `flex-1 h-9 rounded-full text-xs px-2 shadow-none` (the `variant` ternary stays as is).
- Mobile step 1 container `flex flex-col min-h-[calc(100vh-12rem)]`. Heading h2 `text-2xl font-semibold text-foreground mb-1` (remove `text-transparent bg-clip-text bg-gradient-to-r ...`), sub BODY. Logo block: delete the glow div's classes by setting it to `hidden`; logo `h-14 w-auto max-w-[180px] relative`. Method buttons: `w-full flex items-center gap-3 h-14 px-5 rounded-2xl border border-border bg-card shadow-soft active:scale-[0.98] transition-all` with icon `h-5 w-5 text-primary`, label `font-medium text-foreground`. Bottom toggle BODY `text-center pt-4`, link button `text-primary font-semibold hover:underline`.
- Mobile step 2 back button: `inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground active:scale-95 transition-all`. Method chip tile: replace the whole ternary class with the same ICON-TILE for every method (`w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10`), icons `h-4 w-4 text-primary` (replace `text-white`).
- Pinless row unchanged structure; "Recommended" span → CHIP with `bg-accent/10 text-accent` (drop `border border-primary/20`).
- Passwordless card: CARD-QUIET `mb-5 flex gap-3 p-4`; icon circle ICON-TILE-ACCENT `h-9 w-9 rounded-full`; title `text-sm font-semibold text-foreground`.
- Inputs (all auth inputs): replace the long underline class string with `h-11 rounded-xl border-border bg-background` plus `pl-10` where there is a leading icon (leading icons stay `md:hidden` → change to always visible: remove `md:hidden` and `md:pl-3`). +91 prefix box: `w-16 h-11 flex items-center justify-center rounded-xl border border-border bg-muted text-sm font-medium`.
- Channel toggle buttons: add `rounded-full` to existing classes.
- Primary submit buttons (every `bg-gradient-to-r from-primary ...` string): replace with BTN-PRIMARY `w-full h-11 text-base rounded-full`.
- OtpVerifyForm submit: `w-full h-12 text-base rounded-full`. Slots: add `rounded-xl border-border`.
- Links "Forgot password?": `text-sm text-primary hover:underline`.
- Terms label BODY `leading-relaxed`; links `text-primary hover:underline`.
- Bottom safety line: `mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground`; Shield `text-accent`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO signup description | Join 50,000+ students on Lumora. | Create your Lumora account and start learning. |
| Aside eyebrow | (new) | Lumora |
| Aside H1 | Learn Smarter / with AI | Learn smarter / with an AI tutor |
| Aside paragraph | AI-powered platform for SSLC, CET, JEE & NEET concepts. Learn anytime, clear doubts instantly. | Lessons, practice and doubt help for SSLC, CET, JEE and NEET, whenever you have time to study. |
| Tile 1 | AI Avatar Teacher | AI teacher |
| Tile 2 | Instant Doubt Solving | Doubt help |
| Tile 3 | Mock Tests & DPPs | Mock tests and DPPs |
| Tile 4 | Kannada & English Support | Kannada and English |
| Tile 5 | ₹2,950 Per Year | REMOVE |
| Testimonial | (quote, Ananya S., SSLC Student, Karnataka) | REMOVE |
| Aside bottom | Trusted by students across Karnataka | Sign in once, pick up where you left off |
| Tabs | Login / Sign Up | Log in / Sign up |
| Mobile login heading | Let's Sign You In 👋 | Welcome back |
| Mobile login sub | Welcome back, you've been missed! | Choose how you'd like to sign in. |
| Mobile method buttons | Continue with Phone OTP / Email OTP / Password | Continue with phone OTP / Continue with email OTP / Continue with password |
| Mobile login bottom | Don't have an account? Sign Up | New to Lumora? Create an account |
| Desktop login heading | Welcome Back! | Welcome back |
| Desktop login sub | Continue your learning journey | Log in to continue learning. |
| Back to options | Back to options | All sign-in options |
| Method chip labels / MethodToggle | Phone OTP / Email OTP / Password | Phone OTP / Email OTP / Password (keep) |
| Pinless label | Login with OTP (Pinless Login) | Log in with a one-time code |
| Recommended chip | Recommended | Recommended (keep) |
| Tooltip | Skip your password — we'll send a one-time code to your phone or email. | No password needed. We'll send a one-time code to your phone or email. |
| Passwordless title | Passwordless Login | No password needed |
| Passwordless body | We'll send a one-time code to your registered number or email — no password needed. | We'll send a one-time code to your registered phone or email. |
| Phone label | Phone Number / Phone Number * | Mobile number / Mobile number * |
| Phone placeholder (all 3) | 9876543210 | 10-digit mobile number |
| Channel label | Send OTP via | Send code by |
| Buttons | Send OTP / Send OTP to Email / Login / Send OTP & Sign Up / Create Account | Send code / Email me a code / Log in / Send code and sign up / Create account |
| Loading text | Sending OTP... / Logging in... / Creating Account... / Verifying... | Sending code... / Logging in... / Creating account... / Checking code... |
| OtpVerifyForm | Back / Enter the 6-digit OTP sent to {x} / Resend OTP in Ns / Resend OTP | Back / Enter the 6-digit code sent to {x} / Resend code in Ns / Resend code |
| OTP button text props | Verify & Login / Verify & Create Account | Verify and log in / Verify and create account |
| Email labels | Email / Email Address / Email * | Email / Email / Email * |
| Email placeholder | your.email@example.com | you@example.com |
| Password placeholder | Enter your password / Create a password (min 6 characters) | Your password / At least 6 characters |
| Full name label / placeholder | Full Name * / Enter your full name | Full name * / Your full name |
| Remember me / Forgot | Remember me / Forgot Password? | Remember me / Forgot password? |
| Signup desktop heading/sub | Create Your Account / Start your learning journey today | Create your account / It takes less than a minute. |
| Mobile signup heading/sub | Getting Started 🚀 / Create an account to continue! | Create your account / Choose how you'd like to sign up. |
| Mobile signup bottom | Already have an account? Login | Already have an account? Log in |
| Terms | I accept the Terms & Conditions and Privacy Policy | I agree to the Terms & Conditions and Privacy Policy |
| Bottom line | Your data is safe and secure with us | We only use your details to run your account. |
| Error dialog OK, toasts, dialog titles | (all) | KEEP unchanged |

## d. Files Haiku may edit

- `src/pages/Auth.tsx`
- Optional new file `src/components/redesign/flow/flowClasses.ts` (string constants only, see section e). Nothing else.

## e. Rules

- Change only `className` strings and visible copy (JSX text, `placeholder`, button text props such as `buttonText`, SEO strings named above).
- Deleting JSX is allowed only for rows marked REMOVE (they contain no handlers or inputs).
- Do not touch any handler, state, `useEffect`, fetch URL, request body, `required`, `minLength`, `maxLength`, `disabled` expression, `id`, `htmlFor`, `type`, `autoComplete`, `onChange`, `onClick`, `onSubmit`, `onCheckedChange`, or toast/dialog strings.
- No colour names from the forbidden list; no hex. If using `flowClasses.ts`, the only extra edit allowed is one `import` line.
