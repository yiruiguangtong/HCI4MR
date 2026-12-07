# HCI for MR

English coursework journal built with Astro and Markdown. Includes a responsive index, four article outlines, an Art Deco–inspired title, and the original illustration supplied by the author. Author names are joined by a comma in the upper right. No added introduction, category descriptions, captions, or footer.

The homepage's All entries / Labs / Lecture homework toolbar filters the entries and updates the right-aligned count. Click an article title to open it; there are no separate Read post links.

The site uses normal document scrolling with one scrollbar at the far right of the browser. On desktop, the homepage image and article sidebar stay in place using sticky positioning while text scrolls. The header and homepage filters also stay visible. The scrollbar appears during scrolling or near-edge pointer interaction and hides when idle. Narrow screens use a single column; the decorative homepage image is hidden to keep the entries readable.

## Run locally

Requires Node.js 22.23.4 or later (Node.js 24 is also supported).

```sh
npm install
npm run dev
```

Open the local address printed by Astro. On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

```sh
npm run build
npm run preview
```

The static output is in `dist/`. Local development and preview use the `/HCI4MR/` base path, matching GitHub Pages.

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which builds the Astro site and publishes `dist/` whenever changes are pushed to `main`. You can also run it manually from the Actions tab.

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push these changes to `main`, then wait for **Deploy to GitHub Pages** in the Actions tab to finish.

The website will be available at **https://yiruiguangtong.github.io/HCI4MR/**. GitHub Pages must use the Actions workflow to build the Astro source before publishing.

The `site` and `base` settings in `astro.config.mjs` match this repository. Update both if the GitHub owner or repository name changes. Astro templates use `import.meta.env.BASE_URL` for public assets and home links. Article images use `../../images/…` relative to their `/posts/<entry>/` page URLs so they also work under the deployment base.

## Browser checks

After building, run `npm test` to check the original image, independent scrolling of the homepage and article columns, article navigation, and horizontal overflow at desktop, tablet, and phone widths. The test uses an existing Chrome or Edge installation; set `CHROME_PATH` if it is not in a standard location. Screenshots are saved in `.qa-artifacts/`. No browser download is needed.

## Add an entry

Copy a Markdown file in `src/pages/posts/`. Keep its `layout` field, give it a unique `order`, and edit the metadata and body. The filename becomes the URL. The homepage updates automatically.

Put images under `public/images/`, then embed them with descriptive alt text:

```html
<img src="../../images/unity-hub.png" alt="Unity Hub showing the installed Editor version">
```

Article metadata: `order`, `category`, `label`, `title`, `description`, `lede`, and `draftNote`. After replacing an outline with completed coursework, remove its draft note. Author names live in `src/config.ts`.

Dates are intentionally omitted until actual submission dates are available. Article text is clearly marked as an outline, not completed coursework. No external font or image service is needed at runtime. The title follows the latest supplied reference with light sans-serif lettering, natural proportions, lowercase “for,” and bronze coloring. It uses Segoe UI Light where available, with Helvetica Neue and Arial fallbacks. The earlier Julius Sans One font files and their license remain available in `public/fonts/` but are not loaded by the page.
