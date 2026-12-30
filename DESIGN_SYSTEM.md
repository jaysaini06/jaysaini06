# Design system

The hero pairs a mathematical trefoil with a three-line headline. The mesh represents the code behind the image. The pointer and asterisk mark product interaction and creative exploration. Regenerate public/knot.svg with node scripts/sculpture.mjs after changing its projection.

## Foundations

Use the custom properties in src/app/globals.css. Cream #F7F4EF and ink #14141C carry body copy. Orange #FF683B marks actions and punctuation. The large italic word uses deeper #D84417 for contrast. Lilac #B28AFF and lime #D7FF52 distinguish graphic layers.

Space Grotesk sets headings, Inter sets prose, and JetBrains Mono sets labels. Fontsource serves these locally. Georgia provides the italic accent with a serif fallback.

## Composition and interaction

The outer wrapper uses 88% width up to 1536px. Section padding follows --space. Use --line for separators and --shadow for raised actions. The grid collapses at 740px and discipline columns stack at 950px. Preserve natural reading order when stacking.

Use CTA for internal actions, Tags for short lists, and Card for projects. Keep keyboard focus visible and actions available without hover. The --ease transition controls hover feedback. Motion reveals run once. Reduced motion disables CSS movement, magnetic translation, pointer rotation and scroll reveals.

## V2 visual language

src/app/v2.css layers the editorial compositions over the shared foundations. Figures.tsx holds the wire mesh, project artwork, illustrative studies and reusable process diagram. Editorial.tsx combines them with verified role and education content.

Use orange for executable steps, lilac for product planning and lime for exploratory curves. The figures are keyboard-operated toggles. Keep their explanations outside the controls. Emphasis reorders the feature, adds a contextual link and changes its border. The curve study encodes no real data.

Augment uses a green network connecting two groups through three areas of assistance. Keep the concept caption until approved product imagery replaces it. The portfolio uses a lilac monogram. Preserve the dark numbered journey, high-contrast workflow arrows and sticky chapter artwork on larger displays. Flows stack vertically on small screens. Motion is optional and the page scrolls normally.

## V3 disciplines and reading

src/app/v3.css extends both previous layers. The expanded navigation switches to a disclosure at 1030px. The education graphic connects four overlapping families of ellipses. Match the modules to charcoal with orange, lilac, orange and lime in academic order. Keep disclosures keyboard accessible and show only course groups with entries.

Use the shared provisioning workflow with three qualitative stages and no timing comparison. The shared orange timeline connects the two retail positions. Project diagrams use container-relative type so the same diagram works in gallery and case study layouts. Label inferred architecture as conceptual. The reading selector changes order while retaining both perspectives.

Writing uses a book-spine motif, restrained serif body text and optional section navigation. An empty library directs readers to education. A featured entry requires the same approval check as every other publication. Keep download names explicit and accessible in either reading order.

## V4 academic and journal layouts

Use src/app/v4.css for academic profiles and the publication reader. The university header anchors four profiles. Desktop subgrid aligns program headings, focus, capabilities, selected courses and related links. Stack the profiles at tablet width. Show only completed courses without status labels or dots. Keep the long searchable list inside a disclosure.

The library pairs a charcoal research cover with a lilac rotating-square motif and a typographic index. Each work has one identity across the index, reader and slide edition. Use the author’s original title inside the reader. Scope titles and abstracts can differ from the body. Keep creative introductions after the work, and keep original paragraph and citation order. The 760px reading column uses serif text, a narrow progress bar and hanging references. Printing removes navigation and expands the text slides.

## V4.2 creative page

The cream masthead uses the existing display and italic styles. Copper and amber frame the concept artwork, with a visible caption. Navy and violet unify the published covers on a shared baseline. Keep the cover heights aligned and let intrinsic widths vary. The bookshelf and feature rows stack at 760px. Season 1 spans 56% of the orbital SVG width. Five square artworks share one row above 680px. Smaller screens use two columns with the last artwork centered. Hover lifts are limited to precise hover devices without reduced motion. Avoid playback symbols or interactive distribution labels. The compact home preview follows featured research and omits the thumbnail on narrow phones. Styles live in src/app/beyond.css.

## V5 refinement

The professional pages share section and row spacing tokens. Keep project artwork at matching proportions across alternating rows. Use compact technology chips for projects and plain semantic lists for skill groups. Keep each degree profile aligned with three selected courses, then offer the complete filtered library in a contrasting disclosure.

The HWC illustration keeps its dark technical flow above three illustrated steps. At small widths both sequences stack. The timeline uses the same role, date, location and disclosure patterns for each employer. Keep disclosure controls keyboard accessible and at least 44px tall.

Use prominent focus outlines on both light and dark surfaces. The slide controls accept left and right arrows when focused, announce positions and retain focus at endpoints. The journal’s metadata wraps independently from the title. All primary reading content is available without animation.

## V6 recruiter views and sharing

Keep the three-line headline and trefoil together. The introduction names disciplines and target roles. Graduation gets a separate line. At small widths omit secondary arrow icons to keep contact easy to reach.

Use the shared All, Software Engineering and Product Management buttons with aria-pressed. Preserve all disciplines and both case-study sections. Place role-specific links beneath the selector and lead with the matching approved PDF. Compact résumé menus use native details and summary. Suppress empty menus.

Use scripts/social.mjs for the six 1200 × 630 cards. Keep titles in the left column, the JS signature above and one wireframe on the right. Check the artwork at message-preview size. Use the collection image as a fallback for related pages.

## The Curiosity Universe • V7.2

The homepage uses the approved five V7 wireframes and positions. A rotating lavender surface frames JS. Orange cubes, a lavender ribbon, a coral bloom and a lime globe frame the four academic disciplines. Ten fixed targets share the original discipline connections. Hover, focus or tap to illuminate the relevant paths. Keep animation inside each target so its name and hit area remain still. A visible pause control stops decorative motion. Label text remains still and screen readers receive the full academic names.

Beyond, the Universe and the orange footer are separate sections. Keep the Universe background fixed at #101017. The local lavender glow stays behind the wireframes. Only the artwork entrance follows scroll progress through --arrival. Leave the neighboring sections’ typography and colors independent.

Use the compact four-satellite composition at 800 px and below and on portrait tablets through 1024 px. The wider composition has ten accomplishment motifs. Reserve the artwork area even while its module loads. Keep the static reduced-motion design aligned with the moving version. The earlier exploration controls belong only in the internal source archive.
