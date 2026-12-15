# rest: MobileCourseSections (src/components/mobile/MobileCourseSections.tsx)

## Used by
- src/components/mobile/MobileHomeContent.tsx (mobile home, src/pages/Index.tsx). Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 57 course Card | `w-40 flex-shrink-0 overflow-hidden cursor-pointer hover:shadow-md transition-shadow active:scale-[0.98] border-0 shadow-sm` | `w-40 flex-shrink-0 overflow-hidden cursor-pointer rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover active:scale-[0.98]` |
| 63 Coming Soon | `bg-amber-500 text-white px-1.5 py-0.5 rounded` | `bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full` |
| 67 rating pill | `bg-black/60 text-white px-1.5 py-0.5 rounded` | `bg-card/90 text-foreground px-1.5 py-0.5 rounded-full` |
| 68 Star | `fill-yellow-400 text-yellow-400` | `fill-primary text-primary` |
| section headings (if `text-lg font-bold`) | | H2 mobile size: `text-lg font-semibold text-foreground` |

## Copy
| Old | New |
|---|---|
| fallback `"4.5"` in `course.rating?.toFixed(1) \|\| "4.5"` | `"New"` (the 4.5 is an invented rating; a real rating from the backend still shows) |

`Coming Soon` stays.

## Rule (for Haiku)
Change ONLY className strings and the one fallback string above. Keep logic, props, types, hooks, navigation, LazyCourseThumbnail usage, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
