# flow-EnrollStepIndicator (src/components/enroll/EnrollStepIndicator.tsx)

Used only by `src/pages/Enroll.tsx`. Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `currentStep` prop + `isPayment` | KEEP | |
| 2 | Step 1 pill (Check or UserCheck icon, label, mobile number) | CHANGE | Done state loses `bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400`. |
| 3 | Connector line | CHANGE | |
| 4 | Step 2 pill (CreditCard, label, mobile number) | CHANGE | |

## b. Layout

- Wrapper `flex items-center justify-center gap-3 mb-6 md:mb-8`.
- Pill base `flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border`.
- Step 1 ternary: done → `bg-success/10 text-success border-success/30`; active → `bg-primary text-primary-foreground border-primary`.
- Connector `w-10 h-0.5 rounded-full`; ternary: `bg-primary` / `bg-border`.
- Step 2 ternary: active → `bg-primary text-primary-foreground border-primary`; upcoming → `bg-card text-muted-foreground border-border`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Step 1 | Verify Identity | Your account |
| Step 2 | Payment | Payment (keep) |
| Mobile digits | 1 / 2 | 1 / 2 (keep) |

## d. Files Haiku may edit

- `src/components/enroll/EnrollStepIndicator.tsx` only.

## e. Rules

Change only `className` strings (including the strings inside the ternaries) and visible copy. Keep props and logic. No forbidden colour names, no hex.
