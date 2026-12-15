# Profile (src/pages/Profile.tsx) — route /profile

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading state (`Skeleton h-96`) | KEEP | Wrap in `bg-background`, skeleton `rounded-2xl`. |
| 2 | Not-logged-in state "Please Login" + "Go to Login" | CHANGE | |
| 3 | `SEOHead` | KEEP | |
| M1 | Mobile header: back button, "My Profile", avatar, name, email | CHANGE | Coral block -> HERO; white text -> foreground. |
| M2 | Mobile camera button on avatar | REMOVE | Broken UI: it has no `onClick` and uploads nothing. Also drop the `Camera` import. |
| M3 | Mobile badge summary card "My Badges" -> `/my-rewards` | CHANGE | Trophy loses `text-amber-500`. |
| M4 | Mobile form (Full Name, Email disabled, Phone, Date of Birth, Save) | KEEP | Restyle; labels changed. |
| M5 | `BottomNav` | KEEP | |
| D1 | `DashboardHeader` | KEEP | |
| D2 | Desktop profile header card (avatar, name, email) | KEEP | Becomes hero. |
| D3 | Desktop rewards summary card -> `/my-rewards` | CHANGE | |
| D4 | Desktop form card "Profile Information" + helper "Email cannot be changed" | CHANGE | |
| D5 | `Footer` | KEEP | |

## b. Layout

Mobile (`min-h-screen flex flex-col bg-background`):
- Hero: `bg-gradient-hero border-b border-border rounded-b-3xl px-4 pt-10 pb-14`. Top row: back `Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-card"`, h1 `text-lg font-semibold`. Centered avatar `h-24 w-24 ring-4 ring-card shadow-soft`, fallback `bg-primary/10 text-primary text-2xl`. Name `text-xl font-semibold mt-3` (h2), email BODY.
- `main` `flex-1 px-4 -mt-8 pb-24 space-y-4`.
- Badge strip: CARD-HOVER `p-4 cursor-pointer`, left: ICON-TILE (Trophy, `h-9 w-9`) + H3; right: the emoji counts `flex gap-3 text-xs font-medium text-foreground`.
- Form card: CARD `p-5`. Each field: Label `text-sm font-medium text-foreground flex items-center gap-2 mb-1.5` with icon `text-muted-foreground`; Input `h-11 rounded-xl bg-background`; disabled email `bg-muted`. Submit BTN-PRIMARY `w-full size="lg" mt-2` (remove `bg-primary hover:bg-primary`, the variant already does it).

Desktop (`min-h-screen flex flex-col bg-background`):
1. `DashboardHeader`.
2. Hero `bg-gradient-hero border-b border-border`, inner `WRAP max-w-3xl py-10 flex items-center gap-6`: avatar `h-24 w-24 ring-4 ring-card shadow-soft`; EYEBROW "Your account", H1 name, BODY email.
3. `main` `flex-1`, inner `WRAP max-w-3xl py-8 space-y-6`:
   - Rewards strip: CARD-HOVER `p-5 flex items-center justify-between cursor-pointer`. Left ICON-TILE + H3 + BODY sub-line. Right: emoji counts `flex gap-4 text-sm font-medium`, then a `ChevronRight` (optional, from lucide) in `text-muted-foreground`.
   - Form: CARD `p-6 md:p-8`. Heading H2 `text-xl` + BODY line under it, then form `mt-6 grid gap-5 md:grid-cols-2`: Full name (span 2), Email (span 2) with helper text, Phone, Date of birth. Submit BTN-PRIMARY `md:col-span-2 md:w-auto md:justify-self-end px-8`.
4. `Footer`.

Not-logged-in: centered CARD `p-10 text-center max-w-sm`, H1 `text-2xl`, BODY, BTN-PRIMARY.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not-logged-in title | Please Login | Please sign in |
| Not-logged-in text | (new) | Sign in to see and edit your profile. |
| Not-logged-in button | Go to Login | Sign in |
| Mobile title | My Profile | My profile |
| Desktop eyebrow | (new) | Your account |
| Badge strip title (mobile) | My Badges | My rewards |
| Rewards strip title (desktop) | My Rewards | My rewards |
| Rewards sub-line (desktop) | (new) | Badges and certificates you've earned |
| Form heading (desktop) | Profile Information | Personal details |
| Form sub-line (desktop) | (new) | Keep these up to date so your teachers can reach you. |
| Labels | Full Name / Email Address / Phone Number / Date of Birth | Full name / Email / Phone number / Date of birth |
| Name placeholder | Enter your full name | Your full name |
| Phone placeholder | +91 XXXXX XXXXX | keep |
| Email helper | Email cannot be changed | Your email is used to sign in and can't be changed here. |
| Submit | Saving... / Save Changes | Saving... / Save changes |

Toast texts stay as they are (they live in `handleSubmit`, which is logic).

## d. Files Haiku may edit
- `src/pages/Profile.tsx`
- New files only under `src/components/redesign/Profile/` (optional, e.g. `ProfileField.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy (plus removing the dead camera button and its now-unused `Camera` import).
- Keep `useCurrentUser`, `useBadgeSummary`, `useIsMobile`, `formData` state, the `useEffect` that fills it, `handleSubmit` (supabase update, toasts, `refetch`), `isSaving`, all `id`/`htmlFor`/`value`/`onChange`/`type`/`disabled` attributes, and the default export.
- Keep `navigate('/my-rewards')`, `navigate('/auth')`, `navigate(-1)`.
