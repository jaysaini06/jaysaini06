# Jay Saini portfolio · V6

Use npm from the repository root. Tested with Node 26. Run npm ci and npm run dev, then open http://localhost:3000. The local production preview uses http://127.0.0.1:3225.

## V5 maintenance

The HWC feature shares qualitative stages between Home and Experience. Keep the efficiency figure and setup durations confined to the SWE résumé. The browser suite checks public text, metadata and the two emphasis views. Each program highlights three completed courses. Select these with the featured field in the server-only coursework records.

Global typefaces use the existing Fontsource assets through Next local font loading. Professional layout refinements live in src/app/refinements.css. Keep Beyond artwork dimensions, loading and privacy controls intact.

## Beyond the Résumé

Visit /beyond or follow the preview after featured research on the homepage. Edit src/content/creative.ts to add books, novels or completed podcasts. Supply artwork paths, original dimensions and descriptive alt text. Store only approved images in public/creative. The first upcoming novel supplies the homepage artwork. Update the short introduction in src/components/BeyondPreview.tsx when changing the featured work.

The bookshelf uses the retailer URLs on each record. Podcast distribution is historical text only. Keep the season count separate from the ordered releases array in src/content/creative.ts. The first release is the hero. The five approved PNGs remain private. Their metadata-free WebP derivatives live in public/creative/over-totality. Keep square aspect ratios and supply actual image dimensions for Next Image. The browser checks compare retailer destinations with the supplied list without following the links. Update test fixtures when adding approved work.

## Editing the site

- src/content/profile.ts holds public contact links, experience, skills and projects. The first project and first role drive the home features. Keep the two Best Buy roles adjacent. Add a unique project slug, role, status, stack, summary, categories, diagram steps, engineering and product sections. Add only verified repository URLs. Set individual Augment capability statuses after review. Optional screenshots use local src, alt, width and height. The first replaces the poster. The same image shape works for profile.portrait.
- src/content/academic.ts defines the four degrees in progress and shared graduation date. The server-only src/content/coursework.ts keeps all 51 records and sends only the 42 completed courses to the browser. Mark selected rows with featured and keep course codes optional. Submission evidence alone does not establish completion.
- src/content/publications.ts defines statuses, routes, summaries and overview sections. Published editions, approved overviews and the authorized Apple academic draft enter the library. The Apple reader uses src/content/apple-report.json. Keep its original proofread download at public/publications/apple-governance.pdf separate from the generated editions. The featured report comes first. Order the next two records for the homepage. Use unique slugs and check academic links when changing them.
- src/content/editions.json is public-ready text. Each paragraph contains ordered pairs of text and italic flags. Slide text is grouped by page. Never put unapproved content in this file, even temporarily. The reader renders text nodes and estimates time at 200 words per minute. Use PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/editions.mjs to regenerate public/publications from reviewed data. Check the downloads and remove obsolete files when withdrawing an edition. A status change alone cannot protect a public asset.
- Keep originals and pending material in source-materials only. Git, Vercel and Tailwind exclude that folder and .qa. Check the document body, citations, rights, personal communications and metadata before preparing any new edition. Do not copy raw Office files into public.
- Mark coursework Completed only after confirmation and update the expected count in tests. For Eternal Stones, update the development status, target date and concept image in creative.ts and the homepage preview together. Check the Beyond schema and both pages before announcing publication.

## Résumé approval

Git builds include the two approved PDFs in approved-resumes/ and their SHA-256 digests in src/content/documents.ts. No résumé environment variables are required. Keep originals and candidates in ignored source-materials/ and never copy them into public. Files committed to Git can remain in repository history.

Before replacement, check rendered pages, text, annotations and metadata and obtain Jay’s approval of the exact file. Replace only the matching jay-saini-swe-resume.pdf or jay-saini-pm-resume.pdf, run shasum -a 256 on it and update that role’s digest in the same commit. Rebuild and test /resumes/swe and /resumes/pm inline and with ?download. To withdraw a copy, remove the file and its role entry, rebuild and retire old deployments.

## Verification

Run npm run lint, npm run typecheck and npm run build. Start npm start -- --hostname 127.0.0.1 --port 3225. In another terminal run

```sh
PLAYWRIGHT_BROWSERS_PATH=.qa npx playwright install chromium firefox webkit
PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/check.mjs
PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/browsers.mjs
node scripts/external.mjs
```

The smoke test assumes eight writing entries, eight publication PDFs, 42 public courses, two locally approved résumés and four project slugs. Update assertions when publishing or changing fixtures. Screenshots go to .qa.

## Future deployment

Use a Next.js Node host supporting route handlers, file tracing and custom headers. Set this directory as the project root, install with npm ci, build with npm run build and serve with npm start or the Vercel Next.js preset. Exclude .qa, source-materials, local environment files and unrelated repositories from build uploads.

Start with ENABLE_INDEXING unset on all previews. Confirm noindex headers, robots exclusion, empty sitemap, private path denials, reader downloads and approved files. Only after domain and launch approval, set SITE_URL to the bare HTTPS origin and ENABLE_INDEXING=true in production, rebuild and verify canonical URLs, absolute social images, robots.txt and all sitemap entries. Vercel previews remain excluded. Never set PORTFOLIO_ORIGIN manually. Regenerate preview cards with PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/social.mjs when titles or branding change.

## The Curiosity Universe • V7.2

The homepage concludes with a presentation-only Universe between Beyond and the contact footer. Visit http://127.0.0.1:3225/#universe or scroll from the Beyond preview. There is no separate Universe page. Review this version locally before publishing.

The active implementation lives in src/components/universe. Universe.tsx manages the artwork entrance and visibility within the independent dark section. Artwork.tsx loads near the viewport and renders the original five wireframes, connecting lines and small satellites. The bodies array defines the positions and discipline indices. Motif.tsx contains adapted V7.1 artwork. Hover, focus or tap to trace connections. Escape clears the highlight. Adjust palette, spacing and motion in universe.css. Use the four existing program names in src/content/academic.ts.

Run PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/universe.mjs with the production server running on port 3225. Captures go to .qa/threads. The test includes the retired route, bundle checks, both scroll directions, keyboard pause, reduced motion and browser restoration.

The V7 and V7.1 implementations are preserved in [the recovery archive](src/experiments/curiosity-multiverse/README.md). Keep the archive outside public assets and out of imports. It is visible to people with repository access. Confirm repository visibility before sharing the repository. Restoring the interactive lab requires a separate development checkout.
