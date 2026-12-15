# rest: MobileHomeContent (src/components/mobile/MobileHomeContent.tsx)

## Used by
- src/pages/Index.tsx (mobile home only). Desktop home is not affected. Also renders MobileCourseSections and LazyHeroLecturePlayer (see their rest- specs).

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 122 app header | `bg-gradient-to-br from-primary via-primary to-primary px-4 pt-10 pb-6` | `bg-primary rounded-b-3xl px-4 pt-10 pb-6` |
| 124 menu wrapper | `text-white [&_button]:text-white [&_button]:hover:bg-white/10 mt-1` | `text-primary-foreground [&_button]:text-primary-foreground [&_button]:hover:bg-primary-foreground/10 mt-1` |
| 131 greeting h1 | `text-white text-lg font-bold` | `text-primary-foreground text-lg font-semibold` |
| 133 wave emoji span | `text-xl` | `hidden` (decorative emoji next to a heading) |
| 137 subline | `text-white/80 text-sm` | `text-primary-foreground/80 text-sm` |
| 141 avatar ring | `border-2 border-white/30 shadow-md` | `border-2 border-primary-foreground/30 shadow-soft` |
| 142 avatar circle | `bg-primary ... text-primary-foreground` | `bg-accent ... text-accent-foreground` (so it shows on the coral header) |
| 151 slider box | `relative overflow-hidden h-[280px]` | `relative overflow-hidden h-[280px] mx-4 mt-4 rounded-2xl shadow-soft` |
| 172 image overlay | `bg-gradient-to-t from-black/85 via-black/55 to-transparent` | `bg-gradient-to-t from-foreground/85 via-foreground/55 to-transparent` |
| 174 text block | `text-white` | `text-background` |
| 176 subtitle | `text-white/80` | `text-background/80` |
| 181 CheckCircle2 | `text-green-400` | `text-primary` |
| 182 point text | `text-white/90` | `text-background/90` |
| 190 main CTA | `bg-white text-primary hover:bg-white/90 text-xs h-8 px-3 font-semibold` | `rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8 px-3 font-semibold` |
| 199 Free Preview | `bg-white/10 text-white border border-white/40 hover:bg-white/20 hover:text-white text-xs h-8 px-2.5` | `rounded-full bg-background/10 text-background border border-background/40 hover:bg-background/20 hover:text-background text-xs h-8 px-2.5` |
| 206 AI Teacher button | `bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-bold hover:brightness-105 text-xs h-8 px-2.5 shadow border border-amber-200/60` | `rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 text-xs h-8 px-2.5 shadow-soft` |
| 209 Sparkles | `text-slate-950` | `text-accent-foreground` |
| 224 slide dots | `"bg-white w-4" : "bg-white/40 w-2"` | `"bg-primary w-4" : "bg-background/60 w-2"` |

`foreground`/`background` pairs keep text readable over the photo in light and dark mode.

## Copy (heroSlideData and buttons)
| Old | New |
|---|---|
| subtitle `Score 90+ in Your 10th Board Exams` | `Prepare for your 10th board exams` |
| point `AI doubt clearing 24/7` | `Ask doubts to your AI teacher` |
| point `Unlimited practice tests` | `Practice tests for every chapter` |
| cta `Start Learning - ₹2,950 incl. GST` | `Start learning` (hard-coded price removed; the course page shows the real price) |
| cta `Join Now - ₹2,950 incl. GST` | `Join now` |
| cta `Get Started Today` | `Get started` |
| button text `"Open your AI Teacher"` (literal quote marks render on screen) | `Open your AI Teacher` |

Keep titles, `Kannada & English medium`, `Free Preview`, `Let's start learning!`, `Hi {name}`, ErrorFallback copy.

## Rule (for Haiku)
Change ONLY className strings (including template-literal class strings) and the string values listed above. Keep logic, slide data keys and order, image imports, navigate targets, lazy imports, Suspense, hooks, props, exports and JSX structure exactly the same. Do not add or remove elements. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
