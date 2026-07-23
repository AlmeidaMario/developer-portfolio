# Deployment (AD-4 / AD-5 / AD-6)

This site is a 100% static Astro build (`dist/`) with no backend (NFR-6). It
deploys on Vercel from the GitHub repo, with an optional custom domain and an
optional cookie-free analytics script. None of this requires a paid plan.

## 1. Connect the GitHub repo to Vercel (AD-4)

The repo lives at `github.com/AlmeidaMario/developer-portfolio`. Vercel needs
an interactive login (GitHub OAuth), so this step is done from your browser,
not from this session:

1. Go to https://vercel.com/new and sign in with your GitHub account
   (AlmeidaMario).
2. Click **Import Git Repository** and select `developer-portfolio`.
3. Vercel auto-detects the **Astro** framework preset. Leave the defaults:
   - Build Command: `astro build` (or `npm run build`)
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Under **Environment Variables**, add the analytics variable from
   [section 3](#3-analytics-umami-cloud---ad-6) if you already have it, or add
   it later and redeploy.
5. Click **Deploy**. Every push to `main` redeploys production; every PR gets
   its own preview URL for free.
6. Once deployed, note the assigned `*.vercel.app` URL and update
   `src/config/site.ts` → `siteConfig.url` to match it (or to the custom
   domain from section 2, once that's live). This value feeds the canonical
   URL and Open Graph tags (NFR-3), so it must be correct in production.

## 2. Custom domain DNS (AD-5)

No domain has been purchased yet — this section is the reference for when
one is. Skip it until then; the site works fine on the `*.vercel.app` URL in
the meantime.

Once you own a domain (e.g. `example.com`):

1. In the Vercel project, go to **Settings → Domains** and enter the domain.
2. Vercel will show the exact records to add. In general, for the apex
   domain plus `www`:

   | Type  | Host/Name | Value                  |
   |-------|-----------|------------------------|
   | A     | `@`       | `76.76.21.21`          |
   | CNAME | `www`     | `cname.vercel-dns.com` |

   Add those two records at your domain registrar/DNS provider (not in this
   repo — DNS is managed outside of Git). Pick one of the two hosts (apex or
   `www`) as the canonical one in Vercel's domain settings; Vercel will
   redirect the other to it automatically.
3. DNS propagation can take a few minutes up to ~48 hours. Vercel shows a
   "Valid Configuration" check once the records resolve, and issues a free
   SSL certificate automatically — no manual cert steps.
4. Once the domain is live, update `siteConfig.url` in
   `src/config/site.ts` to the final `https://your-domain` and redeploy
   (push to `main`).

## 3. Analytics: Umami Cloud (AD-6)

Cookie-free, no personal data collected, no cookie-consent banner required.
The script only loads when `PUBLIC_UMAMI_WEBSITE_ID` is set — see
`src/components/Analytics.astro`. It is unset by default, so it currently
does nothing.

1. Create a free account at https://cloud.umami.is (free tier: 2,500 events/
   month, enough for a personal portfolio).
2. Add a website in the Umami dashboard using the production domain (the
   `*.vercel.app` URL, or the custom domain once configured).
3. Copy the **Website ID** it generates.
4. In the Vercel project: **Settings → Environment Variables** → add
   `PUBLIC_UMAMI_WEBSITE_ID` with that value (apply to Production, and
   Preview if you want preview deploys tracked too).
5. Redeploy (or trigger one from **Deployments → Redeploy**) so the build
   picks up the new env var.
6. For local testing, copy `.env.example` to `.env` and set the same value.

If you'd rather self-host Umami instead of using Umami Cloud, also set
`PUBLIC_UMAMI_SCRIPT_URL` to your instance's `script.js` URL — everything
else works the same way.

## Checklist

- [ ] Vercel project created and connected to `AlmeidaMario/developer-portfolio`
- [ ] First deploy succeeds, `*.vercel.app` URL noted
- [ ] `siteConfig.url` updated to match the live URL
- [ ] Custom domain purchased and DNS records added (when applicable)
- [ ] Umami website created and `PUBLIC_UMAMI_WEBSITE_ID` set in Vercel
