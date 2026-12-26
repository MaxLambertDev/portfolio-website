# Max Lambert portfolio

Next.js App Router, TypeScript and npm. The site exports static files to `out/` and loads Geist and Geist Mono locally.

Run `npm ci` and `npm run dev` in this directory for the development server. Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm test` for verification. The test reads the completed export. Use a static file server for production previews. Next start requires server output.

See [SEO setup](SEO_SETUP.md) for the build-time domain, redirects and launch checks.

- Edit projects, profiles, skills and awards in `app/content.ts`.
- Update rotations in `app/components/Experience.tsx`, interactive content in `app/components/Motion.tsx`, and the homepage in `app/page.tsx`.
- The inline server illustration in `app/components/Infrastructure.tsx` supplies SVG definitions for both the hero and career timeline.
- Keep the profile data in `app/site.ts` and the social preview in sync with role changes.
