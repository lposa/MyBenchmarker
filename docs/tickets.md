# MyBenchmarker frontend tickets

Work from top to bottom: each ticket only depends on the ones above it. Tick a ticket here when it's done.

- **Design:** [MyBenchmarker web design](https://claude.ai/artifact/UgZoKr5qpWFAQt9eKNzb3S), **Bold** version
- **API and goals:** [MyBenchmarker doc](https://claude.ai/artifact/CeXjFwSBupLzAKhgYkotjk)

| Done | Ticket                                                                        | Lives in                      | Size |
| ---- | ----------------------------------------------------------------------------- | ----------------------------- | ---- |
| [ ]  | [MB-1 Navbar](#mb-1-navbar)                                                   | `components/layout/Navbar`    | M    |
| [ ]  | [MB-2 Footer](#mb-2-footer)                                                   | `components/layout/Footer`    | S    |
| [ ]  | [MB-3 Types and sample data](#mb-3-types-and-sample-data)                     | `lib`                         | S    |
| [ ]  | [MB-4 VerdictBadge](#mb-4-verdictbadge)                                       | `components/VerdictBadge`     | S    |
| [ ]  | [MB-5 ButtonLink](#mb-5-buttonlink)                                           | `elements/ButtonLink`         | S    |
| [ ]  | [MB-6 SegmentedControl](#mb-6-segmentedcontrol)                               | `elements/SegmentedControl`   | S    |
| [ ]  | [MB-7 TitleCard](#mb-7-titlecard)                                             | `components/home/TitleCard`   | M    |
| [ ]  | [MB-8 TitleList](#mb-8-titlelist)                                             | `components/home/TitleList`   | M    |
| [ ]  | [MB-9 Hero](#mb-9-hero)                                                       | `components/layout/Hero`      | L    |
| [ ]  | [MB-10 HomeHero](#mb-10-homehero)                                             | `components/HomeHero`         | M    |
| [ ]  | [MB-11 MediaHero and media page](#mb-11-mediahero-and-media-page)             | `components/media/MediaHero`  | M    |
| [ ]  | [MB-12 ReviewList](#mb-12-reviewlist)                                         | `components/media/ReviewList` | S    |
| [ ]  | [MB-13 Connect the region and the API](#mb-13-connect-the-region-and-the-api) | `lib`, `app`                  | L    |

**Every ticket is done when** it matches the design at 1280px and 390px, works with only a keyboard and shows a visible focus outline, and `npm run lint`, `npm run format:check` and `npm run typecheck` pass.

---

## MB-1 Navbar

The bar at the top of every page: the site name on the left, a region picker on the right.

**Files**

- `src/components/layout/Navbar/Navbar.tsx` and `Navbar.module.scss`
- `src/app/layout.tsx`: fonts, page metadata, render the Navbar
- `src/styles/_variables.scss`: colors and page gutter
- `src/app/globals.scss`: body font and base styles

**Steps**

1. In `layout.tsx`, replace Geist with `Instrument_Sans` (400, 500, 600) and `Sofia_Sans_Extra_Condensed` (900) from `next/font/google`, each with a CSS variable.
2. In `src/styles/_variables.scss`, add the variables below. In `globals.scss`, set the body font to Instrument Sans, 17px, line height 1.45. Remove the dark mode blocks, since the design has one theme.
3. Build `Navbar` as a `<header>` with a `<Link href="/">` and a `<label>` wrapping a native `<select>`.
4. Render it in `layout.tsx` above `{children}`, and change the page title from "Create Next App".

| Variable       | Value            | Used for                        |
| -------------- | ---------------- | ------------------------------- |
| `$black`       | `#14181B`        | Dark backgrounds, text on light |
| `$white`       | `#FFFFFF`        | Light backgrounds, text on dark |
| `$gray-light`  | `#E9ECEE`        | Alternate card rows             |
| `$gray`        | `#C3C9CD`        | Lines between cards             |
| `$page-gutter` | `max(16px, 4vw)` | Left and right page padding     |

**Design details**

- **Bar:** black background, white text, padding `20px $page-gutter`. Flex, centered vertically, space between, wrapping, gap `8px 24px`.
- **Site name:** Sofia Sans Extra Condensed, weight 900, 34px, line height 1, no underline.
- **Region label:** 15px, 10px gap before the select.
- **Select:** 44px high, `0 12px` padding, 2px white border, square corners, black background, white text, weight 600.

**Done when**

- [ ] The Navbar shows on every page, and the site name links to `/`.
- [ ] The region picker offers United States (`US`), United Kingdom (`GB`) and Germany (`DE`), with those codes as the option values.
- [ ] Clicking the word "Region" focuses the select.
- [ ] Nothing overflows at 390px. The picker may wrap onto a second row.

**Not in this ticket:** changing the region doesn't do anything yet (MB-13), and the hero image doesn't reach behind the bar yet (MB-9).

**Tip:** it needs no `"use client"`. An uncontrolled `<select defaultValue="US">` works in a Server Component.

---

## MB-2 Footer

Credits for the data sources. TMDB requires the JustWatch credit, so it has to be on every page.

- **Text:** "Streaming data from JustWatch. Images and details from TMDB." with links to `https://www.justwatch.com` and `https://www.themoviedb.org`.
- **Style:** black background, white text, 15px, padding `24px $page-gutter`. Links are white and weight 600.

**Done when**

- [ ] It shows on every page, at the bottom of the window even when the page is short.
- [ ] The links are recognizable as links without relying on color. `globals.scss` currently removes underlines from every link.

---

## MB-3 Types and sample data

Lets you build every screen before the backend exists.

- `src/lib/types.ts`: `Region`, `MediaType` (`"movie" | "tv"`), `Review`, `TitleSummary` (from `/movies` and `/television`) and `TitleDetails` (from `/media/...`). Copy the field names from the API doc.
- `src/lib/sample-data.ts`: the six titles from the design, plus full details for Creed III.

**Done when**

- [ ] `streamingService` and `streamingUrl` can be `null`.
- [ ] The samples include a title with no reviews and one with no streaming service.

---

## MB-4 VerdictBadge

The "Recommends" or "Doesn't recommend" label. It stands in for a score, so it's the most important small piece in the product.

- **Props:** `recommendation: boolean`, `onDark?: boolean`
- **Style:** 14px, weight 600, `4px 10px` padding, 2px border, 7px gap, no wrapping, with a check or cross icon.
- **Recommends:** filled (black with white text, or white with black text on dark).
- **Doesn't recommend:** outline only.

**Done when**

- [ ] All four combinations match the design.
- [ ] The icon is hidden from screen readers, since the text already says it.

---

## MB-5 ButtonLink

The "Where to watch" link that looks like a button.

- **Props:** `href`, `children`, `variant: "solid" | "outline"`, plus normal link attributes such as `aria-label`
- **Style:** at least 48px high, weight 600, square corners, 10px gap, arrow icon on the right. Outline has a 2px border in the current text color. Solid is white with black text.

**Done when**

- [ ] Both variants match the design.
- [ ] It renders an `<a>`, not a `<button>`, because it goes to another site.

---

## MB-6 SegmentedControl

A row of buttons where one is selected. Used for the All / Movies / TV shows filter and for choosing a reviewer in the hero.

- **Props:** `label`, `options`, `value`, `onChange`, `onDark?`
- **Style:** 2px border around the group. Buttons are 48px high with `0 20px` padding, weight 600. The selected one has inverted colors.

**Done when**

- [ ] The group has `role="group"` and an `aria-label`, and each button sets `aria-pressed`.
- [ ] The parent holds the selected value; this element has no state of its own.

---

## MB-7 TitleCard

One movie or TV show on the home page. Uses MB-4 and MB-5.

- **Props:** `title: TitleSummary`, `wide?: boolean`
- **Content:** poster, "Where to watch", title (display font, 50px), "Movie, 2022", then up to three reviews with text, badge and reviewer name.
- **Poster:** 2:3, or 2:1 when `wide`. Allow `image.tmdb.org` under `images.remotePatterns` in `next.config.ts`.

**Done when**

- [ ] The poster and title link to `/media/{mediaType}/{id}`.
- [ ] With no reviews it says "Nobody in your Benchmark has reviewed this yet."
- [ ] "Where to watch" is hidden when `streamingUrl` is `null`.
- [ ] Each "Where to watch" link names its title for screen readers.

---

## MB-8 TitleList

The heading, filter and grid of cards on the home page. Uses MB-6 and MB-7.

- **Heading:** "What your Benchmark thinks", display font, `clamp(52px, 6vw, 80px)`, with the intro text from the design.
- **Grid:** two columns on desktop, one on phones, with 1px `$gray` gaps. Rows alternate between white and `$gray-light`.
- **Last card:** spans both columns when the number of cards is odd.

**Done when**

- [ ] The filter works, and row shading and the wide last card stay correct after filtering.
- [ ] `src/app/page.tsx` renders it with the sample data, and the starter page and its styles are gone.

**Tip:** this one needs `"use client"` for the filter state.

---

## MB-9 Hero

The shared layout for the large dark section on both pages: text on the left, artwork fading in from the right.

- **Props:** `imageUrl`, `imageAlt`, `children` (the text side)
- **Layout:** at least 640px high on the home page and 620px on the media page. On phones the image goes above the text.
- **Image:** fades into the black background and settles from 108% to 100% scale over 1.2s.

**Done when**

- [ ] The image reaches up behind the Navbar, and the Navbar stays readable and clickable.
- [ ] The animation is off when `prefers-reduced-motion` is set.
- [ ] The hero image isn't lazy-loaded. Use `loading="eager"`, because `priority` is deprecated in this Next.js version.

**Tip:** build it with a plain two-column layout first, then add the fade, then the overlap with the Navbar.

---

## MB-10 HomeHero

A featured title at the top of the home page, with one reviewer's verdict. Uses MB-4, MB-5 and MB-9.

This differs from the design on purpose: no review quote and no reviewer picker. The full reviews are on the title's page.

- **Props:** `title: TitleDetails`
- **Content:** the title as very large text (`clamp(56px, 7.8vw, 112px)`), the first reviewer's badge and name, "See reviews" and "Where to watch".
- **Reviewer:** the first one in `reviews`, so the backend should send the most important reviewer first.
- **ButtonLink:** links to pages on this site use Next's `Link` and have no arrow.

**Done when**

- [ ] The title and "See reviews" link to `/media/{mediaType}/{id}`.
- [ ] With no reviews it shows the same message as MB-7, and "See reviews" is hidden.
- [ ] "Where to watch" is hidden when `streamingUrl` is `null`.
- [ ] Both buttons name the title for screen readers.

---

## MB-11 MediaHero and media page

The top of a title's page. Uses MB-5 and MB-9.

- **Route:** `src/app/media/[mediaType]/[id]/page.tsx`. `params` is a promise in this Next.js version, so `await` it.
- **Content:** "All titles" back link, title as the `<h1>` (`clamp(104px, 15vw, 216px)`), "Movie, 2023", description, "Where to watch" and "On {service} in your region".

**Done when**

- [ ] With no streaming service it says "Not on a streaming service in your region right now. Try another region above."
- [ ] An unknown type or id shows the not-found page.
- [ ] Long titles such as "Puss in Boots: The Last Wish" fit at 390px. The design only shows "Creed III", so the size will probably need to shrink.

---

## MB-12 ReviewList

"From your top 3 reviewers" on the media page. Uses MB-4.

- **Layout:** three columns on desktop, one on phones, with 1px lines between them.
- **Each review:** badge, first sentence in the display font at 48px, the rest at 18px, then the reviewer's name.

**Done when**

- [ ] A one-sentence review looks right, with no empty paragraph.
- [ ] A title with no reviews shows the same message as MB-7.

---

## MB-13 Connect the region and the API

Swaps the sample data for the FastAPI backend and makes the region picker work.

- `src/lib/api.ts`: `getMovies(region)`, `getTvShows(region)` and `getMedia(mediaType, id, region)`.
- Store the region in a cookie, so it survives moving between pages and the server can read it.
- "All" on the home page combines `/movies` and `/television`.

**Done when**

- [ ] Changing the region updates the streaming information on both pages, and the choice is still there after a reload.
- [ ] Loading, 404 and server errors (500, 502, 504) each show something sensible.
- [ ] `npm run build` passes. This project has `cacheComponents` on, so anything that reads the cookie must sit inside `<Suspense>`.

Split this one up when you get to it.

---

## Decide before MB-13

1. **Hero image:** the home hero needs a large image, but `/movies` and `/television` only return the w500 poster. Adding `backdropUrl` to both would fix it.
2. **Featured title:** nothing in the API says which title goes in the home hero. The simplest rule is the first title that has reviews.
3. **Media endpoint:** the doc has `POST /media/{mediaType}/{id}`. It only reads data, so it should be `GET`.
4. **Login:** the API returns 401 for logged-out users, but the design has no login screen.
5. **Region list:** the design has three regions, while the doc loads the full list from TMDB, which the frontend would need an endpoint for.
