# Golden Hands Bakery — Website

Marketing website for **Golden Hands Bakery**, 6016 Wooster Pike, Fairfax, Cincinnati OH 45227.

---

## How to run locally

```bash
cd golden-hands-bakery
npx serve .
# or: python3 -m http.server 8080
# then open http://localhost:3000 (or 8080)
```

## How to deploy

The site is a plain static HTML/CSS/JS bundle — no build step required.

- **Netlify**: drag-and-drop the `golden-hands-bakery/` folder at app.netlify.com
- **Vercel**: `vercel --cwd golden-hands-bakery`
- **GitHub Pages**: push the folder contents to a `gh-pages` branch

---

## Where to swap in real content

### 1. Photos (priority)
| Placeholder location | File to create | Source |
|---|---|---|
| Hero background | `assets/images/hero-donuts.jpg` | Any wide, high-res donut/pastry shot |
| Featured item cards | Built from emoji; add real images by replacing the `.featured-img-placeholder` divs in `main.js` with `<img src="..." alt="...">` | Facebook / Instagram / Google Maps photos |
| About section | `assets/images/about-bakery.jpg` | Storefront or baker action shot |
| OG/share image | `assets/images/og-image.jpg` | ~1200×630px appetizing shot |
| Favicon | `assets/images/favicon.png` | 32×32 or 64×64 icon |

Photo sources to pull from:
- Facebook: https://www.facebook.com/profile.php?id=100075963113660&sk=photos
- Instagram: https://www.instagram.com/golden_hands_bakery_/
- Google Maps: https://maps.app.goo.gl/LLUJgXRrwyYWadvW8

### 2. Logo
The current wordmark is a CSS/font recreation. When you have a real logo file:
1. Add the image file to `assets/images/logo.png` (or `.svg`)
2. In `index.html`, find `<!-- TODO: replace wordmark with real logo file -->` and swap the `.site-logo` contents for an `<img>` tag

### 3. Prices
All prices are marked `// TODO: verify` in `assets/js/data.js`. The $10/dozen price is used as an example — confirm with the business before publishing.

### 4. Hours
Hours are stored in `assets/js/data.js` under `BAKERY.hours` and `BAKERY.hoursMinutes`. Update both arrays if hours change. The site dynamically shows "Open now / Closed" based on these values.

### 5. Menu items
Edit the `MENU` array in `assets/js/data.js`. Each category has:
- `category` — displayed heading
- `icon` — emoji
- `note` — optional italic note shown under the heading
- `items[]` — `{ name, description, price }` — set `price: null` to hide the price column

### 6. Rewards form integration
In `assets/js/main.js`, find `const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'` and replace `YOUR_FORM_ID` with a real Formspree form ID (free at formspree.io). Alternatively replace the fetch call with your email platform's embed (Mailchimp, ConvertKit, etc.).

### 7. Catering form
Same Formspree URL in `main.js`. Create one form at formspree.io and use the same ID for both, or create two separate forms.

### 8. Google Maps embed
In `index.html`, the `<iframe>` in the Visit section uses a placeholder embed URL. Replace it with the real embed URL from Google Maps → Share → Embed a map.

### 9. Google/Yelp review links
In `index.html`, update the Google Reviews and Yelp links in the `#reviews` section to the actual business profile URLs once confirmed.

### 10. Canonical URL & OG URL
In `index.html` `<head>`, update `https://goldenhandsbakery.com/` to the real domain once purchased.

---

## Brand colors & fonts used

| Role | Value | Source |
|---|---|---|
| Primary Red | `#B01D27` | Sampled from storefront sign background |
| Secondary Blue | `#1C84C6` | Sampled from window banner diagonal band |
| Cream background | `#F0E9D2` | Sampled from painted storefront walls |
| Black framing | `#111111` | Signage frames |
| Wheat gold accent | `#C8972E` | Wheat-stalk motifs flanking logo |

| Role | Font | Loaded from |
|---|---|---|
| Brand wordmark / headings | Great Vibes | Google Fonts |
| Labels / category headers | Oswald | Google Fonts |
| Body copy | Nunito Sans | Google Fonts |

---

## All TODOs at a glance

Search the codebase for `TODO` to find every placeholder:

```
grep -r "TODO" golden-hands-bakery/
```

Key items:
- `<!-- TODO: replace with real asset -->` — every photo placeholder
- `<!-- TODO: replace wordmark with real logo file -->` — logo
- `// TODO: verify current dozen price` — prices
- `// TODO: confirm parking details` — parking note
- `YOUR_FORM_ID` — Formspree integration
- Google Maps embed URL — replace iframe src
- Canonical/OG URL — replace with real domain
