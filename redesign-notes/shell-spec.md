# Lumora Shell Redesign Spec (for Haiku)

Scope: `src/components/Header.tsx`, `src/components/SmartHeader.tsx`, `src/components/Footer.tsx`, `src/components/MegaMenu.tsx`, `src/components/mobile/MobileLayout.tsx`. Edit nothing else.

## 0. Hard rules (read first)

1. Change ONLY JSX structure, `className` strings and visible copy. Do NOT change hooks, `useState`/`useEffect`/`useRef`, handlers (`handleLogout`, `handleSearchSubmit`, `handleSearchSelect`, `handleGoalClick`, `handleMobileNavigate`, `closeMenu`, `getUserInitials`, `getCategoryDisplayName`), data fetching (`useSearchCourses`, `useExploreByGoalPublic`, `useCategoriesHierarchy`, `useNotices`, `useAuth`, `useCurrentUser`), auth checks (`user ? … : …`, `isAuthenticated`, `isLoading`, `minimal`), routing, or props/interfaces.
2. Keep export names and signatures exactly: `export const Header = ({ minimal = false }…)`, `export const SmartHeader`, `export const Footer = () =>`, `export const MegaMenu = () =>`, `export const MobileLayout` with `MobileLayoutProps` unchanged. Named exports only; no default exports added.
3. Every existing `to=`/`href=` route path stays exactly as written unless this spec says REMOVE. Do not invent routes. Valid routes used here: `/`, `/programs`, `/programs/<slug>…`, `/explore/<slug>`, `/about`, `/how-it-works`, `/success-stories`, `/support`, `/terms`, `/privacy`, `/contact`, `/auth?tab=login`, `/auth?tab=signup`, `/profile`, `/dashboard`, `/my-courses`, `/recordings`.
4. Colours: theme tokens only (`bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-accent`, `text-accent-foreground`, `bg-card`, `bg-muted`, `text-muted-foreground`, `bg-secondary`, `border-border`, opacity forms like `bg-primary/10`, `text-background/70`). NO `purple-*`, `violet-*`, `green-*`, `emerald-*`, hex, `text-white`, `bg-gradient-primary`.
5. Serif headings: `h1/h2/h3` already get the serif font from `index.css`. For non-heading serif text (the wordmark) use class `[font-family:var(--font-display)]`. Do not edit `tailwind.config.ts`.
6. Never touch `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`, `src/components/dashboard/DashboardHeader.tsx`, `src/components/ui/**`, or any page.
7. No new dependencies. Allowed import changes: remove the now-unused `logo` (Header) and `headerIcon`, `Phone`, `MapPin`, `BookOpen`, `Send`, `Input`, `Badge`, `Button` (Footer) imports. Do not add imports except where this spec names one.
8. Copy rules: no prices, no phone numbers, no street addresses, no company legal names, no social links, no analytics scripts. Email, where needed: `contact@example.com`.
9. After editing run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`; both must pass.

## 1. Shared design tokens

| Use | Classes |
|---|---|
| Page container | `container mx-auto px-4 lg:px-8` |
| Wordmark | `text-2xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]` |
| Pill (nav item) | `rounded-full px-4 h-9 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-foreground transition-colors` |
| Pill group wrapper | `flex items-center gap-1 rounded-full border border-border bg-card/70 p-1` |
| Primary CTA | `<Button className="rounded-full px-5 shadow-soft">` (default variant = coral) |
| Secondary CTA | `<Button variant="ghost" className="rounded-full px-4">` |
| Cards / dropdown panels | `rounded-2xl border border-border bg-card shadow-soft` |
| Small caps label | `text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground` |
| Focus | rely on Button/Input defaults; for raw `<button>`/`<Link>` add `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring` |

## 2. Header.tsx

Root: `<header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">`
Inner row: `<div className="container mx-auto px-4 lg:px-8"><div className="flex h-16 lg:h-18 items-center justify-between gap-4">` (use `h-16` only if `h-18` is not available; prefer `h-16 lg:h-[72px]`).

| Element | Action | Detail |
|---|---|---|
| Logo `<a href="/">` with onClick (sessionStorage `slStayHome` + navigate) | KEEP logic, CHANGE content | Replace `<img src={logo}>` with `<span className="<Wordmark>">Lumora</span>` preceded by a dot: `<span aria-hidden className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-primary" />`. Anchor class: `flex items-center shrink-0`. Remove `import logo …`. |
| Desktop nav wrapper (`hidden lg:flex … flex-1 max-w-4xl`) | CHANGE | `hidden lg:flex items-center gap-3 flex-1 max-w-4xl`, wrap `<MegaMenu />` in the pill group wrapper div. Keep `!minimal &&` guards exactly. |
| `<MegaMenu />` | KEEP | Styled inside MegaMenu.tsx (section 4). |
| Search form + Input | KEEP logic, CHANGE classes | Container `relative flex-1 max-w-sm`. Input: `h-10 rounded-full border-border bg-card pl-10 pr-9 text-sm placeholder:text-muted-foreground focus-visible:ring-primary/40`. Placeholder `"Search courses"`. Clear button: keep; class unchanged except `right-3.5`. |
| Search results dropdown | KEEP logic, CHANGE classes | Panel: `absolute top-full left-0 right-0 mt-2 max-h-96 overflow-y-auto z-50 rounded-2xl border border-border bg-card shadow-soft p-1`. Each result button: `w-full px-3 py-2.5 flex items-center gap-3 rounded-xl hover:bg-muted transition-colors text-left`. Thumb `w-11 h-11 rounded-lg object-cover`; fallback `bg-secondary text-accent` icon. Price line stays (it is real data) with `text-xs font-semibold text-primary`. "View all results" button: `mt-1 w-full rounded-xl px-3 py-2.5 text-center text-sm font-medium text-primary hover:bg-primary/10 border-t border-border`. Copy "Searching…" / "No courses found for "{q}"" KEEP. |
| Desktop right nav `<nav>` | CHANGE classes | `hidden lg:flex items-center gap-2`. |
| Bell icon button (logged-in) | KEEP | `variant="ghost" size="icon" className="rounded-full"`. |
| User dropdown trigger | KEEP, CHANGE classes | `variant="ghost" className="gap-2 rounded-full pl-1 pr-3 h-10"`; Avatar fallback `bg-accent text-accent-foreground text-xs font-semibold`; name span `hidden md:inline-block max-w-[140px] truncate text-sm`. |
| Dropdown content | KEEP items, CHANGE classes | `align="end" className="w-60 rounded-2xl border-border bg-card p-1.5 shadow-soft"`. Items `rounded-lg`. Keep all items/routes: My Profile `/profile`, Dashboard `/dashboard`, My Courses `/my-courses`, My Recordings `/recordings`, AI Teacher (`openAskAI()`), Logout (`handleLogout`, `text-destructive`). |
| Guest "More" dropdown (How it works `/how-it-works`, Contact `/contact`) | CHANGE | Remove the dropdown; render the two links inline as pills: `<Link to="/how-it-works" className="<Pill>">How it works</Link>` and `<Link to="/contact" className="<Pill>">Contact</Link>`. `DropdownMenu` imports stay (still used by user menu). |
| Login link/button | KEEP route, CHANGE style | `<Link to="/auth?tab=login"><Button variant="ghost" className="rounded-full px-4">Log in</Button></Link>` |
| Sign Up link/button | KEEP route, CHANGE style/copy | `<Link to="/auth?tab=signup"><Button className="rounded-full px-5 shadow-soft">Start learning</Button></Link>` |
| Mobile menu toggle | KEEP onClick, CHANGE | `variant="ghost" size="icon" className="lg:hidden rounded-full"`; `aria-label="Open menu"`. Keep `<Menu />`. |
| Cart | n/a | No cart element exists in Header; do NOT add one. |

### Mobile menu (full-screen sheet), same `{isMenuOpen && (...)}` condition
Replace the inline `div.lg:hidden py-4 border-t` with:
```
<div className="lg:hidden fixed inset-0 z-[60] flex flex-col bg-background">
  <div className="flex h-16 items-center justify-between border-b border-border px-4">
    <span className="<Wordmark>">Lumora</span>
    <Button variant="ghost" size="icon" className="rounded-full" aria-label="Close menu" onClick={() => setIsMenuOpen(false)}><X className="w-5 h-5" /></Button>
  </div>
  <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-2"> …existing content… </nav>
</div>
```
Inside `<nav>` keep the same order and logic:
- Search form: Input `h-12 rounded-full bg-card pl-10 text-base`.
- Logged-in card: `flex items-center gap-3 rounded-2xl border border-border bg-card p-4 mb-2`; avatar fallback `bg-accent text-accent-foreground`.
- Every mobile link (Profile, Dashboard, My Courses, How it works, Contact) and the AI Teacher `<button>`: `block rounded-xl px-4 py-3 text-lg [font-family:var(--font-display)] text-foreground hover:bg-secondary transition-colors`. Keep each `onClick={() => setIsMenuOpen(false)}`.
- Logout: `<Button variant="outline" className="mt-4 w-full rounded-full h-12 text-destructive border-destructive/40">Log out</Button>` (keep `onClick={handleLogout}`).
- Guest auth row: `mt-auto pt-6 grid grid-cols-2 gap-3`; Login `variant="outline" className="w-full rounded-full h-12"` text "Log in"; Sign Up `className="w-full rounded-full h-12 shadow-soft"` text "Start learning". Routes unchanged.

## 3. SmartHeader.tsx
| Element | Action |
|---|---|
| Everything (auth switch, lazy `DashboardHeader`, `Suspense fallback={null}`) | KEEP. Leave this file untouched; it has no markup of its own. Logged-in visitors see `DashboardHeader` (out of scope). |

## 4. MegaMenu.tsx

### Desktop (NavigationMenu branch)
| Element | Action | Detail |
|---|---|---|
| `NavigationMenu value/onValueChange` | KEEP | |
| Trigger "All Courses" | CHANGE | `className="h-9 rounded-full bg-transparent px-4 text-sm font-medium hover:bg-secondary data-[state=open]:bg-secondary"`. Copy: "Courses". Remove the extra `<ChevronDown>` inside (the trigger already renders one) ONLY if a double chevron is visible; otherwise keep. |
| Content panel | CHANGE | Outer div: `w-[min(1040px,92vw)] max-h-[600px] overflow-y-auto rounded-2xl bg-card p-8`. Grid: `grid grid-cols-3 gap-8`. |
| Column 1 "Explore by Goal" | KEEP data/links, CHANGE | Heading `<h3>` class = small caps label + `mb-4`; copy "By goal". Each goal link: `block rounded-full px-3 py-1.5 text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary`. Keep `to=` expression and `onClick={(e) => handleGoalClick(goal, e)}`. |
| Columns 2+3 categories | KEEP data/links/slice logic, CHANGE | Column 2 heading copy "By class or exam" (small caps label); column 3 heading keeps `invisible`. Category link: `flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary`. Sub list `ml-7 mt-1.5 space-y-1 border-l border-border pl-3`; sub link `text-xs text-muted-foreground hover:text-primary`. Keep `onClick={closeMenu}` and `getCategoryDisplayName`. |

### Mobile (Sheet branch, `isMobile`)
| Element | Action | Detail |
|---|---|---|
| Trigger Button "Courses" | CHANGE | `variant="ghost" size="sm" className="rounded-full gap-1 px-3 text-sm font-medium"`. Keep icons. |
| `SheetContent side="bottom"` | CHANGE | `h-[90vh] rounded-t-3xl border-border bg-background p-0`. Header `px-6 pt-6 pb-4 border-b border-border`; title `text-2xl` copy "Courses". |
| Goal chips | KEEP onClick, CHANGE | `rounded-full px-4 py-2 text-sm font-medium bg-secondary text-foreground hover:bg-primary/10 hover:text-primary`. Section heading copy "By goal" (small caps label). |
| Category rows | KEEP onClick/Collapsible, CHANGE | Row button `rounded-xl px-3 py-3 text-base hover:bg-secondary` (replace `hover:bg-accent` everywhere in this file with `hover:bg-secondary`, because accent is deep teal). Section heading copy "By class or exam". Sub buttons `rounded-lg hover:bg-secondary`. |

## 5. Footer.tsx

Root: `<footer className="bg-foreground text-background">` (ink-navy). All muted text inside uses `text-background/70`, hover `hover:text-background`; dividers `border-background/15`. Do NOT use `text-muted-foreground` inside the footer.

Main: `<div className="container mx-auto px-4 lg:px-8 py-16"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">` (four columns).

| Element | Action | Detail |
|---|---|---|
| Logo badge (`bg-gradient-primary` + BookOpen icon) | REMOVE | Replace with wordmark `<span className="text-3xl font-semibold tracking-tight [font-family:var(--font-display)]">Lumora</span>` + coral dot as in header. |
| Description "India's first AI-powered … 99% less cost." | CHANGE | `"Calm, focused learning. Clear lessons, steady practice, and progress you can see."` class `mt-4 max-w-xs text-sm leading-relaxed text-background/70`. |
| Phone `+91 73530 21234` | REMOVE | |
| Email `contact@lumora.example` | CHANGE | `<a href="mailto:contact@example.com" className="mt-6 inline-flex items-center gap-2 text-sm text-background/80 hover:text-background"><Mail className="w-4 h-4 text-primary" />contact@example.com</a>` |
| Address (Koramangala…) | REMOVE | |
| Facebook / YouTube / Instagram links | REMOVE | No social links at all. |
| Column "Courses" | KEEP links, CHANGE | Heading copy "Learn". Links: `/programs/cbse` "CBSE", `/programs/puc` "PUC", `/programs/board-exams-sslc` "SSLC", `/programs/pharmacy-courses` "Pharmacy", `/programs` "All courses". |
| Column "Company" | KEEP | Links `/about` "About", `/how-it-works` "How it works", `/success-stories` "Learner stories". |
| Column "Support" | KEEP routes, CHANGE `<a href>` to `<Link to>` | `/support` "Help center", `/contact` "Contact", `/terms` "Terms", `/privacy` "Privacy". REMOVE the duplicate `/support` "FAQs" entry. |
| Column headings | CHANGE | `<h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-background/60 [font-family:var(--font-body)]">`. |
| Column links | CHANGE | `<ul className="space-y-2.5">`, link `text-sm text-background/75 hover:text-background transition-colors`. |
| "Popular Searches" SEO nav | KEEP links/routes, CHANGE | Move under the grid: `<nav aria-label="Popular searches" className="mt-12 border-t border-background/15 pt-8">`. Heading copy "Popular topics", same heading class as columns. Links row `flex flex-wrap gap-2`; each link becomes a pill `rounded-full border border-background/20 px-3 py-1 text-xs text-background/70 hover:border-background/50 hover:text-background`; delete the `·` separator spans. Change label "How Lumora works" → keep; "Student success stories" → "Learner stories". |
| Centered round `headerIcon` image | REMOVE | Also remove its import. |
| Bottom bar | CHANGE | `<div className="border-t border-background/15"><div className="container mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-background/60">`. Left: `© {new Date().getFullYear()} Lumora. All rights reserved.` (replaces the KRUPA… legal line). Right: `<span>Made for curious learners.</span>`. |

Column order: 1 Brand (wordmark, description, email), 2 Learn, 3 Company, 4 Support.

## 6. mobile/MobileLayout.tsx
| Element | Action | Detail |
|---|---|---|
| Props, `useState`, `useNotices`, `NoticeModal`, `BottomNav`, `HamburgerMenu`, `NoticeIconButton` | KEEP | Do not edit those child files. |
| Root | CHANGE | `min-h-screen bg-background pb-24`. |
| Sticky header | CHANGE | `sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur`; inner `flex h-14 items-center justify-between px-4`. |
| Title `<h1>` | CHANGE | `text-xl font-semibold tracking-tight truncate max-w-[60%]` (serif comes from base h1 rule). Keep `{title}`. |
| Spacer `w-10` | KEEP | |
| Content wrapper | CHANGE | `px-4 py-5 space-y-4`. |

## 7. Done checklist
- [ ] No `facebook`, `instagram`, `youtube`, `gtag`, `analytics`, phone numbers, Koramangala, KRUPA, `purple`, `green`, `text-white`, `bg-gradient-primary` in the five files (grep).
- [ ] All routes listed in rule 3 still present where they were.
- [ ] `npx tsc --noEmit -p tsconfig.app.json` and `npm run build` pass.
- [ ] Header renders with `minimal` (no MegaMenu/search) and without.
