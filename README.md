# TPK TECH website — final purple edition (v2)

Pages: `index.html`, `services.html`, **`web-ai-testing.html` (new)**, `about.html`, `ai-innovation.html`, `contact.html`

```
index.html  services.html  web-ai-testing.html  about.html  ai-innovation.html  contact.html
logo.png                      <- YOUR existing logo (not included; keep it in the repo root)
assets/
  css/style.css               <- one shared stylesheet (light + dark, purple system)
  js/site.js                  <- one shared script (menu, theme toggle, AI assistant, slider, logo fallback)
  img/*.svg                   <- 8 local AI-assistant illustrations
```

## Upload to GitHub (repo `tpk-tech.github.io`)
1. Open the repository on github.com -> **Add file -> Upload files**.
2. Drag in the **6 HTML files** and the whole **`assets` folder** (drag the folder itself so sub-folders are kept).
3. Do **not** delete `logo.png`. These files replace the old pages; everything else stays.
4. Click **Commit changes**, wait about a minute, then hard-refresh (Ctrl+Shift+R).

## What is new in v2
- **Fonts:** Sora (headings), Plus Jakarta Sans (body text), Space Grotesk (labels, buttons, menu). They load from Google Fonts, so visitors need an internet connection; system fonts are the fallback.
- **New page `web-ai-testing.html` — Website Creation & AI Testing:** hero, a 4-slide slider (what we build), an AI-assisted testing section, a "Let us test your website" banner, a 4-step process and a call-to-action. It is in the menu and footer of every page ("Web & AI Testing").
- **Banners:** promo banners on Home, Services, About, AI & Innovation and the new page, plus CTA bands with an AI character.
- **Sliders:** "Where we can help you next" on Home and "What we can build for you" on the new page. Arrow buttons, dots, swipe, keyboard arrows, a Pause/Play button; autoplay stops on hover or focus and is off for visitors who prefer reduced motion.
- **AI illustrations:** 8 purple anime-style AI assistant illustrations (hand-built vector SVG) on every page, in banners, sliders, cards and CTA bands.
- The menu button now appears below 1140 px wide so six menu items never wrap.

## Please check before publishing
- The text on the new page is general service copy based on your existing site. Edit anything that does not match what you offer. It contains **no prices, offers, statistics or testimonials**; add those only if they are true.
- All earlier fixes are kept (purple theme, no blue, readable buttons, logo fallback, WhatsApp +91 97893 17098, email, assistant, forms).

See `QA-REPORT.md` for what was tested and what was not.
