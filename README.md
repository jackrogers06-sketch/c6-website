# C6 website

Landing page for **C6 — Intelligence Multiplied.** Built from the *C6 Website Developer Brief* (December 2026).
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · no other runtime dependencies.

## What's here

| Route | What it is |
| --- | --- |
| `/` | **Stealth** page (default): wordmark, short copy, "I'm hiring" / "I want to join" interest forms, privacy link. In `SITE_MODE=commercial` this becomes the full employer landing page. |
| `/preview` | The full commercial landing page, behind HTTP Basic Auth while in stealth. Shows unapproved sections (proof strip, founder note) with an "Awaiting approval" tag. Redirects to `/` once commercial. |
| `/talent` | Talent page and application form. Protected like `/preview` while in stealth. |
| `/privacy` | **Draft** privacy notice with visible placeholders for facts that must be confirmed. Always public. |
| `/api/enquiries/employer`, `/api/enquiries/talent` | Form endpoints. Separate pipelines. |

Landing page sections (in `src/components/sections/`): Hero → Credibility (+ proof strip) → Solutions (`#solutions`) → Why C6 + How it works (`#approach`) → Who we serve → Our story 1996/2026 + founder note (`#story`) → Employer enquiry (`#contact`). Each section is standalone so later pages (`/solutions`, `/about`, `/why-sri-lanka`, `/insights`, `/case-studies`) can reuse them. No empty pages have been created.

All public copy lives in `src/content/copy.ts`. Brand tokens are in `src/app/globals.css` (`@theme`).

## Run locally

```bash
npm install
cp .env.example .env.local      # then edit: e.g. FORMS_MOCK=true, PREVIEW_USERNAME/PASSWORD
npm run dev                     # http://localhost:3000
```

* `npm test` — unit and API tests (validation, spam/rate limiting, pipeline separation, config rules).
* `npm run lint` — type check.
* `npm run build && npm start` — production build.

Pages are built statically, so **changing an environment variable needs a rebuild/redeploy**.

## Environment variables

See `.env.example` for the full annotated list. Summary:

| Variable | Purpose |
| --- | --- |
| `SITE_MODE` | `stealth` (default) or `commercial`. |
| `SITE_URL` | Final domain. Until set (and commercial), the site is `noindex` and has no canonical URL or sitemap entries. |
| `PREVIEW_USERNAME` / `PREVIEW_PASSWORD` | Basic Auth for `/preview` and `/talent` in stealth. If unset, those routes 404. |
| `APPROVED_PROOF_STRIP`, `APPROVED_FOUNDER_NOTE`, `APPROVED_DELIVERY` | Set `true` once approved for the live site. On a Vercel preview deployment these items always show, tagged "Awaiting approval". |
| `PREVIEW_DEPLOYMENT` | `true` makes any host behave like a Vercel preview deployment (commercial, drafts visible, noindex). |
| `FORMS_MOCK` | `true` accepts submissions and logs only field names (for testing). Never in production. |
| `EMPLOYER_WEBHOOK_URL`, `TALENT_WEBHOOK_URL`, `WEBHOOK_SECRET` | Where submissions go (HTTPS only). Secret sent as `Authorization: Bearer …`. |
| `BOOKING_URL` | Scheduling link shown after a successful employer enquiry. Hidden if empty. |
| `CONTACT_EMAIL`, `LEGAL_ENTITY_NAME`, `LEGAL_ENTITY_DETAILS` | Footer / privacy details. Nothing is invented when empty. |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container. Loaded only after the visitor accepts the cookie banner. |

## Forms and integrations

* Each form validates in the browser and again on the server (`src/lib/validation.ts`). Success is only shown after the server accepts.
* Spam protection: hidden honeypot field, minimum fill time, same-origin check, body size limit and a per-IP rate limit (5 per 10 min per pipeline).
* **Integration status per pipeline**: webhook URL set → *live*; else `FORMS_MOCK=true` → *mock*; else → *blocked* (form is disabled with an "opens soon" notice and the API returns 503).
* Payload sent to the webhook: `{ pipeline, submittedAt, kind, …fields, utm }`. `kind` is `enquiry`, `application` or `interest` (stealth form).
* **Connecting a CRM**: any HTTPS endpoint that accepts JSON works, e.g. a HubSpot/Pipedrive/Airtable automation via Zapier or Make "catch hook", or your own function writing to a database. Point the employer and talent URLs at different destinations/pipelines and check the secret header.
* The rate limiter is in memory. On serverless or multi-instance hosting, replace `src/lib/rateLimit.ts` with a shared store (e.g. Redis/Upstash) or put the forms behind your host's WAF/bot protection (e.g. Cloudflare Turnstile).

## Analytics

`src/lib/analytics.ts` pushes these events to `dataLayer` only after consent: `employer_cta_click`, `employer_enquiry_submitted`, `booking_click`, `talent_cta_click`, `talent_application_submitted`, `interest_registered`. Event properties never contain personal data. UTM parameters are kept in session storage and sent **with the form submission to the CRM**, not to analytics.

## Deploy

Step-by-step launch guide for Vercel with a GoDaddy domain: see **DEPLOY.md**.

Any Node host that runs Next.js works (company-owned account on Vercel, Netlify, Render, AWS Amplify, a container, etc.):

1. Create the project from this repository under the company's own account.
2. Set the environment variables (start with `SITE_MODE=stealth`, preview credentials, and leave webhooks empty until the CRM is ready).
3. Build command `npm run build`, start command `npm start` (or the host's Next.js preset).
4. Add the domain, then set `SITE_URL` and redeploy.
5. When everything in *Launch blockers* is cleared: `SITE_MODE=commercial`, `FORMS_MOCK=false`, approvals set, redeploy.

## Launch blockers

These need decisions or assets from C6 before going commercial:

- [x] **Logo**: final square C6 mark. Done: logo supplied Dec 2026, rebuilt as SVG in `C6Mark.tsx`; accent `#8FF903` sampled from it.
- [ ] **Domain** and `SITE_URL`.
- [ ] **Hosting account** owned by the company.
- [ ] **CRM / database** destinations for employer and talent (two webhooks) + secret.
- [ ] **Booking URL** for discovery calls.
- [ ] **Privacy notice**: legal entity, contact, lawful bases, processors, international transfers, retention, rights wording (UK GDPR / Sri Lanka PDPA). Every `[…]` placeholder on `/privacy` must go.
- [ ] **Legal entity details and contact email** for the footer.
- [ ] **Entr Tech link** (approved URL).
- [ ] **Approve** the proof strip wording and the founder note (and Jack's name on it).
- [ ] **Hiring claims** from the updated page design: shortlist days, typical time to start, and the replacement promise (or remove that line). Set them in `claims` in `src/content/copy.ts`; until then they show as highlighted `[X]` placeholders.
- [ ] **Confirm the support promises** (mentors on call, community, contracts handled) describe services C6 actually provides at launch.
- [ ] **Carbon theme**: the updated page design uses "Carbon, the sixth element", which the original brief ruled out. Confirm it's intended.
- [ ] **Open Graph artwork**: `src/app/opengraph-image.tsx` is a text placeholder.
- [ ] **Imagery** (optional): genuine founder photography / licensed cricket imagery for the story section.
- [ ] **Analytics**: decide whether to use GTM; cookie banner wording review.
- [ ] Production rate limiting / bot protection for the host chosen.

## Assumptions made in this first version

Marked so they can be checked:

- Stealth buttons are labelled "I'm hiring" / "I want to join" and open a short interest form (name, email, company or city) on the matching pipeline. The brief only said "employer and talent interest buttons".
- The employer enquiry lives as the `#contact` section on the homepage (no separate `/contact` page). "Our approach" anchors to Why C6 + How it works.
- Hiring timeline options and experience bands are my wording (`src/lib/validation.ts`).
- Employer enquiries require a work email (common free-mail domains are refused).
- "Register interest" for managed teams / AI workflows links to the same employer enquiry form.
- Proof strip items are worded from the brief's description; no numbers or logos were added.
