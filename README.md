# Easy Web Scraper — Local-First Web Data Scraper & M3U8/HLS Video Sniffer

> **100% in-browser Chrome & Edge extension (Manifest V3)** for visual no-code web scraping (Excel/CSV/JSON) and full-protocol streaming video sniffing (HLS `.m3u8`, MPEG-DASH `.mpd`, AES-128, Blob/MSE)—with **zero cloud relay**, **zero cookie uploads**, and **no desktop companion app**.

🌐 **Official Website & Live Sandbox:** [https://www.ewscraper.com/](https://www.ewscraper.com/)  
🧩 **Chrome Web Store:** [Install for Chrome](https://chromewebstore.google.com/detail/easy-web-scraper-%E6%99%BA%E8%83%BD%E7%BD%91%E9%A1%B5%E6%95%B0%E6%8D%AE%E9%87%87%E9%9B%86/hgbfnbcinkkopmgjckiabcofoohabhbn)  
🧩 **Microsoft Edge Add-ons:** [Install for Edge](https://microsoftedge.microsoft.com/addons/detail/acgabppkegbfjejdjigcngghclnailon)  
💬 **Community & Updates:** [Telegram Channel (@easywebscraper)](https://t.me/easywebscraper) · [Changelog](https://www.ewscraper.com/changelog)

---

## ✨ Why Easy Web Scraper?

Most browser tools force an awkward trade-off:
- **Cloud web scrapers** ask you to upload session cookies/credentials to remote servers and charge steep monthly credits.
- **Legacy video downloaders** (like Video DownloadHelper) require installing an external desktop Companion App or add QR-code watermarks to merged streams.

**Easy Web Scraper runs 100% locally inside your Chromium sandbox** using IndexedDB, Web Workers, and the Origin Private File System (**OPFS**).

---

## 🚀 Core Features

### 1. [No-Code Visual Web Data Scraper](https://www.ewscraper.com/features/web-data-scraper)
- **Point-and-Click DOM Picker:** Click any element to auto-detect repeating cards, tables, and structured columns.
- **Auto-Pagination & Infinite Scroll:** Automatically click "Next Page", load infinite feeds, and batch-extract detail pages.
- **Local Export:** Export 100,000+ rows directly to **Excel (`.xlsx`)**, **CSV**, or **JSON** locally via SheetJS.
- **Safe Behind Logins:** Scrape authenticated SaaS dashboards, member directories, and VPN/intranet portals without ever uploading cookies.

### 2. [Full-Protocol Video & Stream Sniffer](https://www.ewscraper.com/features/video-scraper)
- **Multi-Protocol Capture:** Passively sniffs **HLS (`.m3u8`)**, **MPEG-DASH (`.mpd`)**, **AES-128** encrypted streams, **Blob/MSE** buffers, TS chunks, MP4/WebM videos, and batch page images.
- **Zero Companion App & Zero Watermarks:** Multi-threaded segment fetching and lossless MP4 remuxing natively inside Chrome/Edge via OPFS—no external FFmpeg binary or RAM crashes on multi-GB files.
- **Omniclip Studio (Pro):** Built-in lossless local video trimmer and frame cropper.

---

## 📖 Step-by-Step Guides

- 📊 [How to Scrape Website Data to Excel (.xlsx) or CSV Free (Chrome)](https://www.ewscraper.com/guides/scrape-website-to-excel)
- 🎬 [How to Download M3U8 / HLS Videos to MP4 in Chrome (No Companion App)](https://www.ewscraper.com/guides/download-m3u8-video-chrome)
- 🔗 [How to Download Blob (`blob:https://`) & Embedded Videos in Chrome](https://www.ewscraper.com/guides/download-blob-video-chrome)
- 🔄 [Video DownloadHelper Alternative Without a Companion App (2026)](https://www.ewscraper.com/guides/video-downloadhelper-alternative)
- 🔐 [How to Scrape Behind a Login Page in Chrome Without Uploading Cookies](https://www.ewscraper.com/guides/scrape-behind-login-chrome)
- ⚖️ [Easy Web Scraper vs. Instant Data Scraper, Web Scraper.io, Octoparse & VDH](https://www.ewscraper.com/compare)

---

## 💰 Pricing

- **Free Community ($0 / forever):** No account or credit card required. Unlimited scraping runs, auto-pagination, real-time M3U8/DASH/MP4 sniffing, local OPFS vault, and 3 free exports per day (zero watermarks).
- **Pro Monthly / Annual & Lifetime License:** Unlimited daily exports, batch ZIP archiving, Omniclip Studio lossless video clipping, and Webhook automation (Feishu, DingTalk, Discord, custom HTTP APIs). See full details at [ewscraper.com/#pricing](https://www.ewscraper.com/#pricing).

---

## 🛡️ Privacy & Compliance

- **Zero Telemetry & Zero Cloud Relay:** All scraped tables, media buffers, and cookies remain strictly on your local device. Read our [Privacy Policy](https://www.ewscraper.com/privacy) and [FAQ](https://www.ewscraper.com/faq).
- **DRM Respect:** Easy Web Scraper does **not** bypass Widevine or FairPlay DRM protections (e.g., Netflix, Disney+). It is intended for authorized data extraction, standard HLS/DASH/MSE media archiving, and developer debugging.

---

## 🐛 Bug Reports & Feature Requests

Found a site adapter issue, stream sniffing bug, or have a feature request?  
Please open an issue in the **[Issues tab](https://github.com/debugger-007/easyscraper/issues)** with:
1. Browser & version (Chrome / Edge / Brave)
2. Extension version (e.g., `v1.3.0`)
3. Steps to reproduce or target page structure
