# Happy Tea – Website

**Sip Smile Repeat** · Café website for Happy Tea, Chennai.

A fast, mobile-first static website built with plain **HTML5, CSS3 and JavaScript**: no frameworks and no build step. It is hosted free on **Cloudflare Pages** and deployed automatically from **GitHub**.

➡️ **To put the site online, follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).**

---

## 1. What's included

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero, brand intro, featured products, signature tea and filter coffee, ordering band, outlets, franchise banner |
| About Us | `about.html` | Story, vision and mission, brand philosophy, quality and service standards |
| Menu | `menu.html` | Products with category filters and search, loaded from `assets/data/menu.js` |
| Store Locations | `stores.html` | Store locator with search, city filter, Google Maps, directions, Swiggy and Zomato buttons |
| Order Online | `order.html` | Swiggy and Zomato buttons for each outlet |
| Franchise | `franchise.html` | Positioning, benefits, formats, process, FAQ, franchise enquiry form |
| Contact Us | `contact.html` | Address, phone, email, WhatsApp, hours, map, social links, general enquiry form (including bulk, office and event orders) |
| Privacy Policy | `privacy.html` | How form data is used. **Have it reviewed before launch.** |
| 404 | `404.html` | Shown automatically by Cloudflare Pages when a page isn't found |

## 2. Folder structure

```
website/
├── index.html, about.html, menu.html, stores.html, order.html,
│   franchise.html, contact.html, privacy.html, 404.html
├── assets/
│   ├── css/style.css          ← all styling (colours and fonts at the top)
│   ├── js/config.js           ← ★ YOUR BUSINESS DETAILS (phone, email, WhatsApp, socials, form key)
│   ├── js/main.js             ← site behaviour (you normally don't edit this)
│   ├── data/menu.js           ← ★ MENU (products, categories, prices, photos)
│   ├── data/stores.js         ← ★ OUTLETS (addresses, hours, maps, Swiggy/Zomato links)
│   └── images/
│       ├── brand/             ← logo mark, social-share image (og-image.jpg)
│       ├── hero/  banners/  about/
│       └── products/          ← menu photos (square, ~600×600)
├── favicon.ico, favicon-32x32.png, apple-touch-icon.png, icon-192.png, icon-512.png  ← browser-tab and home-screen icons
├── robots.txt, sitemap.xml    ← SEO
├── site.webmanifest
├── _headers                   ← Cloudflare Pages security and caching headers
├── _redirects                 ← sends old addresses (e.g. /collaborations) to the right page
├── docs/DEPLOYMENT.md         ← step-by-step GitHub, Cloudflare and GoDaddy guide
└── docs/CREDITS.md            ← photo licences
```

The ★ files are the ones you will edit most often. They are written so you can edit them on GitHub in the browser.

## 3. Preview on your computer

Double-click `index.html` to open it in your browser. Everything works this way except form sending, which needs the live site or a local server.

For a more realistic preview, use **VS Code** with the **Live Server** extension: right-click `index.html` and choose **Open with Live Server**.

## 4. Before launch: replace the placeholders ✅

The site never shows invented business information. Anything not yet supplied appears in *amber italics* such as **[Phone number – to be added]** until you fill it in.

| # | What | Where |
|---|---|---|
| 1 | Phone, email, WhatsApp, address, hours | `assets/js/config.js` → `contact` |
| 2 | Instagram, Facebook and other social links | `assets/js/config.js` → `social` (empty ones stay hidden) |
| 3 | Form access keys (one per inbox) | `assets/js/config.js` → `forms.accessKeys` (see section 6) |
| 4 | Outlets: Egmore and Washermanpet are filled in from Google Maps. Still missing: the Egmore phone number, the Washermanpet Swiggy link and both Zomato links | `assets/data/stores.js` |
| 5 | Real menu: names, descriptions, **prices**, photos | `assets/data/menu.js` |
| 6 | Brand story ("Our journey") is written from confirmed facts only. If you like, add the founding year, founder names and first outlet, and check the Google rating figures now and then | `about.html` → "Our journey" |
| 7 | Your domain name | see section 7 |
| 8 | Privacy policy date and legal review | `privacy.html` |
| 9 | Franchise (FICO, revenue sharing): the "FICO partnership essentials" figures are filled in (from ₹15 lakh plus GST, plus the shop's rental advance, 400–900 sq ft, 10% revenue share, 10-year term renewable by mutual agreement); keep them, the FAQ and `franchise` in `assets/js/config.js` in step if terms change; update the proof-strip figures now and then, and check the FAQ answers match your agreement | `franchise.html`; FAQ text is in two places: the visible FAQ and the `FAQPage` script in `<head>` |
| 10 | Your real logo, if you have one | see section 8 |

## 5. Everyday edits

### Business details: `assets/js/config.js`
Fill in the values between the quotes. Example:
```js
phone: "+919876543210",
phoneDisplay: "+91 98765 43210",
email: "hello@happytea.co.in",
whatsapp: "919876543210",
```
These values appear in the footer of every page, on the contact page, in the WhatsApp button and in the form fallback messages.

### Adding or changing a menu item: `assets/data/menu.js`
Copy an existing block, paste it below, and edit it:
```js
{ name: "Hazelnut Latte", category: "speciality", price: 220, featured: false,
  description: "Café latte with a hint of hazelnut.",
  image: "assets/images/products/hazelnut-latte.webp", alt: "Hazelnut latte in a glass cup" },
```
- `category` must be one of the category `id`s at the top of the file. Add a new category there if you need one.
- `price: null` hides the price.
- `featured: true` shows the item on the homepage. Up to 6 items are shown.
- **Photos:** use square images of about 600×600 px. Compress them at <https://squoosh.app> (WebP, quality ~70) and upload them to `assets/images/products/`.

### Adding an outlet: `assets/data/stores.js`
Copy a block and fill in every field. Set `placeholder: false`.
- **Swiggy or Zomato URL:** open your outlet's page on swiggy.com or zomato.com in a browser and copy the address bar URL. If you leave it empty, the button shows "coming soon".
- **Google Maps:** set `mapsQuery` to your Google Business name plus area, such as `"Happy Tea Anna Nagar Chennai"`. Optionally, paste the outlet's **Share → Copy link** URL into `mapsUrl`.
- Real outlets also get structured data automatically, which helps search engines.
- **Photo and Google rating (optional):** put a 16:9 photo in `assets/images/stores/` and set `photo`. `googleRating` and `googleReviews` show the outlet's Google rating. Update them now and then.

### Guest reviews: `assets/data/reviews.js`
The homepage "What our guests say" section quotes public Google reviews **word for word**. Don't reword them. You can shorten one by marking the cut with "…". Add or swap quotes by copying a block.

### Changing text on a page
Open the `.html` file, find the text and edit it. The header and footer are repeated in every page. If you change a menu link or footer text, use **Find in Files** (VS Code: `Ctrl+Shift+F`) to update all pages at once.

### Changing colours or fonts
Edit the `:root` block at the top of `assets/css/style.css`.

### Publishing a change
Commit the change to GitHub, either in the browser or with GitHub Desktop. Cloudflare Pages rebuilds automatically, and the change is usually live within a minute or two.

### "Last updated" time in the footer
Every page's footer shows when the site was last updated, for example *"Last updated: 2 Jan 2027, 12:22 am IST"*. The time comes from `assets/js/build-info.js`, which is written by `tools/build-info.sh`:
- **Automatically on every commit** made on this computer (a git pre-commit hook runs the script and adds the file to the commit).
- **Optional, most exact:** in Cloudflare Pages → your project → Settings → Build, set the build command to `bash tools/build-info.sh` (leave the output directory as it is). Cloudflare then stamps the time of the commit that is actually live, and hovering over the footer time shows its short commit ID.

If `build-info.js` has no time, the footer simply hides the line.
## 6. Activating the forms (free)

There are two forms: franchise and contact. They send enquiries to your email through **[Web3Forms](https://web3forms.com)**. Web3Forms has a free plan, needs no server and requires no account password. Check their site for the current free-plan monthly submission limit.

Every enquiry is sent to **each** inbox listed in `forms.accessKeys` (currently madhankumar@happytea.co.in and boobalana85@gmail.com). Each inbox needs its own free access key.

1. Go to <https://web3forms.com> and enter the email address that should receive enquiries.
2. Web3Forms emails you an **Access Key** for that address.
3. In `assets/js/config.js`, under `forms.accessKeys`, replace the placeholder next to that address with its key. Repeat for each address. To add another inbox, add another line with its key.
4. Publish the change, then submit each form once on the live site to test it. Every listed inbox should receive the enquiry.

An enquiry counts as sent if at least one inbox receives it.

**Until the key is added**, the forms do not pretend to work. Visitors see: *"Sorry, your enquiry has not been sent. Online enquiries are not switched on yet."* The form messages only say whether the enquiry was sent; they never show your email addresses.

Spam protection: each form has a hidden "honeypot" field. Web3Forms also offers optional hCaptcha.

**Free alternatives if you prefer:**
- **Formspree** (formspree.io): free tier with a lower monthly limit. Set `forms.endpoint` to your Formspree URL. You may need to adjust the field names in `main.js`.
- **Cloudflare Pages Functions**: free serverless code on the same host. It's more technical and needs an email-sending service.
- **Google Forms**: free, but you would link to or embed Google's form instead of using these styled forms.

## 7. Your domain

The site is set up for **`https://www.happytea.co.in`** (registered at GoDaddy). The bare `happytea.co.in` should redirect to it (see DEPLOYMENT.md, Step 10). If the domain ever changes, replace `https://www.happytea.co.in` in **every file**. In VS Code, use **Edit → Replace in Files** (`Ctrl+Shift+H`). The address appears in:
- `assets/js/config.js` (`siteUrl`)
- the `canonical`, `og:url` and `og:image` tags and structured data in every `.html` page
- `sitemap.xml` and `robots.txt`

Choose either the `www` or the non-`www` version and use it consistently. Redirect the other one to it, as explained in DEPLOYMENT.md.

## 8. Logo

`assets/images/brand/logo-happytea.png` is the official Happy Tea logo (the "H" with the tea glass, hearts and "Since 2022"), taken from `assets/images/own_images/H logo.pdf` and cut out as a round badge (256×256 PNG with a transparent background). The browser-tab and home-screen icons (`favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` in the main folder) are square crops of the branded Happy Tea cup photo (`gallery/happy-tea-cup.jpg`). To change the logo later, replace the badge with a new square image. Use a new file name for the header logo so returning visitors see the change straight away. The text "Happy Tea / Sip Smile Repeat" next to the logo is in the header of each page.

## 9. SEO checklist after launch

- Each page already has a unique title, meta description, Open Graph tags, image alt text, a sitemap, robots.txt and structured data (Organization, Breadcrumbs, FAQ, and café locations for real outlets).
- Add the site to **Google Search Console** (free) and submit `https://www.happytea.co.in/sitemap.xml`.
- Create or claim a **Google Business Profile** for each outlet. This matters most for "café in Chennai" searches. Use the same name, address and phone as on the website.
- Use real photos of your cafés and products when available, with descriptive file names and alt text.
- Do not add claims (awards, "best in Chennai", sales figures) unless you can support them.

## 10. Performance and accessibility

- No frameworks. Photos are compressed WebP and below-the-fold images are lazy-loaded.
- Cloudflare serves everything from its global CDN with HTTPS.
- Includes a skip link, keyboard-friendly menu (Esc closes it), visible focus styles, labelled form fields, reduced-motion support and alt text on all images.

## 11. Image licence

The sample photos are from **Unsplash** and used under the [Unsplash License](https://unsplash.com/license), which allows free commercial use without attribution. See [docs/CREDITS.md](docs/CREDITS.md). Replace them with your own photos over time, especially for products and cafés, so customers see what you actually serve.
