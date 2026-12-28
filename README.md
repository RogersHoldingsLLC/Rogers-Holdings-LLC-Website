# Rogers Holdings LLC Website

The public website for Rogers Holdings LLC. The site positions Rogers Holdings as a business optimization partner for small and growing service businesses.

## Authoritative homepage production baseline

The human-approved and production-approved homepage baseline is commit `22efc3e` (`22efc3e6866af0c1544cb27918a45dce4b3eb79c`). Preserve that baseline unless a future scope explicitly authorizes a change. The final freeze record is `docs/design-source/HOMEPAGE_FINAL_PRODUCTION_BASELINE_22EFC3E.md`.

## Architecture

The production site is intentionally framework-free and is hosted through GitHub Pages.

- `index.html` contains the homepage content, metadata, and structured data.
- `business-snapshot/index.html` contains the client-facing intake experience.
- `privacy/index.html` contains the privacy policy used by the intake form.
- `assets/css/site.css` contains the shared responsive design system.
- `assets/js/site.js` contains lightweight navigation and analytics behavior.
- `CNAME` preserves the `rogersholdingsllc.com` custom domain.
- `robots.txt`, `sitemap.xml`, and the Google verification file support search visibility.

## Local preview

From the repository root, start any static file server. For example:

```sh
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Protected integrations

- Google Analytics measurement ID: `G-MK4TVD3CYT`
- Google Search Console verification: `google914083dd95ef8b05.html`
- Production domain: `rogersholdingsllc.com`

Do not remove or replace these integrations during routine design work.

## Phase 1 relaunch

The Phase 1 homepage organizes the company's services beneath Business Optimization and includes:

- Problem recognition and business assessment positioning
- Assess, Prioritize, Improve methodology
- Five-step optimization process
- Outcome-oriented service categories
- Internal Business Optimization Platform introduction
- Eastland First Church of God case study
- Family-owned company positioning and direct contact paths

Homepage assessment CTAs lead to the Business Snapshot intake page.

## Naming standard v1.0

Production-facing language uses these customer journey terms:

`Free Business Snapshot` → `Executive Brief` → `Discovery Conversation` →
`Digital Business Assessment` → `Improvement Plan` →
`Implementation Services` → `Ongoing Optimization`

`Business Snapshot` is the product name. `Free Business Snapshot` and
`Get Your Free Business Snapshot` are the approved marketing offer and call to
action. `Website Audit Tool API` is internal-only and must not be presented as
the customer offer.

## Business Snapshot lead delivery

The approved production architecture uses an isolated Cloudflare Worker gateway
at the planned public custom domain `intake.rogersholdingsllc.com`. The gateway
validates the public request, enforces origin, rate-limit, honeypot, and
Turnstile controls, authenticates privately to the production receiver, and
returns a deliberately narrow public response.

The production website posts to
`https://intake.rogersholdingsllc.com/api/business-snapshot` with
`data-endpoint-configured="true"` and the approved public Turnstile site key.
The prepared-email path remains available when secure online delivery cannot be
completed, and the browser shows confirmation only after validating the narrow
production response contract.

Receiver endpoints, shared credentials, Turnstile secrets, deployment
credentials, account identifiers, and BOP configuration must remain outside
tracked website source.

### Form POST contract

The browser submits these fields:

| Field | Required | Contract |
| --- | --- | --- |
| `fullName` | Yes | Plain text, maximum 120 characters |
| `businessName` | Yes | Legitimate organization name, maximum 140 characters |
| `email` | Yes | Email address, maximum 254 characters |
| `phone` | No | Telephone number, maximum 30 characters |
| `website` | No | When provided, an absolute `http://` or `https://` URL, maximum 2048 characters |
| `primaryChallenge` | Yes | Plain text, 20–2000 characters |
| `consent` | Yes | Exact value `business-snapshot-contact-consent-v1` |
| `company` | No | Honeypot; must be empty. This is never the legitimate business name and is never stored for accepted submissions. |

An accepted public response must contain `ok: true`, `environment: production`,
the exact submitted `requestId`, and Boolean `retry`. No prospect identifier or
private receiver value is returned to the browser.

Future gateway, DNS, Turnstile, endpoint, or receiver changes require separate
production review. Rollback must preserve the current public contract and avoid
exposing receiver credentials or private response data.

## Business Snapshot release

This release preserves the Phase 1.5 homepage and adds:

- A dedicated Business Snapshot intake route
- Clear expectations about audience, review scope, deliverable, and follow-up
- Essential contact and business fields, optional phone and website, and plain-English consent
- Accessible client-side validation and honest success/error handling
- Direct email and phone paths for talking with Rogers Holdings
- A lead-form privacy policy
- Updated homepage assessment CTAs and sitemap entries

## Premium Business Snapshot experience

The premium experience branch preserves the established form contract and
delivery architecture while elevating the customer-facing Snapshot journey.
It adds executive offer positioning, mobile-first layouts, live completion
progress, polished inline validation, restrained motion, a contained submission
state, a confirmation experience with an optional review-conversation CTA, and
clearer privacy, timing, scope, and human-review reassurance.

## Internal utility security

Internal utilities must not be stored in this public GitHub Pages repository.

Owner follow-up checklist:

- Disable the existing Google Apps Script web app deployment.
- Review the connected Google Sheet for unexpected or unauthorized records.
- Move the utility to a private repository or rebuild it with authenticated Google Workspace access.
- If the tracker is retained, create a new deployment URL restricted to authorized users only.

## Phase 1.5 visual elevation

Phase 1.5 preserves the Business Optimization strategy and static architecture while refining the homepage into a more premium executive experience. The release includes:

- A stronger hero composition and more credible business-assessment interface
- Editorial diagnostic, methodology, services, case study, and company layouts
- A clearer internal Business Optimization Platform workflow visualization
- A concise “Why Rogers Holdings” principles section
- Lightweight entrance, reveal, progress, hover, navigation, and header motion
- Reduced-motion support and improved mobile navigation focus behavior

## Phase 3 homepage restructure

Phase 3 reorganizes the production homepage around the approved executive consultancy direction while preserving the Phase 2 foundation, protected metadata, analytics, and lead path. The release includes:

- A shorter, positioning-led hero with Business Snapshot as the primary action
- Editorial business-problem framing and a clearer Assess, Prioritize, Improve methodology
- A connected five-step implementation sequence
- Grouped capabilities across digital optimization, websites, Google Workspace, automation, AI, and operational consulting
- A restrained Business Optimization Platform presentation
- A stronger evidence-led Eastland case study
- Refined owner-led accountability, operating principles, final CTA, and footer sections
- Homepage-scoped responsive styling and asset versioning for reliable deployment

## Phase 3.6 material depth

Phase 3.6 preserves the approved homepage structure, content, typography, branding, and interaction model while adding a restrained CSS-only surface system. The pass differentiates warm paper, elevated light, executive dark, graphite technical, inset, and evidence surfaces; refines section rhythm, case-study framing, and the owner image; and keeps grain, gradients, shadows, and hover depth intentionally subtle and dependency-free.

## Phase 3.7 premium material art direction

Phase 3.7 strengthens the approved CSS-only material system so its archival paper, smoked graphite, executive black, brass, inset, and evidence surfaces remain visibly distinct at normal viewing distance. The pass adds controlled architectural lighting, clearer edge definition, deeper panel framing, a canonical brass treatment for primary Business Snapshot calls to action, and more deliberate Eastland and owner-image matting without changing homepage structure, copy, branding, dependencies, or interaction behavior.

## Laptop space-efficiency pass

The laptop space-efficiency pass preserves the approved Phase 3.7 visual direction while making the homepage hero content-driven and introducing a reusable responsive spacing scale for section rhythm, content relationships, panel rows, and composition gaps. It reduces unnecessary vertical space on common laptop screens without changing homepage copy, structure, typography sizes, material treatments, or mobile navigation behavior.

## Homepage compression pass 1

The first homepage compression pass consolidates recurring-friction positioning, the Assess/Prioritize/Improve working method, and the seven-term customer journey into one composition; tightens the six capability descriptions and internal Business Optimization Platform explanation; and combines owner-led accountability with four engagement principles. The approved Hero V2.1, Eastland presentation, conversion paths, navigation, and footer remain unchanged.

## Homepage compression pass 2

The second homepage compression pass preserves the approved information architecture and copy while recomposing the post-Eastland method and capabilities areas into denser editorial systems. The method introduction and three-step framework now share one aligned composition with a connected customer journey, while the six capabilities form a compact grouped matrix with responsive paired cards on mobile.

## Homepage repetition cleanup and visual differentiation

The repetition cleanup assigns each recurring idea to one clear section, turns the client journey into a responsive roadmap/stepper, distinguishes the continuous Assess–Prioritize–Improve method from that journey, groups six needs into three outcome bands, keeps founder accountability visually connected to the portrait, and tightens the final conversion section. The approved Hero V2.1, Eastland presentation, Business Snapshot experience, workflow visual, navigation, footer, metadata, analytics, and production integrations remain unchanged.

## Desktop owner presentation

The desktop owner section gives the framed landscape image greater presence in its left column and aligns it with the main headline, while preserving the approved presentation at tablet and mobile widths.

## Executive visual design system

The executive visual system turns the approved Executive Materials scene into a reusable component for reports, assessments, plans, process maps, dashboards, strategy sessions, and automation workspaces. Shared framing, material variants, responsive aspect ratios, captions, restrained elevation, reveal behavior, optional slow parallax, and reduced-motion support are documented in `docs/EXECUTIVE_VISUAL_SYSTEM.md`.

## Homepage premium trust and conversion refinement

This refinement preserves the approved homepage visual system while improving mobile navigation reliability, Business Snapshot clarity, methodology rhythm, capability grouping, platform positioning, and featured-project specificity. It also replaces the large executive-materials download with responsive AVIF, WebP, and JPEG sources while retaining lazy loading and fixed image dimensions.

## Business Snapshot hero reuse and conversion pass

The Business Snapshot page now reuses the approved responsive Homepage Hero V2.1 photography behind conversion-focused HTML copy, followed by a compact three-step Executive Brief process and the existing production form. The form contract, validation, consent, Turnstile, delivery behavior, analytics, navigation, footer, and metadata remain unchanged.

## Homepage conversion compression

This incremental homepage pass clarifies the hero’s business-optimization positioning and replaces the expanded customer journey with one compact Free Business Snapshot section placed before the Assess–Prioritize–Improve method. It preserves the established visual system, Eastland presentation, conversion routes, structured data, integrations, and dormant HEW source.

## Business Snapshot form clarity

This accessibility-focused copy pass clarifies required fields, email guidance, challenge guidance, and consent scope while preserving the established form structure and submission contract.

## Eastland live proof

This focused credibility pass adds an owner-authorized live-project proof block to the existing Eastland case study and replaces unsupported comparative-result language with an objective description of the current public website.

## Executive Brief sample disclosure

This focused transparency pass strengthens the visible fictional-sample disclosure for the North Point Fitness Executive Brief while preserving the approved sample, hero imagery, Snapshot offer, and page structure.

## Business Snapshot simplified experience

This focused conversion redesign gives the Business Snapshot page a compact text-first hero, one primary call to action, and a concise HTML Executive Brief summary immediately followed by the unchanged production form. It removes the duplicated document presentation and repetitive pre-form explanation while preserving the homepage sample, metadata, analytics, submission contract, success state, and public-artifact boundary.

## Homepage Executive Brief image clarity

This asset-quality pass rebuilds the existing North Point Fitness document plane from the unchanged approved PDF, preserving the homepage hero composition, crop, copy, disclosure, responsive behavior, and production filenames while improving heading, rule, and page-edge resolution and reducing image payload.

## Approved smiling founder portrait

The homepage founder portrait uses a 1040×1300 WebP derived from Brian’s
approved smiling PNG through proportional resizing and compression only.
The 97,798-byte image retains the existing frame and lazy loading, with the
homepage’s below-100-KB image limit enforced. The full-resolution supplied PNG
is preserved locally and excluded from the public build.
The digital business card now uses Brian’s separately approved smiling JPEG,
proportionally resized to 576×720 and compressed without facial edits. Its
embedded vCard photo matches the card asset; contact fields, card markup,
styles, links, and QR destination remain unchanged.

The About page uses Brian’s approved office portrait, proportionally resized
and compressed without cropping or additional retouching for the website.
Homepage and digital-card portraits are unchanged.

## Release checks

The owner-approved Our Work release adds `/our-work/` with Eastland and Missy’s case studies, a concise homepage preview retaining `#work`, and the reviewed image treatments. Its bounded scope, asset integrity and rollback baseline are recorded in [OUR_WORK_APPROVED_RELEASE.md](docs/design-source/OUR_WORK_APPROVED_RELEASE.md). Review-only evidence and original Missy source material stay outside the public build.

Before publishing a homepage change:

1. Check desktop and mobile layouts.
2. Test keyboard navigation, focus visibility, and the mobile menu.
3. Validate headings, links, image alternatives, and color contrast.
4. Confirm analytics, canonical metadata, social metadata, JSON-LD, favicons, and Search Console verification remain intact.
5. Verify email, telephone, and featured-project links.
6. Review Git status and the complete diff before committing.

## Approved customer journey refinement

The reviewed homepage brings Website Creation and Spreadsheet Repair forward, connects them to Eastland and Missy proof, removes repeated friction framing and uses direct project inquiry as the closing action. Snapshot remains optional. Mobile presents intro, approved Executive Brief image/disclosure, then CTA buttons in matching DOM order, while preserving desktop geometry. The bounded scope, unchanged terms/assets/intake, validation and rollback baseline are recorded in [CUSTOMER_JOURNEY_APPROVED_RELEASE.md](docs/design-source/CUSTOMER_JOURNEY_APPROVED_RELEASE.md).

## iPhone digital business card refinement

The card puts Save Contact and the other actions directly after the profile on phones, with larger readable labels, 56–60px action targets, a compact portrait, individually accessible contact links, and additive safe-area padding. Layouts grow naturally for text enlargement and landscape browsing. Desktop placement, approved smiling portrait, vCard bytes, contact destinations, branding, and sharing behavior are preserved.

## Vertical phone card refinement

On phones, the card now uses the available screen width with safe-area insets and a 20px content gutter, a compact branded header, and one vertical profile → contact details → full-width action sequence. Save Contact leads six stacked, readable action rows. The page scrolls naturally without a fixed-height fit or floating controls; desktop and compact landscape layouts are preserved.

## Compact phone card hierarchy

A follow-up informed by the owner’s actual Safari screenshot trims the phone header, removes the redundant phone-only card badge, reduces portrait and section spacing, and brings Save Contact immediately after the profile. Secondary actions use a compact two-column group within the vertical page. Phone action targets remain at least 52px (Save Contact 56px); description, portrait asset, contact details, URLs and vCard are unchanged.

## Phone browser toolbar clearance

The card reserves 104px plus the bottom safe-area inset after its content on phones and short landscape views. This lets the final email/phone links scroll above floating browser chrome without changing the compact layout, locking scrolling, or constraining viewport height.

## Reviewed understand-first refresh — 2026-10-26

The owner-approved refresh leads with understanding the business, presents four bounded service categories, brings real project proof forward and uses the reviewed black RH sculpture with a source-derived gold frame. Existing commercial terms and intake behavior remain intact. Scope, validation and rollback are recorded in [UNDERSTAND_FIRST_APPROVED_RELEASE_2026_10_26.md](docs/design-source/UNDERSTAND_FIRST_APPROVED_RELEASE_2026_10_26.md).

## Reviewed v10 viewer refinement

The follow-up clarifies deliverables, simplifies Snapshot navigation, puts real project stories first, separates custom workbook discussions from repair terms and replaces continuous hero motion with a short sequence that settles. Scoped responsive spacing fixes preserve the visual identity and commercial terms. See [VIEWER_REFINEMENT_V10_APPROVED_RELEASE.md](docs/design-source/VIEWER_REFINEMENT_V10_APPROVED_RELEASE.md) for scope, validation and rollback.

## Mobile composition and search foundations review

The local follow-up integrates the compact brand sculpture, founder introduction and actions in the first phone viewport, improves project hierarchy and spacing, adds the bounded fifth service SEO & Local Search Foundations, and makes the Snapshot invitation goal-first. See [MOBILE_SEARCH_LOCAL_REVIEW_2026_10_26.md](docs/design-source/MOBILE_SEARCH_LOCAL_REVIEW_2026_10_26.md) for scope, evidence, preservation checks and the publication approval gate.

## Service details, Chamber loading and Snapshot local review

The next local review stabilizes the Chamber card while its optional logo loads, makes the service list lead to scope/pricing details, adds consistent SEO explanatory copy and gives the Snapshot a clearer customer decision, input, deliverable and next step. Existing approved prices and production intake behavior remain intact. See [SERVICE_DETAILS_CHAMBER_SNAPSHOT_LOCAL_REVIEW_2026_10_27.md](docs/design-source/SERVICE_DETAILS_CHAMBER_SNAPSHOT_LOCAL_REVIEW_2026_10_27.md) for diagnosis, validation and review gates. Starting-price proposals are held separately outside public source.

## Readable Snapshot sample — local review

The next bounded review replaces the distant desk-photo sample with readable HTML from the approved fictional North Point Fitness Executive Brief, puts evidence directly after the phone benefit statement and provides a native full-sample disclosure. Services, commercial terms, other images and intake remain intact. See [READABLE_SNAPSHOT_LOCAL_REVIEW_2026_10_27.md](docs/design-source/READABLE_SNAPSHOT_LOCAL_REVIEW_2026_10_27.md) for source fidelity, actual visual checks, evidence and the publication gate.

## Snapshot PDF access — local review

The follow-up preserves the readable preview and replaces inline expansion with a clearly labeled new-tab link to the exact approved fictional PDF. See [SNAPSHOT_PDF_LINK_LOCAL_REVIEW_2026_10_27.md](docs/design-source/SNAPSHOT_PDF_LINK_LOCAL_REVIEW_2026_10_27.md) for file identity, public-artifact scope, actual browser checks and the publication gate.

## Hero hierarchy — local review

The bounded hero pass keeps all live wording verbatim, moves the service description directly below the headline, balances paragraph wrapping and keeps both 320px CTA labels on one line without shrinking their 48px targets. Headline/sculpture geometry, services, pricing and Snapshot PDF access remain intact. See [HERO_HIERARCHY_LOCAL_REVIEW_2026_10_27.md](docs/design-source/HERO_HIERARCHY_LOCAL_REVIEW_2026_10_27.md) for actual visual comparisons, validation and the publication gate.

## Premium editorial homepage — local review

The distinct review version applies a homepage-scoped editorial system: full-width headline, paired phone signature, aligned grids, alternating project evidence, numbered services and a larger Snapshot presentation. All existing information and assets stay intact. See [PREMIUM_EDITORIAL_LOCAL_REVIEW_2026_10_27.md](docs/design-source/PREMIUM_EDITORIAL_LOCAL_REVIEW_2026_10_27.md) for actual before/after comparisons, payload/accessibility checks, tradeoffs and the unexecuted preview plan.

## Snapshot analytics correction — 2026-11-08

Verification diagnostics and pre-request validation blocks now have separate events from attempted-request failures. Snapshot analytics are suppressed on preview hosts and with an explicit current-page analytics=off query. The form and delivery contract are preserved. Event definitions, verification coverage and limits are recorded in [SNAPSHOT_ANALYTICS_RELEASE_2026_11_08.md](docs/SNAPSHOT_ANALYTICS_RELEASE_2026_11_08.md).

## Homepage share image refresh — 2026-11-18

Updated only the homepage social and structured-data image references to the owner-approved charcoal/brass “Let’s make work easier.” card, using current Form / Field website and matching tracker captures. The new unique asset path avoids reusing the previous image URL; previous share assets and all other pages remain unchanged.

## SEO metadata alignment — 2026-11-18

Aligned homepage and Services search/social descriptions and structured data with the current website, spreadsheet and automation offer. Updated the homepage and Website Creation sitemap dates to their verified November 18 release. Allowed crawlers to read the existing noindex directives on both fictional /examples/ pages. No real project indexing changes, design changes, new tracking, or share-image replacements. Regression coverage checks sitemap/canonicals, headings, schema JSON and fictional-page noindex protection.

## Responsive carousel images — review candidate

Added responsive WebP variants to the existing homepage carousel, preserving original source fallbacks and eager loading. Both faces of each panel share the same source set to reuse downloads. Existing full-size WebP assets are retained where smaller than re-encoded versions. No carousel script, layout, interaction, forms, analytics or share image changes. Projected byte savings are not measured loading-time improvements.

## Hero resource discovery — review candidate

Added a single early high-priority preload for the existing hero SVG, which PageSpeed identified within the largest-contentful-paint region. The media condition skips preloading when increased contrast removes that background. No asset, design, carousel priority or behavior changed; this improves resource discovery opportunity, not a verified loading-time result.

The portfolio visual refresh keeps each example’s own design and interaction patterns. The homepage share card uses the current Form / Field website and its sample quote tracker; carousel images are captured from the released page designs.

### Portfolio walkthroughs

Our Work links to the MONOFORM and Form / Field walkthroughs on their respective project pages. Their same-origin videos are assigned only after an explicit play action; the poster and ordinary demo links do not depend on video playback. The Form / Field film shows the newer design preview, not a replacement of the older public interactive demo.

November 25, 2026: renewed portfolio captures from current public sites and example worksheets. Form / Field’s summary thumbnail and homepage share card show the newer design already visible in the public walkthrough; the case and service links that open the earlier interactive demo continue to show a matching capture of that demo. The share card’s tracker uses the public sample workbook. Missy’s approved redacted proof was retained.

### Rowdy Rally Racing portfolio addition (December 22, 2026)

Added one compact, original browser game card to the homepage and Our Apps gallery, using the existing game artwork and icon from its branded domain. The direct play link opens the existing public game. Roster Ring remains the lead feature; services, navigation, existing product cards, brand metadata, and unrelated content stay intact.

### Corporate homepage share artwork refresh (December 22, 2026)

Replaced the general homepage share preview with a 1200×630 graphite and gold graphic using the official Rogers Holdings logo and the existing brand fold. It has no project screenshots, keeps the brand and service positioning, and uses a unique asset URL in Open Graph, Twitter and structured data. Page-specific and previous portfolio preview assets stay unchanged. No visible homepage or app card changes.


### Universal corporate share metadata — candidate

The same approved December 22 1200×630 graphite-and-gold JPEG is assigned to
nine public marketing pages: Home, About, Business Snapshot, Our Apps, Our Work,
Packages, Services, Spreadsheet Repair and Website Creation. Their social image,
dimensions, alt text and existing primary-image structured data now agree.
Page titles, descriptions, canonical URLs, visible content, application-specific
and portfolio case-study previews, policy pages, and all prior image assets are
unchanged. The prior assets remain available; third-party cached previews may
continue to display previous images until recrawled.
