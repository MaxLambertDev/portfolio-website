# Max Lambert portfolio launch checklist

## Before building

The repository does not identify the public host. Confirm the preferred HTTPS origin in the hosting account or DNS settings. Set **SITE_URL** in the build environment to the full origin, including the scheme and excluding paths, query strings and fragments. Keep local settings in the ignored `.env.local` or export the variable in your shell. When using `.env.local`, run the verifier with `node --env-file=.env.local verify.mjs` so it sees the same value as Next.

Run `npm ci`, `npm run build` and `npm test` from `web-app` with the same environment. The static site is in `out/`. A change to the domain requires a new build.

- With SITE_URL configured, the build emits the canonical, absolute social image and profile URLs, a single homepage entry in `/sitemap.xml` and a sitemap directive in `/robots.txt`. Section anchors share the homepage canonical.
- Without SITE_URL the build omits host-specific metadata and leaves the sitemap empty. Set it before launch. Never submit the empty sitemap.
- Keep the public site at the domain root. Use the host’s permanent redirects for HTTP, alternate hostnames and `/index.html` to the preferred HTTPS URL. Preserve paths and query strings. Serve `404.html` with HTTP 404 for unknown pages. Avoid a catch-all rewrite to the homepage.
- Enable Brotli or gzip. Cache fingerprinted `/_next/static/` assets for a year with immutable caching. Revalidate HTML, XML, robots and unversioned files when they change.

## After publishing

1. Check the homepage and social image return 200, alternate hosts redirect only once, and a missing URL returns 404. Inspect the rendered canonical and sitemap location.
2. Verify ownership in Google Search Console and Bing Webmaster Tools with the account’s DNS records. Submit the populated sitemap in both. Use URL Inspection for the homepage and monitor indexing reports.
3. Validate the deployed page in the Schema.org validator and Google Rich Results Test. Check LinkedIn Post Inspector for the social preview. The image is `public/share.png` at 1200 × 630.
4. Review real-user LCP, CLS and INP when field data becomes available. Lab scores vary with device load and cannot establish field INP. No analytics or tracking tags were present or added. Rankings and indexing are not guaranteed.
