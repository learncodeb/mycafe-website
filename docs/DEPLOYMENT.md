# Deploying Happy Tea: GitHub → Cloudflare Pages → your GoDaddy domain

This guide takes you from the files on your computer to a live, HTTPS-secured website on your own domain. Every service used here is free. You keep your domain registered at GoDaddy; only its DNS moves to Cloudflare.

**Time needed:** about 1 hour of clicking, plus up to 24–48 hours of waiting for DNS to update (usually much less).

> Website menus change over time. If a button has a slightly different name from the one described here, look for the closest match.

---

## Part A: GitHub (stores your website files)

### Step 1: Create a GitHub account
1. Go to <https://github.com/signup>.
2. Enter your email, a strong password and a username (for example `happytea`).
3. Verify your email address using the code GitHub sends you.
4. Recommended: turn on **two-factor authentication** (profile picture → **Settings → Password and authentication**).

### Step 2: Create a repository
1. Click **+** (top right) → **New repository**.
2. **Repository name:** `happytea-website`
3. **Visibility:** **Public**, as requested. Private also works with Cloudflare Pages if you'd rather not share the source code.
4. Leave "Add a README" **unticked**, because the project already has one.
5. Click **Create repository**.

### Step 3: Upload the website files

**Option 1: in the browser (easiest)**
1. On the new, empty repository page, click the link **"uploading an existing file"**.
2. Open the `website` folder on your computer (`C:\BB\HT\website`). Select **everything inside it**: all `.html` files, `assets`, `docs`, the icon files (`favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), `robots.txt`, `sitemap.xml`, `site.webmanifest`, `_headers`, `README.md` and `.gitignore`. Drag the selection onto the GitHub page.
   - Upload the **contents** of the folder, not the `website` folder itself. `index.html` must be at the top level of the repository.
   - Chrome and Edge keep sub-folders (such as `assets/images/products`) when you drag them.
3. Wait for all files to finish uploading. In **Commit changes**, type `Initial website` and click **Commit changes**.
4. Check that you see `index.html`, `assets/`, and the other files at the top of the repository.

> If `.gitignore` or `_headers` don't upload because Windows hides files starting with a dot, upload them separately with **Add file → Upload files**. You can also create them with **Add file → Create new file** and paste in the contents.

**Option 2: GitHub Desktop (best for ongoing updates)**
1. Install <https://desktop.github.com> and sign in.
2. **File → Add local repository** → choose `C:\BB\HT\website` → when asked, click **create a repository** here.
3. Click **Publish repository**, untick "Keep this code private" if you want it public, and publish.
4. For future changes, edit files on your computer, open GitHub Desktop, write a short summary, click **Commit to main**, then **Push origin**.

---

## Part B: Cloudflare Pages (hosts the website)

### Step 4: Connect GitHub to Cloudflare Pages
1. Create a free account at <https://dash.cloudflare.com/sign-up> and verify your email.
2. In the Cloudflare dashboard, open **Workers & Pages** from the left menu.
3. Click **Create** (or **Create application**), then choose the **Pages** tab or option, then **Connect to Git** (sometimes labelled **Import an existing Git repository**).
4. Click **Connect GitHub**. A GitHub window opens: choose **Only select repositories** → `happytea-website` → **Install & Authorize**.
5. Back in Cloudflare, select `happytea-website` and click **Begin setup**.

### Step 5: Build settings
This site has **no build step**, so the settings are simple:

| Setting | Value |
|---|---|
| Project name | `happytea` (this becomes `happytea.pages.dev`) |
| Production branch | `main` |
| Framework preset | **None** |
| Build command | *leave empty* |
| Build output directory | *leave empty* (or `/`) |

If Cloudflare insists on a build command, enter `exit 0`.

### Step 6: Deploy
Click **Save and Deploy**. The first deployment takes about a minute. When it shows **Success**, your site is live.

From now on, **every change committed to the `main` branch on GitHub is deployed automatically.**

### Step 7: Test the free Pages URL
Open `https://happytea.pages.dev`, or the address Cloudflare shows you. Check:
- [ ] Every page in the menu opens, on both phone and computer.
- [ ] The mobile menu (☰) opens and closes.
- [ ] The menu filters and search work.
- [ ] Store cards appear and **Directions** opens Google Maps.
- [ ] Forms: before the Web3Forms key is added, you should see the "not switched on yet" message. After adding it, send a test from each form and check your inbox, including the spam folder.
- [ ] A made-up address such as `/xyz` shows the 404 page.

---

## Part C: Connect your GoDaddy domain

You'll move the domain's **DNS** to Cloudflare. That gives you free HTTPS, Cloudflare's CDN and easy setup. The domain stays **registered and renewed at GoDaddy**.

### ⚠️ Before you start: protect your email
If your domain is used for email (Google Workspace, Microsoft 365, GoDaddy email, Zoho and so on), its email works through DNS records. If those records go missing, **email stops working**.

1. Log in to GoDaddy → **My Products** → next to your domain, click **DNS** (or **Manage DNS**).
2. **Take screenshots of, or write down, every record**, especially:
   - **MX** records (mail servers)
   - **TXT** records (SPF such as `v=spf1 ...`, DKIM, DMARC `_dmarc`, Google or Microsoft verification)
   - **CNAME** records such as `autodiscover`, `mail`, `email`, `selector1._domainkey`, `k1._domainkey`
   - **SRV** records, if any
3. Also check **Domain Settings → DNSSEC**. If DNSSEC is **on** at GoDaddy, **turn it off** before changing nameservers. You can enable it again later through Cloudflare.

> **happytea.co.in today (checked December 2026):** DNS is at GoDaddy (`ns09/ns10.domaincontrol.com`), and the domain **has GoDaddy email**. These records must exist in Cloudflare before you switch nameservers:
>
> | Type | Name | Value |
> |---|---|---|
> | MX | `@` | `mailstore1.secureserver.net` (keep GoDaddy's priority, usually 10) |
> | MX | `@` | `smtp.secureserver.net` (usually priority 0) |
> | TXT | `@` | `v=spf1 include:secureserver.net -all` |
>
> Also copy any `email`, `autodiscover`, `_domainconnect` or DKIM records you see in GoDaddy. Set all of them to **DNS only (grey cloud)**.
>
> The root currently points to GoDaddy-hosted addresses (`76.223.105.230`, `13.248.243.5`), and `www` is a CNAME to the root. This is a GoDaddy Website Builder site or parking page. **The new site will replace whatever is served there.** Delete those two A records and the `www` CNAME in Cloudflare (Step 8.4). If you pay for GoDaddy Website Builder, cancel it only after the new site is live.

### Step 8: Add your domain to Cloudflare
1. In the Cloudflare dashboard, click **Add a domain** (or **Add site**).
2. Enter your domain **without** `www`, that is `happytea.co.in`, and continue.
3. Choose the **Free** plan.
4. Cloudflare scans your existing DNS records. **Compare its list with your GoDaddy screenshots:**
   - Every MX, TXT, CNAME and SRV record from GoDaddy should appear. Add any missing record manually with **Add record**.
   - Mail-related records (MX targets, `mail`, `autodiscover`, DKIM CNAMEs) must be **DNS only (grey cloud)**, not Proxied (orange cloud).
   - Delete any old **A** or **CNAME** records for `@` (root) and `www` that point to GoDaddy parking or an old website. Cloudflare Pages will create the correct ones in Step 10.
5. Click **Continue**. Cloudflare shows **two nameservers**, for example `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`. Copy them exactly. Yours will be different.

### Step 9: Change nameservers at GoDaddy
1. GoDaddy → **My Products** → your domain → **Manage Domain** (or **DNS**).
2. Find **Nameservers** → **Change Nameservers**.
3. Choose **"I'll use my own nameservers"** (sometimes called **Enter my own nameservers (advanced)**).
4. Delete the existing GoDaddy nameservers and enter the **two Cloudflare nameservers**.
5. **Save** and confirm the warning. GoDaddy will say DNS is now managed elsewhere. This is expected.
6. Back in Cloudflare, click **Check nameservers now**. Activation usually takes minutes to a few hours, and can take up to 24–48 hours. Cloudflare emails you when the domain is **Active**.

### Step 10: Add the custom domain to your Pages project
After Cloudflare shows the domain as **Active**:
1. **Workers & Pages** → your `happytea` project → **Custom domains** → **Set up a custom domain**.
2. Enter `www.happytea.co.in` → **Continue** → **Activate domain**. Cloudflare creates the DNS record for you.
3. Repeat for the root domain `happytea.co.in`.
4. Each domain shows **Active** once its certificate is issued, usually within a few minutes.

**Redirect one version to the other** (recommended for SEO). This site uses `https://www.happytea.co.in` in its canonical tags.
- Go to your domain in Cloudflare → **Rules → Redirect Rules** → **Create rule** → choose the template **"Redirect from root to WWW"** (or create a rule: hostname equals `happytea.co.in` → dynamic redirect to `concat("https://www.happytea.co.in", http.request.uri.path)`, status **301**, preserve query string).
- If you prefer the version without `www`, do the opposite and change the address in the code (README → "Your domain").

The code already uses `https://www.happytea.co.in` everywhere, so nothing else needs changing.

### Step 11: HTTPS and DNS checks
1. Cloudflare → your domain → **SSL/TLS → Edge Certificates**:
   - **Always Use HTTPS:** On
   - **Automatic HTTPS Rewrites:** On
   - **Minimum TLS Version:** 1.2
2. **SSL/TLS → Overview:** encryption mode **Full (strict)** is recommended. Pages certificates are handled automatically.
3. Optional: **DNS → Settings → DNSSEC → Enable**. If Cloudflare asks you to add a DS record at GoDaddy, do so (GoDaddy → Domain Settings → DNSSEC).
4. **Check propagation:**
   - <https://www.whatsmydns.net>: enter your domain and choose **NS**. It should show the Cloudflare nameservers worldwide.
   - Windows Command Prompt: `nslookup -type=ns happytea.co.in` lists the Cloudflare nameservers when the change is complete.
5. **Final tests:**
   - [ ] `http://happytea.co.in` and `http://www.happytea.co.in` both end up at `https://www.happytea.co.in` with the padlock icon.
   - [ ] **Send and receive an email** on your domain address to confirm email still works.
   - [ ] Submit each form once from the live domain.
6. Submit your sitemap in **Google Search Console** (README → SEO checklist).

---

## Updating the website later
1. Edit the file, either on GitHub (open the file → ✏️ pencil icon → edit → **Commit changes**) or on your computer followed by commit and push in GitHub Desktop.
2. Cloudflare redeploys automatically. Watch progress in **Workers & Pages → happytea → Deployments**.
3. If a change ever breaks something, open **Deployments**, find the previous working deployment, and choose **Rollback**.

## Troubleshooting

| Problem | Fix |
|---|---|
| Site shows a "404 / Nothing is here yet" page | `index.html` isn't at the top level of the repository. Move the files out of any sub-folder. |
| Images missing on the live site | File names are **case-sensitive** online: `Latte.webp` and `latte.webp` are different files. |
| Custom domain stuck on "Verifying" | Wait until the domain is **Active** in Cloudflare, and make sure no old A or CNAME record for that name conflicts. |
| Email stopped working | Compare Cloudflare DNS with your GoDaddy screenshots and re-add missing MX, TXT or CNAME records as **DNS only**. |
| Form says "not switched on yet" | Add your Web3Forms access key in `assets/js/config.js`. |
| Change not visible | Wait a minute for deployment, then hard-refresh with `Ctrl+F5`. |
