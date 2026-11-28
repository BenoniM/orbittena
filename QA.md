# Orbit quality assurance

Checked on November 26, 2026 against the local preview after removing the AI Care Guide and the requested homepage supporting text.

## Passed
- 32 automated tests: all clinic routes, appointment validation, defensive text handling, language availability, and service illustrations.
- 23 content pages at 390×844, 860×709, and 1440×900: 69 page checks, all returned successfully with no horizontal overflow, broken loaded images, or browser runtime errors.
- AI Care Guide absent from all checked pages; its form and server functions removed.
- Requested supporting text absent from the homepage in all four languages; headline, imagery, and service links retained.
- Mobile menu opens, navigates to Services, and closes.
- English, Amharic, Afan Oromo, and Tigrigna selections update the page language.
- Appointment service prefill and required-field errors work. A valid local review displays the non-submission notice and sends no POST request.
- FAQ expands on mobile; an unknown URL displays the not-found page.
- Each content page includes a heading, title, description, Open Graph title/description/type, and Twitter card metadata.
- Homepage alignment visually reviewed at phone, tablet, and desktop sizes; appointment notice visually reviewed on mobile.

## Scope and limitations
Checks used the local preview and synthetic appointment details, not the published website. Browser checks used reduced motion. This is not a clinical translation review, exhaustive accessibility audit, or performance benchmark. Live appointment delivery remains unavailable until the clinic confirms a verified delivery method.

## Local-search and navigation refresh
- Repeated all 32 automated tests and 69 page checks after updating Addis Ababa and Shola Megenagna copy and metadata; no failures or runtime errors.
- Compact language dropdown switches all four languages, closes after selection, and is available directly on the phone navbar.
- Desktop navigation remains visible after scrolling; mobile navigation and appointment safeguards still pass.
- Header spacing, appointment action, and language control visually reviewed at 390px, 860px, and 1440px widths.
- Search wording targets the existing eye examination and specialist service catalog without adding unsupported clinic claims.
- Public search indexing remains blocked by the existing preview-safety policy. Opening hours, Google listing creation, canonical/sitemap setup, and medical structured data await confirmed clinic details and production approval.