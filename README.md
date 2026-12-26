# Personal links page

A small, dependency-free profile and links site designed for GitHub Pages.

## Personalize it

Edit [`site/site.config.js`](./site/site.config.js) to change your name, handle,
location, translated bio, initials, profile photo, and link cards. Each link has
a label, description, URL, and short fallback icon; set `featured: true` on one
link to highlight it. Favicons are loaded from each link's website (`/favicon.ico`) by
default; add a `favicon` URL to a link when its site uses a different icon path.
The page builds its content from this file, so no HTML edits are needed for
everyday updates.

The theme follows the visitor's system setting by default. The theme button
cycles between system, light, and dark modes, and remembers the visitor's
choice.

The language selector supports English, French, Arabic, Dutch, and Spanish, and
remembers the visitor's choice. Arabic uses a right-to-left layout. Update
`site/translations.js` and the localized bio/link descriptions in
`site/site.config.js` to adjust the copy.

## Run and test locally

Open `site/index.html` in a browser, or serve the `site` directory with any
static file server. Run the configuration tests with:

```sh
npm test
```

## Deploy to GitHub Pages

The workflow in [`.github/workflows/pages.yml`](./.github/workflows/pages.yml)
runs the tests for pull requests and deploys the site after successful pushes
to `main` (or when manually started). In the repository's **Settings → Pages**,
set the build and deployment source to **GitHub Actions**.
