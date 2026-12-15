# flow-EnrollAuthStep (src/components/enroll/EnrollAuthStep.tsx)

Used only by `src/pages/Enroll.tsx`. Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | All logic: session storage, `sendPhoneOtp`, `verifyPhoneOtp`, `sendEmailOtp`, `verifyEmailOtp`, `handleSendOtp`, `handleVerifyOtp`, `handlePasswordAuth`, `handleResend`, auth listener, toasts, `showError` titles | KEEP | Do not touch. |
| 2 | `MethodToggle` (Phone OTP / Email OTP / Password) | CHANGE | Segmented pill, classes only. |
| 3 | `OtpInput` (Back, sent-to line, InputOTP with `autoComplete="one-time-code"`, Verify button, Resend) | KEEP | Classes + copy. |
| 4 | Card header (UserCheck icon, title, sub) | CHANGE | |
| 5 | New/existing user toggle line | KEEP | Classes + copy. |
| 6 | Form fields: `auth-name`, `auth-phone` (+ SMS/WhatsApp channel when `!isNewUser`), `auth-email`, `auth-email-opt`, `auth-phone-opt`, `auth-password`, `auth-phone-pw` | KEEP | Classes + label/placeholder copy. Conditions stay. |
| 7 | Terms checkbox `auth-terms` | KEEP | Copy. |
| 8 | Submit button (3 label variants) | KEEP | Classes + copy. |
| 9 | Error `AlertDialog` | KEEP | |

## b. Layout

- Card → CARD (`rounded-2xl border border-border bg-card shadow-soft`). CardHeader `p-5 md:p-6 pb-2 md:pb-4`. CardTitle `text-xl md:text-2xl font-semibold flex items-center gap-3`; UserCheck icon wrapper not available without new JSX, so icon className `h-5 w-5 text-accent`. Sub BODY. CardContent `p-5 md:p-6 pt-0`.
- MethodToggle wrapper `flex gap-1 mb-4 rounded-full bg-muted p-1`; each Button `flex-1 h-9 rounded-full text-xs px-2 shadow-none`.
- Toggle line BODY; link button `text-primary font-semibold hover:underline`.
- Inputs: add `h-11 rounded-xl border-border bg-background` (they have no className today; adding a `className` prop is allowed).
- Channel buttons: append `rounded-full`.
- Terms row `flex items-start gap-2 rounded-xl bg-muted/50 p-3`; label BODY.
- Submit BTN-PRIMARY `w-full h-11 rounded-full`.
- OtpInput: slots add `rounded-xl border-border`; Verify BTN-PRIMARY `w-full h-11 rounded-full`; Back `text-sm text-muted-foreground hover:text-foreground`; Resend `text-sm text-primary hover:underline disabled:text-muted-foreground`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Title | Verify Your Identity | Sign in to continue |
| Sub | Quick verification to secure your enrollment | Your enrolment and receipt are linked to this account. |
| Toggle (new user) | Already have an account? Sign in | Already have an account? Sign in (keep) |
| Toggle (existing) | Don't have an account? Create one | New here? Create an account |
| Labels | Full Name * / Phone Number * / Email Address * / Email Address (optional) / Phone Number (optional) / Password * | Full name * / Mobile number * / Email * / Email (optional) / Mobile number (optional) / Password * |
| Placeholders | Enter your full name / +91 XXXXX XXXXX / your@email.com / Enter password | Your full name / 10-digit mobile number / you@example.com / Your password |
| Channel label | Send OTP via | Send code by |
| Terms | I agree to the terms and conditions and privacy policy | I agree to the terms and conditions and the privacy policy |
| Submit | Processing... / Create Account & Continue / Sign In & Continue / Send OTP & Continue | Processing... / Create account and continue / Sign in and continue / Send code and continue |
| OTP form | Back / Enter the 6-digit OTP sent to {x} / Verify & Continue / Verifying... / Resend in Ns / Resend OTP | Back / Enter the 6-digit code sent to {x} / Verify and continue / Checking code... / Resend code in Ns / Resend code |
| Toasts, dialog titles, OK | (all) | KEEP |

## d. Files Haiku may edit

- `src/components/enroll/EnrollAuthStep.tsx` only.

## e. Rules

Change only `className` strings (adding a `className` prop to an `Input`/`InputOTPSlot` is allowed) and visible copy. Keep every `id`, `htmlFor`, `type`, `required`, `value`, `onChange`, `onClick`, `onSubmit`, `onCheckedChange`, `disabled`, `autoComplete`, render condition, fetch URL, request body and toast string. No forbidden colour names, no hex.
