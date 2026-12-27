<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=045%20WEB%20SCRAPER%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Extract%20structured%20data%20from%20pasted%20HTML&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Extracts%20title%2C%20meta%20description%2C%20headings%20%28h1%E2%80%93h6%29%2C%20links%20%28t;Text%20statistics%3A%20word%20count%2C%20reading%20time%2C%20top-word%20frequenc;Custom%20CSS-selector%20query%20against%20the%20pasted%20markup%2C%20with%20in)](https://github.com/mithaighar-toufiq/045-web-scraper)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/045-web-scraper?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Extract structured data from pasted HTML

## Features

| Feature | Details |
|---|---|
| **Feature** | Extracts title, meta description, headings (h1–h6), links (text + href), images (alt + source), and tables as row/cell grids |
| **Text statistics** | Text statistics: word count, reading time, top-word frequencies (script/style text excluded) |
| **Feature** | Custom CSS-selector query against the pasted markup, with invalid-selector errors |
| **Feature** | JSON output with copy-to-clipboard and download |
| **Feature** | Sample page built in; recent-scrape summaries persisted in localStorage |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[045 Web Scraper — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
