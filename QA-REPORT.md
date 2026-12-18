# QA report — TPK TECH purple edition v2

Tested with headless Chromium (Playwright) on the final files, opened from disk. Six pages x two themes (light, dark) = 12 combinations unless stated.

## Tests actually performed
| Area | Result |
|---|---|
| Blue colours in computed styles (colour, background, gradients, borders, shadows, SVG fill/stroke) | 0 found |
| Blue colours in source (HTML, CSS, JS, SVG: hex, rgb/rgba, colour words) | 0 found |
| Button/link text contrast (162 elements, pixel-sampled) | all >= 4.5:1 |
| Body text contrast (520 elements, background sampled around each element) | all >= 4.5:1 |
| Navigation (desktop menu), internal links and local assets | all pages reached, none broken (apart from the logo, see below) |
| Dark/light toggle | switches, persists after reload and across pages |
| AI enquiry assistant | opens, asks for a service first, builds the correct WhatsApp URL (919789317098) with the message, Escape closes |
| WhatsApp and email links on every page | all point to 919789317098 / mmkp7105@gmail.com |
| Contact page | form fields, FormSubmit action, thank-you note (`?sent=1`) and Google Form iframe present |
| Sliders (Home, new page) | next/previous, dot navigation, ArrowRight key, Pause/Play toggle, and autoplay advancing on its own all work |
| Responsive | no horizontal overflow at 390, 768, 1280, 1920 px on all six pages; header single-line at 1141, 1180, 1280, 1440 px; menu button works below 1140 px |
| Console errors | none (excluding blocked network, below) |
| Visual review | screenshots of every page in both themes on desktop; mobile and tablet views of Home, Services, Contact and the new page |

## Limitations (not tested)
- **Fonts:** the test environment had no internet, so Sora, Plus Jakarta Sans and Space Grotesk did not load; layout was checked with fallback system fonts. Please look at the site once online. Sora is a little wider than the fallback, so very long headings may wrap differently.
- **Logo:** `logo.png` / `logo.webp` were not supplied, so only the fallback wordmark was tested. Check your real logo on purple, especially in dark mode.
- **Live services:** Google Form, FormSubmit email delivery and the WhatsApp site were not contacted (links and URLs only).
- Only Chromium was used; Safari, Firefox and real phones were not tested. Touch swiping on the sliders was not tested on a real touch device. Hover animations were not screenshot-tested.
- Illustrations are hand-built vector SVG drawings in an anime-inspired style, not output from an AI image generator.
