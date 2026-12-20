# Putting the C6 site live (Vercel + GoDaddy domain)

The site is a Next.js app with server features (form endpoints and the
password-protected preview), so it needs a Node.js host. These steps use
Vercel, the company behind Next.js. GoDaddy keeps the domain; only its DNS
records change.

Launch in **stealth mode**: the public sees only the "Currently building"
holding page. The full site stays behind a password at `/preview`.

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
   | `SITE_MODE` | `stealth` |
   | `PREVIEW_USERNAME` | a username for the private preview |
   | `PREVIEW_PASSWORD` | a long random password |
   | `FORMS_MOCK` | `false` |

   Leave the webhook, booking and analytics variables empty for now. With no
   webhook set, the interest forms show "Registration opens soon" and collect
   nothing, which is correct until the privacy notice and CRM are ready.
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
4. Set `SITE_URL=https://wearec6.com` (or the `www.` form if you make that the main one) in Vercel's
   environment variables and **Redeploy**.

## 4. Going fully commercial later

When the launch blockers in README.md are cleared (logo, privacy notice,
legal entity, CRM webhooks, booking link, approvals): set `SITE_MODE=commercial`,
the webhook variables, `BOOKING_URL`, the `APPROVED_*` flags and the footer
details, then redeploy.

## Checklist after each deploy

- [ ] `/` loads, looks right on a phone
- [ ] `/preview` asks for the password and shows the full site
- [ ] `/privacy` loads
- [ ] `https://` padlock shows on both `wearec6.com` and `www.wearec6.com`
