# Homepage (src/pages/Index.tsx) — route /

Tokens: see `_lumora-tokens.md`. This file also defines the HOME tokens used by every `home-*.md` spec. Header and footer are done (`shell-spec.md`); do not touch them.

## Home tokens (used by all home-*.md specs)

| Name | Classes |
|---|---|
| SECTION | `py-14 md:py-20` plus the band colour given in the order table below |
| HOME-H2 | `text-2xl md:text-3xl font-semibold tracking-tight text-foreground` (it is an h2, so it gets the serif font) |
| SECTION-HEAD | wrapper `mb-8 md:mb-10 max-w-2xl space-y-2` (left aligned). Inside: EYEBROW `<p>`, HOME-H2, BODY `<p>` with `text-base` |
| SECTION-HEAD-CENTER | SECTION-HEAD + `mx-auto text-center` |
| COURSE-CARD | CARD-HOVER + `group overflow-hidden cursor-pointer` (no border-2, no `hover:border-primary/20`) |
| COURSE-THUMB | wrapper `relative aspect-[16/9] overflow-hidden bg-muted`; CourseThumbnail `w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]` |
| THUMB-CHIP | `absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-soft border-0` (use on `<Badge>`; it overrides the default variant) |
| THUMB-CHIP-SOON | THUMB-CHIP but `bg-secondary text-secondary-foreground` |
| PRICE | `text-xl font-semibold text-foreground [font-family:var(--font-display)]` |
| ROUND-NAV | `<Button variant="outline" size="icon">` + `rounded-full border-border bg-card shadow-soft hover:bg-secondary` |

### COURSE-CARD body (shared by MostPopularSection, TopCourses, BestsellersSection)
- CardContent `p-5 space-y-3`.
- Title h3: `text-lg font-semibold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors`.
- Instructor line: `text-sm text-muted-foreground`, copy `by {course.instructor}`.
- Meta row `flex items-center gap-4 text-sm text-muted-foreground`: only the students item, rendered only when `course.students > 0` (render-only conditional on an existing variable; allowed). Users icon `w-4 h-4`, text `{course.students.toLocaleString()} enrolled`.
- REMOVE everywhere: the star/rating display (the mapping falls back to 4.9 or 5.0 when the database has no rating), the "X Hours" duration chip (it is `duration_months * 50`, an invented number), the struck-through original price and the "% OFF" badge (the mapping falls back to ₹25,000 when there is no original price).
- Price row `flex items-center justify-between pt-3 border-t border-border`: left `<span className="PRICE">₹{course.price.toLocaleString()}</span>`; right a small text link-look `text-sm font-medium text-primary` "View course" (plain `<span>`, the card click already navigates).
- Footer (where the file has one): `<CardFooter className="px-5 pb-5 pt-0">`, button BTN-PRIMARY `w-full`, copy "Enrol now", keep `ArrowRight` and the `e.stopPropagation()` + `navigate(\`/enroll/${course.slug}\`)` handler exactly.

## Section order and bands (do not reorder; Index.tsx order stays)

| # | Component | Band classes on its root `<section>` |
|---|---|---|
| 1 | Hero | `bg-gradient-hero border-b border-border` |
| 2 | AITeacherPromo → AITeacherShowcase | `bg-background` |
| 3 | ExploreProgramsSection | `bg-muted/50 border-y border-border` |
| 4 | MostPopularSection | `bg-background` |
| 5 | BestsellersSection | `bg-secondary/40 border-y border-border` |
| 6 | TopCourses | `bg-background` |
| 7 | AISearchContentSection | `bg-muted/50 border-y border-border` |
| 8 | ExpertAITeachers | `bg-background` |
| 9 | PromotionalSection | `bg-background` (accent panel inside) |
| 10 | TrustCredibilitySection | `bg-muted/50 border-y border-border` |
| 11 | TestimonialsSection | `bg-background` |
| 12 | HomepageFAQSection | `bg-muted/50 border-t border-border` |

Inner container in every section: WRAP (`container mx-auto max-w-6xl px-4 md:px-6`).

## a. Elements in Index.tsx

| Element | Mark | Notes |
|---|---|---|
| Dashboard redirect `useEffect`, `useMemo` structured data, `useHomepageData`, `useIsMobile` | KEEP | Do not touch. |
| SEO constants `SEO_TITLE`, `SEO_DESCRIPTION`, `SEO_KEYWORDS`, `canonicalUrl` | KEEP | No invented numbers in them. |
| Mobile branch (`MobileHomeContent`, `BottomNav`, `SSLCPromoDialog`) | KEEP | Mobile home is a different component, out of scope. |
| Root `div.min-h-screen bg-background` | CHANGE | PAGE: `min-h-screen bg-background text-foreground`. |
| `<main>` | CHANGE | add `className="overflow-x-clip"`. |
| Loading block | CHANGE | `flex items-center justify-center gap-3 py-20 text-muted-foreground`; spinner `h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent` (remove `mr-3`, gap handles it). Copy: "Loading courses…". |
| Error block | CHANGE | Wrapper `container mx-auto max-w-6xl px-4 md:px-6 py-12`; inner EMPTY-style card `rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md mx-auto`; message `<p className="text-sm text-destructive mb-4">` (keep the expression). Button classes: `inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90`. Copy "Try again". Keep `onClick={() => refetch()}`. |
| All `Suspense` fallbacks | KEEP | Heights unchanged. |
| Every section component and its props | KEEP | Restyled in its own spec. |

## b. Layout
Full-width bands stacked in the order above; each band holds a WRAP container. No gaps between bands (bands provide the rhythm via SECTION padding and alternating colour).

## c. Copy
Only "Loading courses…" and "Try again" change (sentence case). Fallback error text "Something went wrong. Please try again." KEEP.

## d. Files Haiku may edit
`src/pages/Index.tsx` only. No new files needed.

## e. Rule
Change only `className` strings and visible copy. Keep hooks, state, props, data, routes, exports and imports exactly the same. No hex, no raw colour classes (see `_lumora-tokens.md`). After editing run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
