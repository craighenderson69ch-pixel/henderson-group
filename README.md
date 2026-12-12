# Carmichael Henderson

Production static landing page for Carmichael Henderson (Carmichael Henderson Pty Ltd, ABN 54 702 126 627) — a done-for-you exclusive lead-generation firm. We win qualified customer enquiries for one client firm in one market. Your sales team closes. We are judged on cost per sale. Never pooled. Never resold.

This repository is the public site. A plain-English definition up front (done-for-you exclusive lead generation; one client firm in one market; qualified enquiries to their sales team; judged on cost per sale; never pooled, never resold), six signature sectors plus Other, a four-step “How we work” strip, Craig and Leona Henderson with matching bios, a FAQ that opens with what the firm does, and a consultation form that starts with sector, volume, and the pipeline constraint. Client results and dollar figures are not invented. Verified references are available on private request.

## Public URL

The live custom domain is:

**https://hendersongroup.com.au/**

GitHub Pages still builds from `main`. The `github.io` origin redirects to the custom domain.

## Verify after merge

1. Wait for **Actions → Deploy GitHub Pages** on `main` to finish.
2. Open [https://hendersongroup.com.au/](https://hendersongroup.com.au/).
3. Confirm the hero reads **Done-for-you exclusive lead generation** / **We win you the enquiries** / **One firm only**, the primary CTA is **Request a consultation** and jumps to `#consult`, the first section says what you buy (qualified enquiries to your sales team, one firm, never pooled), the trust strip shows **ABN 54 702 126 627**, the phone Menu button is fully visible, and the sticky consultation bar appears only near `#consult` (not over the form).
4. Confirm FAQ opens with **What does Carmichael Henderson do?**, Leona Henderson’s bio matches Craig’s structure, and a signature sector still opens the consult form with that industry selected.
5. View-source: `rel="canonical"` should be `https://hendersongroup.com.au/`.

## One-click go-live (GitHub Pages)

The repo is currently private. Free GitHub Pages needs a public repository (or GitHub Pro).

1. Merge this pull request into `main`.
2. On GitHub: **Settings → General → Danger Zone → Change repository visibility → Public** (skip if the repo is already public or you have Pages on a private plan).
3. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open **Actions → Deploy GitHub Pages → Run workflow** on `main`, or push any commit to `main`. The workflow in `.github/workflows/pages.yml` publishes the site.
5. Open [https://craighenderson69ch-pixel.github.io/henderson-group/](https://craighenderson69ch-pixel.github.io/henderson-group/).

Custom domain is already attached (`CNAME` → `hendersongroup.com.au`). Do not change DNS or mailbox records from this repository.

## One-click alternative (Netlify)

If GitHub Pages is blocked on a private repo, deploy the root of this repository as a static site:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/craighenderson69ch-pixel/henderson-group)

`netlify.toml` publishes the repo root. Cloudflare Pages works the same way: connect the repo, output directory `.`, no build command.

## Local preview

```bash
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/

No build step. Static HTML, CSS, and JavaScript only.

## Consultation form

Enquiries go to **craig@hendersongroup.com.au**.

1. The three-step wizard (Sector → Brief → Contact) posts through [FormSubmit](https://formsubmit.co/) to that mailbox. The brief asks for the monthly volume your team can handle (200–10,000 / month) and the pipeline constraint. Buyer detail, country, current CPL, qualification rules, and hard rejects sit behind an optional “Further detail” disclosure.
2. The **first** live submission sends Craig a one-time confirmation email from FormSubmit. Click it once so later enquiries arrive automatically.
3. If the relay cannot be confirmed, the browser opens a `mailto:` draft to the same address so the request is not lost.

There is no live calendar, Calendly placeholder, or discovery-call booking widget.

## What this page will not do

- No invented client results or dollar figures
- No US$12k (or any) guarantee language
- Leadership uses Craig Henderson’s actual portrait and Leona Henderson’s Slack profile photo (not generated or stock faces)
- No public testimonials attributed to unnamed clients

The public site does not publish client results, percentage unit-economics, or network-scale operator counts. Verified references are available on private request, under NDA.

## Site map

| Path | Purpose |
| --- | --- |
| `index.html` | Live homepage (Quieter English), including the licensed motor dealer section |
| `advertising.html` | Advertising tranches and AI (paid ads in set tranches; AI as a working tool to help move products) |
| `stock.html` | Stock available (Queensland motor dealer licence 4871854) |
| `js/stock-data.js` | Vehicle list — add photos or prices here |
| `variants/index.html` | Gallery so Craig can click between versions |
| `variants/en-quiet.html` | Quieter English (same as homepage) |
| `variants/en-bright.html` | Brighter English, stronger CTA |
| `variants/en-simple.html` | Shortest English: hero, industries, consult |
| `variants/pt-br.html` | Full Brazilian Portuguese page for Leona |
| `privacy.html` | Enquiry privacy |
| `terms.html` | Site terms |
| `404.html` | GitHub Pages not-found |
| `css/styles.css` | Design system |
| `css/variants.css` | Brighter / simple / gallery styles |
| `js/form.js` | Consultation wizard + email |
| `js/animations.js` | Reveal, nav, map |
| `js/countries.js` | Region combobox |
| `assets/` | Compressed photography |

## Visual system (Hybrid D)

Hero and major bands use the Grok private-bank moodboard (second pack). Mapping on the live homepage:

- Hero — monochrome night skyline (`hero-skyline.jpg` / `.webp`), cropped on small screens to the lit tower, not the empty left void
- `#standard` — honey-stone courtyard
- `#approach` — blue-hour glass plaza
- `#leadership` — penthouse dusk
- `#consult` — cliff villa
- Trust strip — small watch/emerald precision motif (not a jewellery pitch)

Screens are decorative only. Heavy dark overlays keep type at AA+. The opening hero is a still. Respects `prefers-reduced-motion`. Cache-bust query: `?v=ch-grok3`.

Public URLs:

- https://hendersongroup.com.au/
- https://hendersongroup.com.au/advertising.html
- https://hendersongroup.com.au/stock.html
- https://hendersongroup.com.au/privacy.html
- https://hendersongroup.com.au/terms.html
- https://hendersongroup.com.au/variants/
- https://hendersongroup.com.au/variants/pt-br.html

## Contact

Craig Henderson · Founder & CEO  
[craig@hendersongroup.com.au](mailto:craig@hendersongroup.com.au)
