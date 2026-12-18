# QA report — TPK TECH purple edition v2

Tested with headless Chromium (Playwright) on the final files, opened from disk. 6 pages x 2 themes = 12 combinations unless stated.

## Tests actually performed
| Area | Result |
|---|---|
| Blue colours, computed styles (colour, background, gradients, borders, shadows, SVG fill/stroke), 12 combos | 0 found |
| Blue colours, source scan of HTML, CSS, JS and SVG | 0 found |
| Button/link text contrast (170 elements, pixel-sampled) | all >= 4.5:1 |
| Body text contrast (536 text elements, background sampled around each) | all >= 4.5:1 |
| Navigation incl. new "Web & AI Testing" link and active state | works, correct page highlighted |
| Home banner "Explore the service" button | opens the new page |
| Sliders on Home, new page and AI & Innovation: next/prev, dots, keyboard arrows, Pause/Play, autoplay advance | all work |
| Internal links and local assets | none broken (apart from the logo, see below) |
| Dark/light toggle | switches, persists after reload and across pages |
| AI enquiry assistant | opens, validates, builds the correct WhatsApp URL (919789317098), Escape closes |
| WhatsApp and email links | all point to 919789317098 / mmkp7105@gmail.com |
| Contact page form + Google Form embed | fields, FormSubmit action, thank-you note present |
| Responsive | no horizontal overflow at 390, 768, 1280, 1920 px on all 6 pages; hamburger menu works |
| Console errors | none (excluding blocked network, below) |
| Visual review | screenshots of every page in both themes (desktop) and Home/Services/Contact/new page on mobile |

## Limitations (not tested)
- **Fonts:** Google Fonts could not load in the test environment (no internet), so layouts were checked with fallback fonts. Sora is slightly wider than the fallback, so glance at headings and the menu on your phone after publishing.
- **Logo:** `logo.png` was not supplied; the fallback wordmark was tested. Check your real logo on purple, especially in dark mode.
- Google Form, FormSubmit email delivery and WhatsApp were not contacted; only the links/URLs were verified.
- Only Chromium was used; Safari, Firefox and real phones were not tested. Hover animations were not screenshot-tested.
- Illustrations are hand-built vector SVG drawings in an anime-inspired style, not AI-generated images.
