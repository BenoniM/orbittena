# Orbit Eye Center redesign handoff

## Kopetzki reference update
- Restyled the homepage and all shared page treatments to closely match the requested reference: full-bleed blue architectural photograph, oversized typography, minimal header, fine grid dividers, numbered navigation cards, large service entries, expandable process rows, striped transitions, and editorial footer.
- Preserved Orbit branding, all existing content routes, clinic facts, and honest appointment preparation. Legal claims, law-firm identities, analytics consent, and unsupported clinic statistics were not copied. This is an Orbit adaptation, not a pixel-identical duplication of every source page or animation.
- Verified the new appearance at 1440px desktop, the user’s 860×709 viewport, and 390/320px mobile. Main inner pages were checked for mobile overflow. Service prefill, appointment errors and honest review, menu navigation, process imagery, reduced motion, and seven existing tests passed; no uncaught errors appeared.
- The Lighthouse results below describe the earlier design, not this reference update. Updated production performance has not been measured.

## Delivered
- Editorial indigo and sky-blue identity, original logo, locally optimized WebP images, self-hosted Manrope typography, and restrained lens-inspired motion.
- Homepage, About, service directory and 10 service detail pages, specialist directory and four individual profiles, gallery with accessible image viewing, Contact, FAQ, appointment preparation, privacy information, and 404.
- Keyboard-accessible mobile menu, focus return, native FAQ accordions, reduced-motion treatment, explicit image dimensions, lazy loading, and service-prefilled appointment forms.
- Unique titles, descriptions, and social metadata for each content page. Preview indexing is deliberately blocked.

## Original-site investigation
The original deployed website reproduced `F.split is not a function` and rendered an empty body. Its testimonial initials function called `.split()` on a name without checking its type. The replacement has no dependency on that unreliable testimonial feed; defensive text helpers are regression-tested and section boundaries isolate failures.
The testimonial endpoint `https://dashboard.orbittena.com/api/testimonials` returned HTTP 520 during direct verification. No approved testimonials were established, so testimonials were omitted.
The original contact form endpoint compiled to `undefinedcontact`; no usable booking endpoint was found. Original service appointment UI contained no working booking submission. No working integration was removed.

## Verified by published source, not independently confirmed
Four original portraits, names, specialty titles, service descriptions, logo, listed email, and Shola Megenagna location were preserved. Service images are original-site imagery, not independently authenticated clinic facility photographs. Generic social links, dubious partnerships/statistics, inconsistent testimonials, and placeholder resource stories/videos were omitted.

## Tests and measurements
- Seven automated tests passed: route availability, malformed testimonial values, and appointment name, phone, optional email, service choice, and preferred-date validation.
- Browser checks covered all 10 service details, all four specialist profiles, every primary content page, direct loading, service prefill, browser Back/Forward, form errors and honest non-submission, gallery open/close, FAQ expansion, mobile navigation and focus return, reduced motion, 404, missing hero image, and loading all original assets.
- No uncaught browser errors in the tested flows. No horizontal scrolling at 320, 390, 768, or 1920px before text enlargement.
- Personal form data was absent from URLs and browser storage. Framework storage exists; the test specifically checked absence of entered personal information, not absence of all storage.
- Lighthouse mobile simulation on localhost:8080, Chromium headless, default simulated mobile throttling, November 26, 2026: **Performance 65; Accessibility 100; Best Practices 100; SEO 66; FCP 1.5s; LCP 5.8s; CLS 0; TBT 550ms.** This is the development server, not a published optimized build. The performance target is not achieved or claimed. SEO is intentionally reduced by preview noindex/crawl blocking. Production testing is still required; Lighthouse is not a complete WCAG audit.
- 200% CSS zoom revealed very narrow effective layouts. Additional intrinsic-width and wrapping safeguards were added. Direct 200% text enlargement was checked at 320, 768, and 1440px, with a tablet navigation wrap adjustment; full manual screen-reader and enlarged-text certification remains outside this verification.

## Required before enabling real requests or production indexing
1. Confirm the clinic appointment phone number and opening hours. The original `+251 911 123 456` appears to be a placeholder and is deliberately not exposed as a call-to-book number.
2. Supply a verified request-delivery endpoint and clinic recipient, or approved booking integration. The current form only validates and reviews details, explicitly says nothing was sent, and links to the published clinic email. There is no simulated success, confirmed scheduling, or personal-information persistence.
3. Confirm the exact building/directions and the listed email. Map links are search links, not an asserted precise map pin.
4. Resolve contradictory surgical-location information and approve service/medical copy, specialist biographies/credentials, and facility photo authenticity.
5. Approve a clinic privacy policy, request retention rules, and approved resources/social profiles.
6. Confirm the production domain before canonical URLs, production sitemap, clinic structured data, and search indexing are enabled.

No app was published during this request.
