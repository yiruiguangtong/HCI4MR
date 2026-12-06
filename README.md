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

The static output is in `dist/` and can be served by a static host. The site currently assumes deployment at the domain root.

## Browser checks

After building, run `npm test` to check the original image, independent scrolling of the homepage and article columns, article navigation, and horizontal overflow at desktop, tablet, and phone widths. The test uses an existing Chrome or Edge installation; set `CHROME_PATH` if it is not in a standard location. Screenshots are saved in `.qa-artifacts/`. No browser download is needed.

## Add an entry

Copy a Markdown file in `src/pages/posts/`. Keep its `layout` field, give it a unique `order`, and edit the metadata and body. The filename becomes the URL. The homepage updates automatically.

Put images under `public/images/`, then embed them with descriptive alt text:

```md
![Unity Hub showing the installed Editor version](/images/unity-hub.png)
```

Article metadata: `order`, `category`, `label`, `title`, `description`, `lede`, and `draftNote`. After replacing an outline with completed coursework, remove its draft note. Author names live in `src/config.ts`.

Dates are intentionally omitted until actual submission dates are available. Article text is clearly marked as an outline, not completed coursework. No external font or image service is needed at runtime. The title follows the latest supplied reference with light sans-serif lettering, natural proportions, lowercase “for,” and bronze coloring. It uses Segoe UI Light where available, with Helvetica Neue and Arial fallbacks. The earlier Julius Sans One font files and their license remain available in `public/fonts/` but are not loaded by the page.
