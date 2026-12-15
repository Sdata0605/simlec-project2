# ContactUs (src/pages/ContactUs.tsx) — route /contact

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

**The form, its four fields (`name`, `email`, `subject`, `message`), `formData`, `isSubmitting`, `handleSubmit`, `handleChange`, `required` flags, `type="email"`, `rows={5}` and the toast call stay exactly as they are.** Only layout and visible copy change.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | State + handlers | KEEP | Untouched. Toast text may change (copy only). |
| 2 | `SEOHead` description | CHANGE | Drop old company name. |
| 3 | Structured data `ContactPoint` | CHANGE | Delete the `telephone` key and the whole `hoursAvailable` object (old phone, unconfirmed hours). Keep `email`, `contactType`, `availableLanguage`, `areaServed`. |
| 4 | `Header`, `Footer`, `BottomNav`, `pb-20 md:pb-0` | KEEP | |
| 5 | Hero (chip "Get in Touch", h1, paragraph) | CHANGE | `InfoHero`. |
| 6 | Email card | KEEP | Moves into the side column. |
| 7 | Phone card (+91 73530 21234, Mon-Sat hours) | REMOVE | Old phone. |
| 8 | Address card (Koramangala) | REMOVE | Old address. |
| 9 | Form card | CHANGE | Restyle + copy (labels, placeholders, description). |
| 10 | Company card: "India's first AI-powered learning platform" | CHANGE | Claim removed; new short line. |
| 11 | "Registered Company KRUPA KNOWLEDGE STORE…" box | REMOVE | Old company. |
| 12 | Business hours line | REMOVE | Unconfirmed hours. |
| 13 | Quick Links card (4 links) | KEEP | Restyle; hrefs unchanged. |
| 14 | "Connect With Us" social icons (all `href="#"`) | REMOVE | Old/dead social links. |

## b. Layout

Root `min-h-screen bg-background text-foreground flex flex-col pb-20 md:pb-0`.
1. `Header`.
2. `InfoHero` align left, eyebrow "Contact".
3. `main flex-1` → `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14`; grid `grid gap-5 md:gap-8 lg:grid-cols-[1.4fr_1fr]`.
4. Left: form `Card` → CARD; `CardHeader className="p-5 md:p-6 pb-0 md:pb-0"`; CardTitle H2; CardDescription BODY. `CardContent className="p-5 md:p-6"`. Inputs/Textarea add `rounded-xl bg-background`. Submit button: BTN-PRIMARY `w-full`.
5. Right column `space-y-5`:
   - Email card: CARD `p-5 md:p-6 flex items-start gap-4`; ICON-TILE (Mail); H3; BODY; the existing `mailto:` anchor `text-primary font-medium hover:underline break-all`.
   - About card: CARD-QUIET `p-5 md:p-6`; brand row: `h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center` with BookOpen (replaces `bg-gradient-to-br … text-white`), name `text-lg font-semibold`; BODY line under it.
   - Quick links: CARD `p-5 md:p-6`; H3 `mb-3`; `grid grid-cols-2 gap-2`; each link `flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors`.
6. `Footer`, `BottomNav`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO description | Contact Lumora - Get in touch with KRUPA… | Contact Lumora for help, questions about courses, or feedback. |
| Eyebrow (was chip) | Get in Touch | Contact |
| H1 | Contact Us | We'd love to hear from you |
| Subtitle | Have questions or need assistance?… | Questions, feedback or something not working? Send us a message and we'll reply by email. |
| Form title | Send us a Message | Send a message |
| Form description | …within 24 hours. | Fill in the form and we'll get back to you as soon as we can. |
| Label name / placeholder | Your Name / John Doe | Your name / Full name |
| Label email / placeholder | Email Address / john@example.com | Email / you@example.com |
| Label subject / placeholder | Subject / How can we help you? | Subject / What is this about? |
| Label message / placeholder | Message / Tell us more about your inquiry... | Message / Tell us a little more… |
| Button | Send Message / Sending... | Send message / Sending… |
| Toast | Message sent successfully! We'll get back to you soon. | Thanks, your message is on its way. We'll reply by email. |
| Email card title / desc | Email Us / Send us an email anytime | Email us / Prefer email? Write to us directly. |
| About card name | Lumora | Lumora |
| About card line | India's first AI-powered learning platform | Learning that explains, practises and keeps up with you. |
| Quick links title | Quick Links | Helpful links |
| Links | Help Center / FAQs / Terms & Conditions / Privacy Policy | Help centre / FAQs / Terms & conditions / Privacy policy |

## d. Files Haiku may edit
- `src/pages/ContactUs.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and visible copy, remove the REMOVE elements, and the two SEO structured-data deletions in row 3.
- Keep `useState`/`useMemo` imports, form logic, field `id`/`name`/`value`/`onChange`/`required`, all imports (unused icons stay), hrefs `/support`, `/terms`, `/privacy`, and `export default ContactUs`.
- Only import you may add: `InfoHero`.
- No `text-white`, no `bg-gradient-to-*`; theme names only.
