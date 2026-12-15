# Dashboard (src/pages/Dashboard.tsx) — route /dashboard

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `DashboardSkeleton` (loading / redirect states) | KEEP | Shared component, do not edit. Leave the four early returns untouched. |
| 2 | `SEOHead` "My Dashboard \| Lumora" | KEEP | |
| 3 | `DashboardHeader` (desktop) | KEEP | Shared; do not edit. |
| 4 | NEW welcome band (desktop + mobile) | CHANGE | Pure JSX, no new data: eyebrow + H1 + one line. See layout. |
| 5 | `StudentIDCard` | KEEP | Shared; wrap only. |
| 6 | `SSLCPromoCard` (shown when `!isEnrolledInSSLC`) | CHANGE | Restyle away from amber/orange/red/green; drop the "80% chances" claim. Keep link `/learning/${SSLC_COURSE_ID}?tab=pyqs`. |
| 7 | SSLC tags "Predicted / Important / PYQ" | KEEP | Restyle as CHIPs. |
| 8 | `StudyPlanThreeDayStrip` | KEEP | Shared; wrap only. |
| 9 | `EnrolledCoursesSection` | KEEP | Shared; wrap only. |
| 10 | `UpcomingClasses` | KEEP | Shared; wrap only. Desktop currently sits alone in a 2-col grid (half width, empty right column) - fix by giving it full width or pairing with help cards (see layout). |
| 11 | "Having a problem?" card -> `/support` | CHANGE | |
| 12 | "Got a question?" card -> `/forum` | CHANGE | |
| 13 | `Footer` (desktop) | KEEP | |
| 14 | `MobileLayout title="Dashboard"` | KEEP | Shared wrapper; keep the `title` prop value as "Dashboard". |

Nothing to REMOVE (no tracking or old social links in this file).

## b. Layout

Desktop (`PAGE`):
1. `DashboardHeader`.
2. Welcome band: `<section className="bg-gradient-hero border-b border-border">` with inner `WRAP py-10`. EYEBROW "Your dashboard", H1 "Welcome back", BODY line below (`mt-2 max-w-xl`).
3. Main: `<div className="WRAP py-8 space-y-8">`.
   - Row 1: `StudentIDCard` full width (no wrapper card, it already renders its own card).
   - Row 2: SSLC promo (conditional), full width.
   - Row 3: `StudyPlanThreeDayStrip` full width.
   - Row 4: `EnrolledCoursesSection` full width.
   - Row 5: `grid grid-cols-1 lg:grid-cols-3 gap-6`: `UpcomingClasses` in `lg:col-span-2`; the right column is a `flex flex-col gap-6` holding the two help cards stacked.
4. `Footer`.

Mobile (inside `MobileLayout`): `space-y-5`. Small welcome block first (`rounded-2xl bg-gradient-hero border border-border p-5`, EYEBROW + `text-2xl` h1), then StudentIDCard, SSLC promo, StudyPlanThreeDayStrip, EnrolledCoursesSection, UpcomingClasses, then the two help cards in `grid grid-cols-1 gap-3`.

SSLC promo card: CARD + `p-5 md:p-6 bg-gradient-card`. Left ICON-TILE (Sparkles, `bg-primary/10 text-primary`, `h-12 w-12`). Right: H3 (`text-lg`), BODY, chips row `mt-3 flex flex-wrap gap-2` (three CHIPs; first chip may use `bg-primary/10 text-primary`), BTN-PRIMARY `size="sm" mt-4` with Star + ArrowRight icons kept.

Help cards (both): CARD-HOVER `p-5`, `flex items-center gap-4` on both desktop and mobile. ICON-TILE (LifeBuoy) for support, ICON-TILE-ACCENT (MessagesSquare) for forum. H3 + BODY. BTN-SECONDARY `size="sm"` on the right holding the existing `<Link>`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Welcome eyebrow | (new) | Your dashboard |
| Welcome H1 | (new) | Welcome back |
| Welcome line | (new) | Pick up where you left off, check today's plan and see what's coming next. |
| SSLC title | 🔥 SSLC Model Question Papers | SSLC model question papers |
| SSLC body | Up to 80% chances ... Don't miss this opportunity. | Practise with predicted questions, important topics and past papers, all in one place. |
| SSLC chips | Predicted / Important / PYQ | Predicted / Important / Past papers |
| SSLC button | Explore SSLC Program | Explore the SSLC program |
| Support title | Having a problem? | Stuck on something? |
| Support text (desktop + mobile) | We're here to help! ... / Get quick support for any issues. | Get help with your account, payments or the app. |
| Support button | Support | Get help |
| Forum title | Got a question? | Ask the community |
| Forum text (desktop + mobile) | Join the discussion! ... / Ask & learn from the community. | Post a doubt and learn with other students. |
| Forum button | Forum | Open forum |

## d. Files Haiku may edit
- `src/pages/Dashboard.tsx`
- New files only under `src/components/redesign/Dashboard/` (optional, e.g. `HelpCard.tsx`, `WelcomeBand.tsx`, `SSLCPromoCard.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, any file in `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/skeletons/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep exactly: `useAuth`, `useIsChecker`, `useIsMobile`, the `useQuery` for `dashboard-profile-flags`, both `useEffect` redirects (`/auth`, `/my-courses`), the skeleton early returns, `SSLC_COURSE_ID`, `isEnrolledInSSLC` condition, the default export.
- Keep every link working: `/learning/${SSLC_COURSE_ID}?tab=pyqs`, `/support`, `/forum`.
- If you move `SSLCPromoCard` to `src/components/redesign/Dashboard/`, move `SSLC_COURSE_ID` usage with it unchanged and import it back.
