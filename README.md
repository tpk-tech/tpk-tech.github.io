# TPK TECH website — purple edition v2

Pages: `index.html`, `services.html`, `about.html`, `ai-innovation.html`, `contact.html` and the new **`web-ai-testing.html`** (Website Creation & AI Testing).

```
*.html (6 pages)
logo.png                      <- YOUR existing logo (not included; keep it in the repo root)
assets/
  css/style.css               <- one shared stylesheet (light + dark, purple system)
  js/site.js                  <- shared script: menu, theme toggle, AI assistant, logo fallback, sliders
  img/*.svg                   <- 8 local AI-assistant illustrations
```

## Upload to GitHub (repo `tpk-tech.github.io`)
1. Open the repository on github.com → **Add file → Upload files**.
2. Drag in the **6 HTML files** and the whole **`assets` folder** (drag the folder itself so sub-folders are kept).
3. Keep your existing `logo.png`. These files replace the old pages; nothing else needs to change.
4. Click **Commit changes**, wait ~1 minute, then hard-refresh (Ctrl+Shift+R).

## What is new in v2
- **Fonts:** Sora (headings), Plus Jakarta Sans (body) and Space Grotesk (labels/buttons), loaded from Google Fonts. They need an internet connection on the visitor's side; sensible system fonts are the fallback.
- **New page** `web-ai-testing.html`: Website creation + AI-assisted testing (hero, "what we build" slider, AI testing section, testing checklist cards, 4-step process, banners, CTA). Added to the main menu and footer as **Web & AI Testing**.
- **Promo banners** linking to the new page: Home (right under the hero), Services, About, AI & Innovation.
- **Sliders** (arrows, dots, swipe, keyboard, Pause button, gentle autoplay that stops on hover and for reduced-motion users): Home "Spotlight", the new page "What we can build for you", and AI & Innovation "AI in action".
- **More AI illustrations:** 2 new ones (`ai-website.svg`, `ai-testing.svg`), also used on banners, sliders and CTA bands.
- Menu switches to the hamburger below 1140 px so six links never crowd the header.

See `QA-REPORT.md` for what was tested and what was not.
