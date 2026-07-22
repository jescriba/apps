# Apps

The public home for Joshua Escriba’s independent Apple apps:

- [MetronomePal](https://jescriba.github.io/apps/metronome-pal/)
- [Piano Pal Plus](https://jescriba.github.io/apps/piano-pal-plus/)
- [Sequencer Pal](https://jescriba.github.io/apps/sequencer-pal/)
- [Folio](https://jescriba.github.io/apps/folio/)

Each app has an overview, support page, and app-specific privacy policy. The site is published at [jescriba.github.io/apps](https://jescriba.github.io/apps/).

## Development

Requirements:

- Node.js 22.13 or newer
- npm

Install dependencies and start the local site:

```sh
npm install
npm run dev
```

The site uses `/apps` as its base path, matching the GitHub Pages project URL. Open [localhost:3000/apps](http://localhost:3000/apps/) during local development.

## Validation

Build the application runtime:

```sh
npm run build
```

Build the static GitHub Pages export:

```sh
npm run build:pages
```

The static result is written to `out/`.

## Publishing

Pushing to `main` runs the GitHub Pages workflow in `.github/workflows/pages.yml`. In the repository settings, configure Pages to use **GitHub Actions** as its source.

## Updating an app

App descriptions, features, FAQs, and privacy disclosures live in `app/data.ts`. Optimized public artwork lives under `public/assets/<app-slug>/`.

Privacy policy text should be reviewed whenever an app adds analytics, accounts, networking, cloud storage, or another data-handling feature.
