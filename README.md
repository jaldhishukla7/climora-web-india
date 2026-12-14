# Climora India website

Website for **Climora Engimech LLP**, Ahmedabad: https://www.climoraindia.com

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and lucide-react. Hosted on Netlify.
This is a separate project from the US site. It has no region switcher and no US content.

## Run on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build and check

```bash
npm run build      # production build
npx tsc --noEmit   # type check
npm start          # serve the production build locally
```

The enquiry form only sends on Netlify. Locally it shows the "could not be sent" message, which is expected.

## Where to edit things

| What | File |
| --- | --- |
| Phone numbers, WhatsApp, address, map, email, GSTIN, site URL | `lib/site-config.ts` |
| HVAC and biogas products (text, features, specs, images) | `lib/products-data.ts` |
| ClinoX categories, materials, FAQ | `lib/clinox-data.ts` |
| Industries, Why Climora, How it works, Sustainability, states list | `lib/content.ts` |
| Colours and fonts | `app/globals.css` |
| Images | `public/images/` (WebP) |

**Email and GSTIN.** They are set to `{{EMAIL}}` and `{{GSTIN}}`. While a value is still a placeholder, the website hides that line. Replace it with the real value and the line appears in the footer, contact page, about page and privacy notice. "GST invoice" text is not shown anywhere yet; add it only once the GSTIN is filled in.

**Adding a product.** Add an entry to `products` in `lib/products-data.ts` and put a WebP image in `public/images/products/`. The product page, sitemap, footer and form list update by themselves. Store airflow in the unit your data sheet uses (`{ cfm: [...] }` or `{ m3h: [...] }`). The site shows m³/h first with CFM in brackets, using Indian digit grouping.

**Enquiry form fields.** If you add or rename a field in `components/enquiry-form.tsx`, make the same change in `public/__forms.html`. The names must match exactly, or Netlify will drop that field.

## Deploy to Netlify (new site)

1. Push this folder to a **new** Git repository (e.g. `climora-india-web`).
2. In Netlify: **Add new site → Import an existing project**, and pick the repository.
3. Netlify reads `netlify.toml` (build `npm run build`, Node 22). It adds the Next.js runtime automatically. Click **Deploy**.

## Turn on form detection and email alerts

1. Netlify → your site → **Forms** → **Enable form detection**.
2. Run a new deploy (**Deploys → Trigger deploy → Deploy site**). Netlify registers the form named `india-enquiry` from `public/__forms.html`.
3. Send a test enquiry from the live site. It should appear under **Forms → india-enquiry**.
4. Email alerts: **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**. Choose the `india-enquiry` form and enter the team email.
5. Spam: the form has a honeypot field (`bot-field`). Netlify also runs its own spam filter. Check **Forms → Spam submissions** now and then.

## Connect climoraindia.com (www as primary)

1. Netlify → **Domain management → Add a domain** → enter `www.climoraindia.com`.
2. Also add `climoraindia.com`. Set **www.climoraindia.com** as the **primary domain**. Netlify then redirects the bare domain to www.
3. At your domain registrar, either:
   - switch the nameservers to the Netlify DNS servers shown, **or**
   - add a `CNAME` record for `www` pointing to `<your-site>.netlify.app`, plus an `A` record for `@` (the bare domain) pointing to Netlify's load balancer IP shown in the Netlify dashboard.
4. Wait for DNS to update, then click **Verify** and **Provision certificate** (HTTPS, free).
5. `SITE_URL` in `lib/site-config.ts` is already `https://www.climoraindia.com`. Canonical URLs, the sitemap and structured data all use it.

## Project structure

```
app/            pages, layout, sitemap, robots, 404
components/     header, footer, mobile action bar, form, cards
lib/            company details, product data, ClinoX data, page text
public/         images, icons, __forms.html (Netlify form definition)
scripts/        one-off image conversion script (not part of the build)
```

## Fonts and images

- Font: Inter (variable, Latin), self-hosted in `app/fonts/` via `next/font/local`. Licence: `app/fonts/Inter-OFL.txt`.
- Images were copied from the US repo and converted to WebP with `scripts/prepare-images.py`. The logo was cropped from the US logo file.
