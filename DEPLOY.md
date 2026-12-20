# Putting the C6 site live on wearec6.com

Two routes. Both use `c6-website-upload.zip` (the code, no build files).

## Route A: GoDaddy Node.js Hosting (everything at GoDaddy)

1. In GoDaddy, buy/open **Node.js Hosting** (not the classic cPanel Web Hosting,
   which is not built to run Next.js).
2. Create an app and **upload `c6-website-upload.zip`** (or connect the GitHub
   repo if it exists). GoDaddy detects Next.js and builds it.
3. In the app's settings add the environment variables from the table in
   step 2.3 below, then redeploy.
4. **Connect domain** → pick `wearec6.com`. Because the domain is at GoDaddy,
   DNS is set for you and HTTPS is automatic.

## Route B: GitHub + Vercel, domain stays at GoDaddy


The site is a Next.js app with server features (form endpoints and the
password-protected preview), so it needs a Node.js host. These steps use
Vercel, the company behind Next.js. GoDaddy keeps the domain; only its DNS
records change.

Jack chose to launch the **full site publicly** (`SITE_MODE=commercial`),
not the stealth holding page.

## 1. Put the code on GitHub (private)

Create a private repository under the company's GitHub account and push this
folder to it (or let Claude do it once GitHub is connected).

## 2. Create the Vercel project

1. Sign up at https://vercel.com with the company email and connect GitHub.
2. **Add New → Project**, pick the repository. Framework preset: Next.js
   (detected automatically). Leave build settings as they are.
3. Under **Environment Variables** add:

   | Name | Value |
   | --- | --- |
   | `SITE_MODE` | `commercial` |
   | `SITE_URL` | `https://wearec6.com` |
   | `FORMS_MOCK` | `false` |
   | `CONTACT_EMAIL` | the public enquiries address |
   | `LEGAL_ENTITY_NAME` | the company's registered name |

   Leave the webhook, booking and analytics variables empty until the CRM is
   ready. With no webhook set, the enquiry and application forms show "opens
   soon" and collect nothing; the contact email in the footer is the way in.
   Unconfirmed figures (shortlist days, weeks to start, replacement promise)
   are hidden automatically on the live site until set in `src/content/copy.ts`.
   The founder note only shows once `APPROVED_FOUNDER_NOTE=true`.
4. Click **Deploy**. You get a `*.vercel.app` address to check first.

## 3. Connect the GoDaddy domain

1. In Vercel: **Project → Settings → Domains → Add** your domain, e.g.
   `wearec6.com`, and also `www.wearec6.com` (Vercel offers to redirect one to
   the other).
2. Vercel then shows the DNS records it wants. In GoDaddy: **My Products →
   Domains → wearec6.com → DNS → DNS Records**:
   - Edit the **A** record with Name `@` to the value Vercel shows (usually
     `76.76.21.21`). Delete any other A record for `@` (for example GoDaddy's
     "Parked" record or a forwarding rule).
   - Edit or add a **CNAME** with Name `www` to the value Vercel shows
     (usually `cname.vercel-dns.com`).
   - Leave MX/TXT records for email alone.
3. Wait until Vercel shows the domain as **Valid Configuration** (minutes, up to
   a few hours). HTTPS is issued automatically.
4. If you make `www.wearec6.com` the main address instead, change `SITE_URL`
   to match and **Redeploy**.

## 4. Turning on the forms later

When the CRM and privacy notice are ready: set `EMPLOYER_WEBHOOK_URL`,
`TALENT_WEBHOOK_URL`, `WEBHOOK_SECRET` and `BOOKING_URL`, then redeploy.

## Checklist after each deploy

- [ ] `/` shows the full site and looks right on a phone
- [ ] No `[X]` placeholders anywhere on the page
- [ ] `/privacy` loads
- [ ] `https://` padlock shows on both `wearec6.com` and `www.wearec6.com`
