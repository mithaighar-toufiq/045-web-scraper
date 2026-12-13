# #045 Web Scraper — Intermediate

Extracts structured data from HTML you paste, using the browser's real DOM parser (`DOMParser`) and CSS selectors.

## Features
- Extracts title, meta description, headings (h1–h6), links (text + href), images (alt + source), and tables as row/cell grids
- Text statistics: word count, reading time, top-word frequencies (script/style text excluded)
- Custom CSS-selector query against the pasted markup, with invalid-selector errors
- JSON output with copy-to-clipboard and download
- Sample page built in; recent-scrape summaries persisted in `localStorage`

## How to run
Open `index.html` in any browser. Works from `file://`, fully offline. Paste page source (View Source, then copy) or load the sample.

## Tech
Single self-contained HTML file, inline CSS/JS, inline SVG logo, `DOMParser`, `localStorage` only. No CDN or network calls. Pasted markup is parsed inertly — its scripts never execute.

## Honest limits
- **It does not fetch websites.** Browsers block cross-origin fetching (CORS), so this tool works on HTML you supply. A real scraper runs server-side (e.g. Python + requests/BeautifulSoup) and must respect the target site's terms, robots.txt and rate limits.
- Extraction is only as good as the pasted markup; JavaScript-rendered content that is not in the source will not appear.

Built by MITHAIGHAR TOUFIQ
