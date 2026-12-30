# Grahko website

Website for Grahko: we take shops and small businesses from offline to online
(website, app, Google Maps, WhatsApp) and promote them every month. English by default, Hindi toggle.
Pages: home (`index.html`), Services (`services.html`: promotion packages and add-ons), and
`privacy.html`, `terms.html`, `refunds.html`.

## Brand
Logo: a gold map pin with a shop inside (your shop, on the map). Colours: gold `#F5B800`,
ink `#0E1525`, sand `#FAF8F4`. Fonts: Anek Devanagari for headings and the signboard (English and
Hindi), Inter and Hind for text. The striped awning from the logo marks the hero and the suggested plan.

## Writing
Write for a shopkeeper, not for an engineer: say what happens ("They search on Google") before the product
name ("Google Maps"). One idea per section, short sentences, the same words in English and Hindi.

## Files
| File | What it is |
|---|---|
| `index.html` | Home page: signboard hero, live shop preview, how a customer arrives, three steps, plans, FAQ, contact |
| `services.html` | Services page: promotion packages, 20 add-on services, GST and paperwork |
| `privacy.html`, `terms.html`, `refunds.html` | Policy pages, linked in the footer. Drafts: read them before publishing |
| `styles.css` | Design for every page |
| `config.js` | **Your details, prices and festival offer, used by every page** |
| `site.js` | Shared code: prices, offer, contact details, call/WhatsApp bar on phones |
| `vercel.json` | Lets `/services` work without `.html` |
| `og-image.png` | Picture shown when the link is shared on WhatsApp / social media |
| `logo.svg` | The Grahko logo, for print, WhatsApp profile picture and visiting cards |
| `robots.txt` | Lets Google and AI search (ChatGPT, Perplexity, Gemini) read the site |
| `sitemap.xml` | Page list for Google Search Console |
| `llms.txt` | Plain summary of the business for AI tools |

## Before going live
1. `config.js` → `CONFIG`: WhatsApp number, phone, email, UPI ID, Razorpay link, payee name.
   The payment box on the home page stays hidden until `upiId` or `razorpayLink` is filled in.
2. `index.html`: `+91-99999-99999` (structured data near the top) → real phone number
3. `index.html`: `REVIEWS` → add **real** customer reviews only; the section stays hidden while empty
4. `config.js` → prices: `PRICE` (one-time plans), `MONTHLY` (Care and promotion), `RENEWAL`, `ADDON`.
   Now: Website ₹4,999, Website + WhatsApp ₹6,999, Everything ₹14,999 + Care ₹999/month, Growth ₹7,999/month.
   Keep a plan cheaper than its parts: the "less than buying separately" line is worked out from `ADDON`
   and disappears if there is no saving. If you change a price, also update `llms.txt` and the structured
   data near the top of `index.html` and `services.html`. If you change what a plan includes, update its
   card in `index.html` and `BUNDLE` in `site.js`.
   Which plan is suggested for each business type is `plan:` in `TYPES` (`web`, `app` = Website + WhatsApp, `all`, `big`).
5. `config.js` → `OFFER` and `FESTIVAL`: no offer runs while the dates are empty. The comment there has a ready example.
6. Promotion packages, add-on services and the GST / paperwork section → `services.html` (name, one line, price).
   Each item opens WhatsApp with its name, so no code change is needed to add one.

The site address is set to `https://grahko.in/`. If you use another domain, replace it in
every `.html` file, `robots.txt`, `sitemap.xml` and `llms.txt`.

## Deploy
Vercel: New Project → Import this GitHub repo → Framework "Other" → Deploy.
