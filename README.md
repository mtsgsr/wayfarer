# Wayfarer

Wayfarer displays travel places on an interactive Leaflet world map with destination pages and photo galleries backed by Hygraph. Open the [live Wayfarer map](https://wayfarer.mtsgsr.com) to view the deployed site.

## Stack

Wayfarer uses these packages and tools:

- Next.js 15.5.29 with the Pages Router, React 18.2.0, and TypeScript 4.9.5
- Leaflet 1.9.4 and React-Leaflet 4.2.1
- Styled Components 5.3.11 and Google Fonts (`Inter` and `Plus Jakarta Sans`) via `next/font/google`
- Hygraph GraphQL API, `graphql-request` 5.2.0, and GraphQL Code Generator 8.0.0
- `next-seo` 5.15.0 for page metadata
- Jest 29.7.0, React Testing Library 14, ESLint 8, Prettier 2, and Husky with `lint-staged`

## Architecture and data flow

Wayfarer splits map rendering, destination data, and CMS pages across three Next.js routes:

- The home page in `src/pages/index.tsx` fetches map places with `GET_PLACES` via `getStaticProps` (`revalidate: 60`) and loads the Leaflet map dynamically with `ssr: false`.
- Destination pages in `src/pages/place/[slug].tsx` pre-render up to 50 places via `GET_PLACES_SLUGS` and `GET_PLACE_BY_SLUG` with `fallback: true` and `revalidate: 60`.
- Content pages in `src/pages/[slug].tsx` pre-render up to 50 CMS pages via `GET_PAGES` and `GET_PAGE_BY_SLUG` with `fallback: true` and `revalidate: 60`.
- When the page slug is `about`, `src/templates/Pages/index.tsx` appends the architecture and stack sections below the CMS body.
- GraphQL queries live in `src/graphql/queries.ts` and generate TypeScript types under `src/graphql/generated`.
- `ServerStyleSheet` in `src/pages/_document.tsx` collects Styled Components CSS during server rendering.

## Design and UI behavior

Wayfarer pairs a dark map canvas with modular detail templates:

- CSS custom properties in `src/styles/global.ts` define the dark palette (`#030518` background, `#0b1026` surface, and `#219ebc` accent) and apply `Inter` to body text and `Plus Jakarta Sans` to headings.
- The Leaflet container applies CSS brightness, contrast, and saturation filters to OpenStreetMap tiles, renders custom `L.divIcon` markers with a pulse animation, and opens preview popups on hover or tap.
- Clicking a marker on fine-pointer devices navigates to `/place/[slug]`; touch users open the destination from the popup link.
- Place pages format latitude and longitude coordinates, render HTML descriptions from Hygraph, and display photos with the `Gallery` component in `src/components/Gallery/index.tsx`.
- The gallery modal supports clicks and `Escape`, `ArrowLeft`, and `ArrowRight` keyboard controls.
- Subpages include the `PageTopBar` component in `src/components/PageTopBar/index.tsx`, which returns to the map on click or when the user presses `Escape` while the photo viewer is closed.

## Prerequisites

Install these tools and services before you run Wayfarer locally:

- Node.js 22.22.1 or newer
- pnpm 12.21.0
- A Hygraph project with `Page` and `Place` models

## Run locally

Follow these steps to configure environment variables and start the development server.

1. Create a `.env.local` file in the project root with your Hygraph endpoint and optional read token.

```env
GRAPHQL_HOST=https://<region>.hygraph.com/v2/<project-id>/master
GRAPHQL_TOKEN=<your-hygraph-permanent-auth-token>
```

2. Install the project dependencies.

```bash
pnpm install
```

3. Start the Next.js development server.

```bash
pnpm dev
```

4. Open `http://localhost:3000` in your browser.

If `GRAPHQL_HOST` is unset, [the GraphQL client](src/graphql/client.ts) throws an error when a page requests data from Hygraph.

## Project scripts

Run any of these commands from the project root.

| Command           | Action                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| `pnpm dev`        | Starts the Next.js development server.                                                                 |
| `pnpm build`      | Runs ESLint, TypeScript checks, and the production build.                                              |
| `pnpm start`      | Starts the Next.js production server from the last build.                                              |
| `pnpm lint`       | Runs ESLint and checks Prettier formatting.                                                            |
| `pnpm format`     | Formats files under `src` with Prettier.                                                               |
| `pnpm test`       | Runs the Jest and React Testing Library test suite.                                                    |
| `pnpm test:watch` | Runs Jest in watch mode.                                                                               |
| `pnpm codegen`    | Generates TypeScript types in `src/graphql/generated` from `codegen.yml` and `src/graphql/queries.ts`. |
