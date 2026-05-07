# H-1B Wage Atlas

Slim, dark-mode interactive U.S. county map of H-1B prevailing wage levels (L1–L4) for seven analyst and management roles.

Inspired by [wagelevelh1b.com](https://www.wagelevelh1b.com/) — source code at [idealidler/h1b-wage-map](https://github.com/idealidler/h1b-wage-map). This is a slimmer, token-free re-implementation: MapLibre + free CARTO basemap, no Mapbox token, no AI matcher, no employer search.

## Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS 3
- MapLibre GL JS via `react-map-gl/maplibre`
- CARTO `dark-matter` basemap (token-less)
- Framer Motion for the county panel slide-in

## Roles included

- 15-2051.01 — Business Intelligence Analysts
- 13-2051 — Financial and Investment Analysts
- 15-2031 — Operations Research Analysts
- 13-1111 — Management Analysts
- 13-1161 — Market Research Analysts and Marketing Specialists
- 11-2021 — Marketing Managers
- 11-1021 — General and Operations Managers

## Develop

```sh
npm install
npm run dev
```

Open <http://localhost:3000>.

## Deploy

Push to GitHub and import into Vercel. No environment variables required.

## Data

- Wage tables: `public/jobs/{SOC}.json` — keyed by 5-digit county FIPS, values are `{c, s, l1, l2, l3, l4}` (county, state, four wage levels in USD).
- County polygons: `public/counties.geo.json` — sourced from `plotly/datasets/geojson-counties-fips.json`.

Both are checked in as static assets and served from `/public`. No backend.
