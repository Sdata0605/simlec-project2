# CoursePreviewRoute (src/pages/CoursePreviewRoute.tsx) — route /course/:slug/preview (imported in App.tsx as `CoursePreview`)

Tokens: see `_lumora-tokens.md` in this folder.
This page is a thin wrapper: it loads course meta, redirects enrolled users to `/learning/:id`, and otherwise renders `<Learning previewMode ... />`. The preview UI itself belongs to `Learning.tsx` (already covered by `Learning.md`); do not plan or edit it here.
Page-only components: none.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `usePreviewCourseBySlug`, `useEnrollmentCheck`, redirect effect | KEEP | |
| 2 | Loading state (two Skeletons in `p-6`) | CHANGE | Make it look like the start of the player: PAGE wrapper, WRAP `py-8 space-y-4`, title skeleton `h-8 w-1/3 rounded-full`, frame skeleton `aspect-video w-full rounded-2xl`. |
| 3 | Not-found card ("Course not found" + "Browse Programs") | CHANGE | PAGE wrapper `flex items-center justify-center p-6`; EMPTY pattern (no icon: no icon import exists — use a CARD `max-w-md p-10 text-center` with H3 + BODY + BTN-PRIMARY). |
| 4 | `return null` while redirecting enrolled users | KEEP | |
| 5 | `SEOHead` + structured data + `previewSeo` | KEEP | |
| 6 | `<Learning previewMode ... />` | KEEP | Props unchanged. |

## b. Layout

- Loading: `<div className="min-h-screen bg-background">` containing WRAP `py-8 space-y-4` with the two skeletons.
- Not found: `<div className="min-h-screen bg-background flex items-center justify-center p-6">` > Card (CARD `max-w-md w-full`) > CardContent `p-8 text-center space-y-3`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found title | Course not found | We couldn't find this course |
| Not found body (new `<p>`, BODY) | — | The preview link may be old, or the course is no longer listed. |
| Not found button | Browse Programs | Browse courses |
| SEO fallbacks (title/description/keywords) | (not visible) | keep |

## d. Files Haiku may edit
- `src/pages/CoursePreviewRoute.tsx`
- New files only under `src/components/redesign/catalog/` (optional; not to be wired in).
- Do NOT edit: `src/pages/Learning.tsx` (separate spec), `src/components/ui/**`, `src/components/SEO/**`, `src/components/course/PurchaseRequiredDialog.tsx`, `src/components/course/QuotaExhaustedDialog.tsx`.

## e. Rules for Haiku
- Change only className strings and visible copy (adding one `<p>` text line in the not-found card is allowed).
- Keep both query hooks, the `useEffect` redirect to `/learning/${course.id}`, `navigate("/programs")`, all SEO values, props to `Learning`, and `export default function CoursePreviewRoute`.
- Keep imports unchanged; add none.
- Theme colour names only.
