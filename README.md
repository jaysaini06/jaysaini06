# Jay Saini portfolio · V5

Use npm from the repository root. Tested with Node 26. Run npm ci and npm run dev, then open http://localhost:3000. The local production preview uses http://127.0.0.1:3224.

## V5 maintenance

The HWC feature shares qualitative stages between Home and Experience. Keep the efficiency figure and setup durations confined to the résumés. The browser suite checks public text, metadata and the two emphasis views. Each program highlights three completed courses. Select these with the featured field in the server-only coursework records.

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
- Add only public, sanitized PDFs to public/documents. The exact résumé names are jay-saini-swe-resume.pdf and jay-saini-pm-resume.pdf. Replace files in place and rebuild. src/content/documents.ts checks filenames and PDF markers, not document validity or privacy. Available résumés appear before the footer. Preferences apply during client navigation and reset on reload.

## Verification

Run npm run lint, npm run typecheck and npm run build. Start npm start -- --hostname 127.0.0.1 --port 3224. In another terminal run

```sh
PLAYWRIGHT_BROWSERS_PATH=.qa npx playwright install chromium --only-shell
PLAYWRIGHT_BROWSERS_PATH=.qa node scripts/check.mjs
```

The smoke test assumes eight writing entries, eight publication PDFs, 42 public courses, no résumés and four project slugs. Update assertions when publishing or changing fixtures. Screenshots go to .qa.

## Future deployment

After approval, configure the repository root as a Next.js project in Vercel. Set SITE_URL to the confirmed HTTPS origin before building. Without it, the sitemap omits URLs. Verify the preview, downloads, external links and indexing configuration before releasing.
