# thiink.si

Landing site for thiink.si, the superintelligence brief. Next.js 16 (App Router, static export) +
Tailwind CSS 4. Builds to plain HTML/CSS/JS in `out/`, so it runs on any free static host.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serves out/ like GitHub Pages: http://127.0.0.1:4173/
```

To preview the GitHub Pages sub-path locally:
`PAGES_BASE_PATH=/thiink-si npm run build && PAGES_BASE_PATH=/thiink-si npm run preview`.

## Weekly content

| What | File |
| --- | --- |
| SI Clock time + five signal scores | `src/content/clock.ts` |
| Daily puzzles (rotate by visitor's local date) | `src/content/puzzles.ts` |
| Example letters on the wall | `src/content/letters.ts` |
| Nav, socials, contact email, ticker questions | `src/content/site.ts` |

## Configuration

All values are public (they ship in the browser bundle). Locally use `.env.local` (see `.env.example`);
on GitHub add them under Settings → Secrets and variables → Actions → **Variables**.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_NEWSLETTER_URL` | Newsletter provider's form endpoint. Empty: production shows "Signups open very soon". |
| `NEXT_PUBLIC_NEWSLETTER_EMAIL_FIELD` | Email field name the provider expects (default `email`). |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Optional Cloudflare Web Analytics token. Also adds the analytics paragraph to `/privacy`. |
| `NEXT_PUBLIC_SITE_URL`, `PAGES_BASE_PATH` | Set automatically by the deploy workflow. |

### Newsletter

The form posts straight from the browser to the provider; there is no backend. Kit, Buttondown and
MailerLite all have free plans (check current limits) and public form endpoints. The endpoint and field
name for each are in `.env.example`. Providers don't send CORS headers, so the site can only detect
network failures. After configuring, subscribe once with a real address and confirm it shows up.

## Deploy to GitHub Pages (free)

1. This folder is the repository root. Push it to `main` of a GitHub repository.
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Add the newsletter (and optional analytics) variables above.
4. Push to `main` or run **Deploy to GitHub Pages** from the Actions tab. The site appears at
   `https://<user>.github.io/<repo>/`.

`.github/workflows/ci.yml` lints and builds every pull request; Dependabot opens weekly dependency PRs.

### Custom domain (thiink.si)

1. Settings → Pages → Custom domain: `thiink.si`. Verifying the domain in your GitHub account settings
   prevents takeovers.
2. At the `.si` registrar, set DNS:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` for `www`: `<user>.github.io`
3. Once the DNS check passes, tick **Enforce HTTPS**.
4. Re-run the deploy workflow so canonical URLs, the sitemap and share images switch to `https://thiink.si`.

## Launch checklist

- [ ] Newsletter variables set, test signup received
- [ ] `hello@thiink.si` receives mail (free forwarding: ImprovMX or Cloudflare Email Routing), or change
      `contact` in `src/content/site.ts`
- [ ] `@thiinksi` claimed on X, Instagram, YouTube and TikTok, or removed from `site.ts`
- [ ] SI Clock values and `updated` date reviewed in `src/content/clock.ts`
- [ ] Custom domain live with HTTPS
- [ ] Sitemap (`/sitemap.xml`) submitted in Google Search Console
- [ ] Share preview checked by pasting the URL into X, LinkedIn or Slack

## Known limits

- Daily puzzle stats and letters live in the visitor's browser (localStorage). A public letters wall
  needs a database plus moderation.
- GitHub Pages can't set custom HTTP headers; the referrer policy is set with a meta tag instead.
  Cloudflare Pages (also free) serves the same `out/` folder and supports a `_headers` file if you need more.
- If you move hosts, update the "Hosting and fonts" section in `src/app/privacy/page.tsx`.
