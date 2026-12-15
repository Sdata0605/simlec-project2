# flow-ForgotPassword (src/pages/ForgotPassword.tsx) — route /forgot-password

Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `useForgotPassword` hook, countdown/resend timers, all handlers, toasts | KEEP | Toast copy unchanged. |
| 2 | `SEOHead` | KEEP | |
| 3 | Page wrapper (`md:bg-gradient-to-b md:from-primary/10 md:to-background`) | CHANGE | Raw gradient → `bg-gradient-hero`. |
| 4 | Card | CHANGE | CARD on desktop. |
| 5 | Logo (desktop) | KEEP | |
| 6 | H1 (mobile "Password Recovery" / desktop "Reset Password") | CHANGE | One wording for both; keep the two spans, same text. |
| 7 | Step subtitle line (4 variants) | CHANGE | Copy. |
| 8 | Error box | CHANGE | STATUS-BAD + `rounded-xl`. |
| 9 | Step 1 form (`id="email"`, Send button, Back to Login link) | KEEP | Classes + copy. |
| 10 | Step 2 OTP (code sent line, expiry timer, InputOTP, Verify button `onClick={handleVerifyOTP}`, Change email, Resend) | KEEP | Classes + copy. The Verify `Button` has no `type`; leave it that way. |
| 11 | Step 3 form (`new-password`, `confirm-password`, both `minLength={6}`) | KEEP | Classes + copy. |
| 12 | Step 4 success (CheckCircle, heading, text, Go to Login) | CHANGE | Icon tile uses success token. |
| 13 | `BottomNav` | KEEP | |

## b. Layout

- Wrapper: `min-h-screen bg-background md:bg-gradient-hero flex items-start pt-10 md:items-center md:pt-0 justify-center p-4 pb-24 md:pb-4`.
- Card: `w-full max-w-md p-6 md:p-8 border-0 bg-transparent shadow-none md:rounded-2xl md:border md:border-border md:bg-card md:shadow-soft`.
- Header block `text-center mb-6`: logo `h-10 mx-auto mb-5 hidden md:block`; no eyebrow (would need new JSX). h1 `text-2xl md:text-3xl font-semibold tracking-tight text-foreground`; subtitle BODY `mt-1`.
- Error box: `mb-4 rounded-xl border p-3 text-sm bg-destructive/10 text-destructive border-destructive/30`.
- Inputs: replace underline string with `h-11 rounded-xl border-border bg-background pl-10`. Leading icons stay.
- All primary buttons (gradient strings): BTN-PRIMARY `w-full h-11 rounded-full`.
- Text links/buttons (Back to Login, Change email, Go back): `text-sm text-muted-foreground hover:text-primary transition-colors` (keep flex classes).
- Resend ternary: enabled `text-primary hover:text-primary/80 font-medium`, disabled `text-muted-foreground cursor-not-allowed` (unchanged).
- OTP slots: no class today; leave InputOTP as is.
- Expiry line BODY; timer `font-mono font-medium text-foreground`.
- Helper "Minimum 6 characters" `text-xs text-muted-foreground mt-1.5`.
- Success: icon circle `mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-success/10` with `CheckCircle h-7 w-7 text-success`; h2 H3 `text-lg`; text BODY.

## c. Copy

| Where | Old | New |
|---|---|---|
| H1 mobile span | Password Recovery | Reset your password |
| H1 desktop span | Reset Password | Reset your password |
| Sub (email step, mobile) | Enter your email to recover your password | Enter your account email and we'll send you a code. |
| Sub (email step, desktop) | Enter your email to receive a verification code | Enter your account email and we'll send you a code. |
| Sub (otp) | Enter the 6-digit code sent to your email | Enter the 6-digit code from your email. |
| Sub (password) | Create a new password for your account | Choose a new password. |
| Sub (success) | Your password has been reset successfully | Your password has been changed. |
| Email label / placeholder | Email Address / your@email.com | Email / you@example.com |
| Send button | Send Verification Code / Sending... | Send code / Sending... |
| Back link | Back to Login | Back to log in |
| Code sent line | Code sent to {email} | Code sent to {email} (keep) |
| Expiry | Expires in {m:ss} | Code expires in {m:ss} |
| Verify button | Verify Code / Verifying... | Verify code / Checking... |
| Change email | Change email | Use a different email |
| Resend | Resend code / Wait 30s to resend | Resend code / Resend available in 30s |
| New password label | New Password | New password |
| Helper | Minimum 6 characters | At least 6 characters |
| Confirm label | Confirm Password | Confirm new password |
| Reset button | Reset Password / Resetting... | Save new password / Saving... |
| Go back | Go back | Back |
| Success heading | Password Reset Complete! | Password updated |
| Success text | You can now login with your new password. | You can now log in with your new password. |
| Success button | Go to Login | Go to log in |
| Toasts | (all) | KEEP |

Placeholders `••••••••` stay.

## d. Files Haiku may edit

- `src/pages/ForgotPassword.tsx`. No new files needed.

## e. Rules

Change only `className` strings and visible copy (JSX text, `placeholder`). Keep every `id`, `htmlFor`, `type`, `required`, `minLength`, `value`, `onChange`, `onClick`, `onSubmit`, `disabled` expression, and all hook/handler/toast code. No forbidden colour names, no hex, no `bg-gradient-to-*`.
