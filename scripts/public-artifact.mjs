import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPOSITORY_ROOT = fs.realpathSync(fileURLToPath(new URL('../', import.meta.url)));
export const OUTPUT_ROOT = path.join(REPOSITORY_ROOT, '_site');
export const PRODUCTION_ORIGIN = 'https://rogersholdingsllc.com';

const MONOFORM = JSON.parse(fs.readFileSync(new URL('./monoform-demo-104.json', import.meta.url), 'utf8')).map(({file}) => 'our-work/monoform/demo/'+file);

export const PUBLIC_MANIFEST = Object.freeze([
  // Unlisted branded handoffs: public covers, no private records.
  'preview/done-today/index.html',
  'preview/done-today/share.jpg',
  'preview/done-today/done-today-logo.jpg',
  'preview/done-today/get-a-quote/index.html',
  'preview/done-today/indoor-work.jpg',
  'preview/done-today/moving-furniture.jpg',
  'preview/done-today/our-work/index.html',
  'preview/done-today/outdoor-work-480.jpg',
  'preview/done-today/outdoor-work-640.jpg',
  'preview/done-today/outdoor-work.jpg',
  'preview/done-today/quote.js',
  'preview/done-today/site.css',
  'preview/done-today/tim-puckett.jpg',
  'preview/done-today/yard-cleanup.jpg',
  'preview/done-today-job-desk/index.html',
  'preview/done-today-job-desk/share.jpg',
  // Owner-authorized unlisted Pix design preview; keep out of navigation and sitemap.
  'preview/pix-on-preston/dress-shoes.jpg',
  'preview/pix-on-preston/fascinators.jpg',
  'preview/pix-on-preston/feathered-look.jpg',
  'preview/pix-on-preston/hat-try-on.jpg',
  'preview/pix-on-preston/index.html',
  'preview/pix-on-preston/carol-hampton.jpg',
  'preview/pix-on-preston-k6m4/index.html',
  'preview/pix-on-preston/shop-display.jpg',
  'preview/pix-on-preston/soft-pink.jpg',
  'preview/pix-on-preston/statement-brim.jpg',
  'preview/pix-on-preston/storefront.jpg',
  // Our Apps public beta showcase (sample screenshots only).
  'our-apps/index.html',
  'assets/css/our-apps.css',
  'assets/images/our-apps/check-premium.jpg',
  'assets/images/our-apps/lso-mobile-showcase.svg',
  'assets/images/our-apps/pray-awhile-icon.png',
  'assets/images/our-apps/pray-awhile-share.webp',
  'assets/images/our-apps/roster-ring-icon.svg',
  'assets/images/our-apps/roster-ring-laptop-top.jpg',
  'assets/images/our-apps/roster-ring-phone-screen.jpg',
  'assets/images/our-apps/roster-ring-share.jpg',
  'assets/images/our-apps/shelf-premium.jpg',
  'assets/images/our-apps/check-icon.png',
  'assets/images/our-apps/check-screen.jpg',
  'assets/images/our-apps/shelf-icon.png',
  'assets/images/our-apps/shelf-screen.jpg',
  // Approved v68 visual release: explicit public assets/routes only.
  'about/index.html',
  'assets/css/core-brand-alignment.css',
  'assets/images/brand/rh-abstract-fold.svg',
  'assets/images/our-work/cortez-capital-concept-logo.webp',
  'assets/images/our-work/missy-logo-transparent.webp',
  'portfolio/media/arc-vessel-1280.webp',
  'portfolio/media/arc-vessel-640.webp',
  'portfolio/media/evening-light-1280.webp',
  'portfolio/media/evening-light-640.webp',
  'portfolio/media/item-clothes-1280.webp',
  'portfolio/media/item-clothes-640.webp',
  'portfolio/media/item-electronics-1280.webp',
  'portfolio/media/item-electronics-640.webp',
  'portfolio/media/item-furniture-1280.webp',
  'portfolio/media/item-furniture-640.webp',
  'portfolio/media/low-tide-bowl-1280.webp',
  'portfolio/media/low-tide-bowl-640.webp',
  'portfolio/media/morning-cup-1280.webp',
  'portfolio/media/morning-cup-640.webp',
  'portfolio/media/orchard-path-1280.webp',
  'portfolio/media/orchard-path-640.webp',
  'portfolio/media/pizza-green-1280.webp',
  'portfolio/media/pizza-green-640.webp',
  'portfolio/media/pizza-honey-1280.webp',
  'portfolio/media/pizza-honey-640.webp',
  'portfolio/media/pizza-mushroom-1280.webp',
  'portfolio/media/pizza-mushroom-640.webp',
  'portfolio/media/process-assembly-1280.webp',
  'portfolio/media/process-assembly-640.webp',
  'portfolio/media/process-prototype-1280.webp',
  'portfolio/media/process-prototype-640.webp',
  'portfolio/media/process-sheet-1280.webp',
  'portfolio/media/process-sheet-640.webp',
  'portfolio/media/proof-materials-1280.webp',
  'portfolio/media/proof-materials-640.webp',
  'portfolio/media/stem-no-02-1280.webp',
  'portfolio/media/stem-no-02-640.webp',
  'portfolio/media/still-ring-1280.webp',
  'portfolio/media/still-ring-640.webp',
  'portfolio/media/workshop-bench-1280.webp',
  'portfolio/media/workshop-bench-640.webp',
  'portfolio/projects/cortez-capital/index.html',
  'portfolio/projects/howl-and-timber/index.html',
  'portfolio/showcase/customer-follow-up.jpg',
  'portfolio/showcase/workbooks/inventory-tracker-paired.webp',
  'portfolio/showcase/workbooks/job-capacity-paired.webp',
  'portfolio/showcase/workbooks/receipt-tracker-paired.webp',
  'portfolio/showcase/workbooks/staffing-coverage-paired.webp',
  'portfolio/showcase/workbooks/form-field-compact.webp',
  'portfolio/showcase/workbooks/form-field-detail.webp',
  'portfolio/showcase/workbooks/inventory-tracker-compact.webp',
  'portfolio/showcase/workbooks/inventory-tracker-detail.webp',
  'portfolio/showcase/workbooks/job-capacity-compact.webp',
  'portfolio/showcase/workbooks/job-capacity-detail.webp',
  'portfolio/showcase/workbooks/order-fulfillment-compact.webp',
  'portfolio/showcase/workbooks/order-fulfillment-detail.webp',
  'portfolio/showcase/workbooks/receipt-tracker-compact.webp',
  'portfolio/showcase/workbooks/receipt-tracker-detail.webp',
  'portfolio/showcase/workbooks/staffing-coverage-compact.webp',
  'portfolio/showcase/workbooks/staffing-coverage-detail.webp',
  'portfolio/showcase/inventory-tracker.jpg',
  'portfolio/showcase/job-capacity.jpg',
  'portfolio/showcase/order-fulfillment.jpg',
  'portfolio/showcase/receipt-tracker.jpg',
  'portfolio/showcase/staffing-coverage.jpg',

  'CNAME',
  'portfolio/bike-repair/index.html',
  'portfolio/downloads/benchline-job-capacity.xlsx',
  'portfolio/downloads/clockwise-staffing-coverage.xlsx',
  'portfolio/downloads/form-field-quote-follow-up.xlsx',
  'portfolio/downloads/paper-trail-receipt-register.xlsx',
  'portfolio/downloads/second-shelf-inventory.xlsx',
  'portfolio/downloads/silt-ember-order-fulfillment.xlsx',
  'portfolio/captured-by-karmen-live.webp',
  'portfolio/orchard/index.html',
  'portfolio/pizzeria/hero-small.webp',
  'portfolio/pizzeria/hero.webp',
  'portfolio/pizzeria/index.html',
  'portfolio/precision-fabrication/assets/form-field.svg',
  'portfolio/precision-fabrication/assets/paper.svg',
  'portfolio/precision-fabrication/assets/photo-v23/assembly-parts.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/assembly-parts.webp',
  'portfolio/precision-fabrication/assets/photo-v23/bolted-fixture.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/bracket.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/detail.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/detail.webp',
  'portfolio/precision-fabrication/assets/photo-v23/enclosure.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/inspection.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/inspection.webp',
  'portfolio/precision-fabrication/assets/photo-v23/mill-mobile.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/mill-mobile.webp',
  'portfolio/precision-fabrication/assets/photo-v23/mill.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/mill.webp',
  'portfolio/precision-fabrication/assets/photo-v23/sheet-cut.jpg',
  'portfolio/precision-fabrication/assets/photo-v23/sheet-cut.webp',
  'portfolio/precision-fabrication/assets/photo-v24/assembly-parts-compact.avif',
  'portfolio/precision-fabrication/assets/photo-v24/assembly-parts.avif',
  'portfolio/precision-fabrication/assets/photo-v24/bolted-fixture.avif',
  'portfolio/precision-fabrication/assets/photo-v24/bracket.avif',
  'portfolio/precision-fabrication/assets/photo-v24/detail-compact.avif',
  'portfolio/precision-fabrication/assets/photo-v24/detail.avif',
  'portfolio/precision-fabrication/assets/photo-v24/enclosure.avif',
  'portfolio/precision-fabrication/assets/photo-v24/inspection-compact.avif',
  'portfolio/precision-fabrication/assets/photo-v24/inspection.avif',
  'portfolio/precision-fabrication/assets/photo-v24/mill-mobile-compact.avif',
  'portfolio/precision-fabrication/assets/photo-v24/mill-mobile.avif',
  'portfolio/precision-fabrication/assets/photo-v24/mill.avif',
  'portfolio/precision-fabrication/assets/photo-v24/sheet-cut-compact.avif',
  'portfolio/precision-fabrication/assets/photo-v24/sheet-cut.avif',
  'portfolio/precision-fabrication/assets/study-assembly.svg',
  'portfolio/precision-fabrication/assets/study-prototype.svg',
  'portfolio/precision-fabrication/assets/study-sheet.svg',
  'portfolio/precision-fabrication/assets/type/LICENSE-Apache-2.0.txt',
  'portfolio/precision-fabrication/assets/type/NOTICE.txt',
  'portfolio/precision-fabrication/assets/type/display.woff',
  'portfolio/precision-fabrication/brief/index.html',
  'portfolio/precision-fabrication/capabilities/index.html',
  'portfolio/precision-fabrication/index.html',
  'portfolio/precision-fabrication/library/index.html',
  'portfolio/precision-fabrication/site.css',
  'portfolio/precision-fabrication/site.js',
  'portfolio/precision-fabrication/tracker/index.html',
  'portfolio/print-review/index.html',
  'portfolio/projects/bike-repair/index.html',
  'portfolio/projects/captured-by-karmen/index.html',
  'portfolio/projects/customer-follow-up/index.html',
  'portfolio/projects/eastland/index.html',
  'portfolio/projects/inventory-tracker/index.html',
  'portfolio/projects/job-capacity/index.html',
  'portfolio/projects/missys-squishies/index.html',
  'portfolio/projects/orchard/index.html',
  'portfolio/projects/order-fulfillment/index.html',
  'portfolio/projects/pizzeria/index.html',
  'portfolio/projects/precision-fabrication/index.html',
  'portfolio/projects/print-review/index.html',
  'portfolio/projects/receipt-tracker/index.html',
  'portfolio/projects/repair-cafe/index.html',
  'portfolio/projects/staffing-coverage/index.html',
  'portfolio/projects/store/index.html',
  'portfolio/repair-cafe/index.html',
  'portfolio/showcase/bike.jpg',
  'portfolio/showcase/customer-follow-up.svg',
  'portfolio/showcase/eastland.webp',
  'portfolio/showcase/fabrication.jpg',
  'portfolio/showcase/inventory-tracker.svg',
  'portfolio/showcase/job-capacity.svg',
  'portfolio/showcase/missy-redacted.png',
  'portfolio/showcase/orchard.jpg',
  'portfolio/showcase/order-fulfillment.svg',
  'portfolio/showcase/pizzeria.jpg',
  'portfolio/showcase/print.jpg',
  'portfolio/showcase/receipt-tracker.svg',
  'portfolio/showcase/repair.jpg',
  'portfolio/showcase/staffing-coverage.svg',
  'portfolio/showcase/store.jpg',
  'portfolio/store/index.html',

  'assets/js/chamber-membership.js',
  'assets/images/our-work/howl-and-timber-wordmark.svg',
  'examples/demo-navigation.js',
  'examples/howl-and-timber/assets/fictional-team-1000.jpg',
  'examples/howl-and-timber/assets/husky-mountains-800.jpg',
  'examples/cortez-capital/assets/identity-640.jpg',
  'examples/howl-and-timber/index.html',
  'examples/howl-and-timber/styles.css',
  'examples/howl-and-timber/assets/wordmark.svg',
  'examples/howl-and-timber/assets/fictional-team.png',
  'examples/howl-and-timber/assets/husky-mountains.jpg',

  'assets/images/our-work/cortez-capital-concept-logo.png',
  'assets/images/our-work/captured-by-karmen-wordmark.png',
  'examples/cortez-capital/index.html',
  'examples/cortez-capital/styles.css',
  'examples/cortez-capital/script.js',
  'examples/cortez-capital/site.webmanifest',
  'examples/cortez-capital/assets/Hero_Header_optimized.jpg',
  'examples/cortez-capital/assets/Main_Logo.png',
  'examples/cortez-capital/assets/Profile_Logo.png',
  'examples/cortez-capital/assets/icons/apple-touch-icon.png',
  'examples/cortez-capital/assets/icons/favicon-32.png',
  'examples/cortez-capital/assets/icons/icon-192.png',
  'examples/cortez-capital/assets/icons/icon-512.png',

  'apple-touch-icon.png',
  'assets/css/digital-business-card.css',
  'assets/css/site.css',
  'assets/css/studio-review.css',
  'assets/css/our-work.css',
  'assets/css/website-creation.css',
  'assets/css/packages.css',
  'assets/images/brand/rogers-holdings-logo-reversed.png',
  'assets/images/brand/rogers-holdings-logo.png',
  'assets/images/digital-business-card/brian-keith-rogers.jpg',
  'assets/images/about/keith.webp',
  'assets/images/homepage/brian-smiling-portrait.webp',
  'assets/images/homepage/eastland-product-family-desktop.avif',
  'assets/images/homepage/eastland-product-family-desktop.jpg',
  'assets/images/homepage/eastland-product-family-desktop.webp',
  'assets/images/homepage/eastland-product-family-mobile.avif',
  'assets/images/homepage/eastland-product-family-mobile.jpg',
  'assets/images/homepage/eastland-product-family-mobile.webp',
  'assets/images/homepage/eastland-product-family-tablet.avif',
  'assets/images/homepage/eastland-product-family-tablet.jpg',
  'assets/images/homepage/eastland-product-family-tablet.webp',
  'assets/images/homepage/homepage-hero-v2.2-desktop.avif',
  'assets/images/homepage/homepage-hero-v2.2-desktop.jpg',
  'assets/images/homepage/homepage-hero-v2.2-desktop.webp',
  'assets/images/homepage/homepage-hero-v2.2-mobile.avif',
  'assets/images/homepage/homepage-hero-v2.2-mobile.jpg',
  'assets/images/homepage/homepage-hero-v2.2-mobile.webp',
  'assets/images/homepage/homepage-hero-v2.2-tablet.avif',
  'assets/images/homepage/homepage-hero-v2.2-tablet.jpg',
  'assets/images/homepage/homepage-hero-v2.2-tablet.webp',
  'assets/images/social/business-snapshot-share.jpg',
  'assets/images/our-work/missy-artwork-extracted.webp',
  'assets/images/our-work/howl-and-timber-website-preview.jpg',
  'assets/images/our-work/cortez-capital-website-preview.jpg',
  'assets/images/our-work/captured-by-karmen-website-preview.jpg',
  'assets/images/social/rogers-holdings-brand-share.jpg',
  'assets/images/social/website-creation-examples-share.jpg',
  'assets/images/our-work/eastland-live-home.jpg',
  'assets/images/our-work/eastland-live-mobile-services.png',
  'assets/images/our-work/eastland-live-visit.png',
  'assets/images/our-work/eastland-official-logo.jpg',
  'assets/images/our-work/missy-official-logo-extracted.png',
  'assets/images/our-work/missy-logo-transparent.png',
  'assets/images/our-work/missy-workbook-redacted.png',
  'assets/images/our-work/missy-dashboard-redacted.png',
  'assets/images/social/rogers-holdings-home-share.jpg',
  'assets/images/social/rogers-holdings-work-together-share.jpg',
  'assets/images/social/rogers-holdings-make-work-easier-share.jpg',
  'assets/images/social/rogers-holdings-eastland-website-share.jpg',
  'assets/images/social/rogers-holdings-form-field-site-and-sheet-share.jpg',
  'assets/images/social/rogers-holdings-corporate-share-20261222.jpg',
  'assets/js/digital-business-card.js',
  'assets/js/site.js',
  'assets/samples/north-point-fitness-executive-brief.pdf',
  'brand-card.jpeg',
  'brian/brian-keith-rogers.vcf',
  'brian/index.html',
  'business-snapshot/index.html',
  'docs/design-reference/founder/brian-keith-rogers-headshot-original.png',
  'email-signature/index.html',
  'favicon.ico',
  'favicon.png',
  'google914083dd95ef8b05.html',
  'index.html',
  'privacy/index.html',
  'packages/index.html',
  'our-work/index.html',
  ...MONOFORM,
  'our-work/monoform/demo/index.html',
  'our-work/monoform/demo/shop/index.html',
  'our-work/monoform/index.html',
  'assets/css/portfolio-walkthrough.css',
  'assets/css/graphite-footer.css',
  'assets/css/graphite-interiors.css',
  'assets/css/homepage-graphite.css',
  'assets/images/brand/rh-monogram-cut.svg',
  'assets/images/brand/foundry-engraving.svg',
  'assets/images/brand/graphite-slate.svg',
  'assets/images/brand/rh-surface-grain.svg',
  'assets/media/eastland-homepage-poster.webp',
  'assets/media/eastland-homepage-chapters.en.vtt',
  'assets/media/eastland-homepage-tour.mp4',
  'assets/js/portfolio-walkthrough.js',
  'assets/css/worksheet-mobile.css',
  'assets/css/worksheet-proof.css',
  'portfolio/showcase/worksheet-proof/customer-follow-up-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/customer-follow-up-app.webp',
  'portfolio/showcase/worksheet-proof/customer-follow-up-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/customer-follow-up-sheet.webp',
  'portfolio/showcase/worksheet-proof/inventory-tracker-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/inventory-tracker-app.webp',
  'portfolio/showcase/worksheet-proof/inventory-tracker-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/inventory-tracker-sheet.webp',
  'portfolio/showcase/worksheet-proof/job-capacity-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/job-capacity-app.webp',
  'portfolio/showcase/worksheet-proof/job-capacity-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/job-capacity-sheet.webp',
  'portfolio/showcase/worksheet-proof/order-fulfillment-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/order-fulfillment-app.webp',
  'portfolio/showcase/worksheet-proof/order-fulfillment-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/order-fulfillment-sheet.webp',
  'portfolio/showcase/worksheet-proof/receipt-tracker-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/receipt-tracker-app.webp',
  'portfolio/showcase/worksheet-proof/receipt-tracker-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/receipt-tracker-sheet.webp',
  'portfolio/showcase/worksheet-proof/staffing-coverage-app-mobile.webp',
  'portfolio/showcase/worksheet-proof/staffing-coverage-app.webp',
  'portfolio/showcase/worksheet-proof/staffing-coverage-sheet-mobile.webp',
  'portfolio/showcase/worksheet-proof/staffing-coverage-sheet.webp',
  'assets/js/worksheet-mobile.js',
  'assets/media/form-field-tour-v1.mp4',
  'assets/media/form-field-tour-v1.webp',
  'assets/media/monoform-tour-v1.mp4',
  'assets/media/monoform-tour-v1.webp',
  'our-work/monoform/story.css',
  'our-work/monoform/m01-silver.webp',
  'portfolio/showcase/fabrication-preview.jpg',
  'our-work/monoform/demo-r104-material.webp',
  'robots.txt',
  'sitemap.xml',
  'services/index.html',
  'spreadsheet-repair/index.html',
  'website-creation/index.html',
  'portfolio/showcase/responsive/captured-by-karmen-live-520.webp',
  'portfolio/showcase/responsive/captured-by-karmen-live-1040.webp',
  'portfolio/showcase/responsive/eastland-520.webp',
  'portfolio/showcase/responsive/store-520.webp',
  'portfolio/showcase/responsive/store-1040.webp',
  'portfolio/showcase/responsive/store-1300.webp',
  'portfolio/showcase/responsive/fabrication-520.webp',
  'portfolio/showcase/responsive/fabrication-1040.webp',
  'portfolio/showcase/responsive/fabrication-1300.webp',
  'portfolio/showcase/responsive/pizzeria-520.webp',
  'portfolio/showcase/responsive/pizzeria-1040.webp',
  'portfolio/showcase/responsive/pizzeria-1300.webp',
  'portfolio/showcase/responsive/bike-520.webp',
  'portfolio/showcase/responsive/bike-1040.webp',
  'portfolio/showcase/responsive/bike-1300.webp',
  'portfolio/showcase/responsive/orchard-520.webp',
  'portfolio/showcase/responsive/orchard-1040.webp',
  'portfolio/showcase/responsive/orchard-1300.webp',
  'portfolio/showcase/responsive/repair-520.webp',
  'portfolio/showcase/responsive/repair-1040.webp',
  'portfolio/showcase/responsive/repair-1300.webp',
  'portfolio/showcase/responsive/print-520.webp',
  'portfolio/showcase/responsive/print-1040.webp',
  'portfolio/showcase/responsive/print-1300.webp',
  'portfolio/showcase/responsive/missy-redacted-520.webp',
  'portfolio/showcase/responsive/missy-redacted-1040.webp',
  'portfolio/showcase/responsive/missy-redacted-1189.webp',
  'portfolio/showcase/responsive/inventory-tracker-520.webp',
  'portfolio/showcase/responsive/inventory-tracker-1040.webp',
  'portfolio/showcase/responsive/inventory-tracker-1300.webp',
  'portfolio/showcase/responsive/job-capacity-520.webp',
  'portfolio/showcase/responsive/job-capacity-1040.webp',
  'portfolio/showcase/responsive/job-capacity-1300.webp',
  'portfolio/showcase/responsive/receipt-tracker-520.webp',
  'portfolio/showcase/responsive/receipt-tracker-1040.webp',
  'portfolio/showcase/responsive/receipt-tracker-1300.webp',
  'portfolio/showcase/responsive/staffing-coverage-520.webp',
  'portfolio/showcase/responsive/staffing-coverage-1040.webp',
  'portfolio/showcase/responsive/staffing-coverage-1300.webp',
].sort());

const MANIFEST_SET = new Set(PUBLIC_MANIFEST);
const EXPECTED_DIRECTORIES = new Set(['']);
for (const relativePath of PUBLIC_MANIFEST) {
  const segments = relativePath.split('/');
  for (let index = 1; index < segments.length; index += 1) {
    EXPECTED_DIRECTORIES.add(segments.slice(0, index).join('/'));
  }
}

function fail(message) {
  throw new Error(`Public artifact boundary: ${message}`);
}

export function resolveInside(root, relativePath) {
  if (typeof relativePath !== 'string' || !relativePath) fail('path must be a non-empty string');
  if (relativePath.includes('\\')) fail(`backslash path is not allowed: ${relativePath}`);
  if (path.posix.isAbsolute(relativePath)) fail(`absolute path is not allowed: ${relativePath}`);
  const normalized = path.posix.normalize(relativePath);
  if (normalized !== relativePath || normalized === '..' || normalized.startsWith('../')) {
    fail(`path traversal is not allowed: ${relativePath}`);
  }
  const resolved = path.resolve(root, ...relativePath.split('/'));
  const boundary = `${path.resolve(root)}${path.sep}`;
  if (!resolved.startsWith(boundary)) fail(`path resolves outside its root: ${relativePath}`);
  return resolved;
}

function assertNoSymlinkComponents(root, relativePath) {
  let current = path.resolve(root);
  for (const segment of relativePath.split('/')) {
    current = path.join(current, segment);
    let entry;
    try {
      entry = fs.lstatSync(current);
    } catch (error) {
      if (error?.code === 'ENOENT') fail(`missing allowlisted file: ${relativePath}`);
      throw error;
    }
    if (entry.isSymbolicLink()) fail(`symbolic link is not allowed: ${relativePath}`);
  }
}

export function assertSafeRegularFile(root, relativePath) {
  const absolutePath = resolveInside(root, relativePath);
  assertNoSymlinkComponents(root, relativePath);
  const entry = fs.lstatSync(absolutePath);
  if (!entry.isFile()) fail(`allowlisted path is not a regular file: ${relativePath}`);
  if (entry.nlink !== 1) fail(`hard-linked file is not allowed: ${relativePath}`);
  const canonicalRoot = fs.realpathSync(root);
  const canonicalFile = fs.realpathSync(absolutePath);
  if (!canonicalFile.startsWith(`${canonicalRoot}${path.sep}`)) {
    fail(`file resolves outside the repository: ${relativePath}`);
  }
  return absolutePath;
}

function decodeHtmlReference(value) {
  return value.replaceAll('&amp;', '&').trim();
}

export function referenceToManifestPath(sourceRelativePath, rawReference) {
  const reference = decodeHtmlReference(rawReference);
  if (!reference || reference.startsWith('#')) return null;
  if (/^(?:mailto|tel|data|javascript):/i.test(reference)) return null;

  let url;
  try {
    const sourceUrl = new URL(sourceRelativePath, `${PRODUCTION_ORIGIN}/`);
    url = new URL(reference, sourceUrl);
  } catch {
    fail(`invalid reference in ${sourceRelativePath}: ${rawReference}`);
  }
  if (url.origin !== PRODUCTION_ORIGIN) return null;

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    fail(`invalid encoded path in ${sourceRelativePath}: ${rawReference}`);
  }
  if (pathname.endsWith('/')) pathname += 'index.html';
  const relativePath = pathname.replace(/^\/+/, '');
  resolveInside(REPOSITORY_ROOT, relativePath);
  return relativePath;
}

function collectJsonLdReferences(value, references) {
  if (typeof value === 'string') {
    if (value.startsWith(`${PRODUCTION_ORIGIN}/`) || value === PRODUCTION_ORIGIN) references.add(value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectJsonLdReferences(item, references));
    return;
  }
  if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collectJsonLdReferences(item, references));
  }
}

export function collectHtmlDependencies(sourceRelativePath, html) {
  const references = new Set();
  const attributePattern = /(?:^|\s)(src|href|action|poster|content)\s*=\s*(["'])(.*?)\2/gis;
  for (const match of html.matchAll(attributePattern)) {
    const [, attribute, , value] = match;
    if (
      attribute.toLowerCase() === 'content'
      && !/^(?:https?:\/\/|\/|\.\.?\/)/i.test(value.trim())
    ) continue;
    references.add(value);
  }
  const srcsetPattern = /\bsrcset\s*=\s*(["'])(.*?)\1/gis;
  for (const match of html.matchAll(srcsetPattern)) {
    for (const candidate of match[2].split(',')) {
      const value = candidate.trim().split(/\s+/)[0];
      if (value) references.add(value);
    }
  }
  const jsonLdPattern = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(jsonLdPattern)) {
    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch {
      fail(`invalid JSON-LD in ${sourceRelativePath}`);
    }
    collectJsonLdReferences(parsed, references);
  }

  return [...references]
    .map((reference) => referenceToManifestPath(sourceRelativePath, reference))
    .filter(Boolean);
}

export function collectCssDependencies(sourceRelativePath, css) {
  const dependencies = [];
  const pattern = /url\(\s*(["']?)(.*?)\1\s*\)/gi;
  for (const match of css.matchAll(pattern)) {
    const dependency = referenceToManifestPath(sourceRelativePath, match[2]);
    if (dependency) dependencies.push(dependency);
  }
  return dependencies;
}

export function assertDependencyAllowed(sourceRelativePath, rawReference) {
  const dependency = referenceToManifestPath(sourceRelativePath, rawReference);
  if (dependency && !MANIFEST_SET.has(dependency)) {
    fail(`local dependency is not allowlisted (${sourceRelativePath} -> ${dependency})`);
  }
  return dependency;
}

export function validateSourceBoundary() {
  for (const relativePath of PUBLIC_MANIFEST) {
    assertSafeRegularFile(REPOSITORY_ROOT, relativePath);
  }

  for (const relativePath of PUBLIC_MANIFEST.filter((entry) => entry.endsWith('.html'))) {
    const html = fs.readFileSync(resolveInside(REPOSITORY_ROOT, relativePath), 'utf8');
    for (const dependency of collectHtmlDependencies(relativePath, html)) {
      if (!MANIFEST_SET.has(dependency)) {
        fail(`local page dependency is not allowlisted (${relativePath} -> ${dependency})`);
      }
      assertSafeRegularFile(REPOSITORY_ROOT, dependency);
    }
  }

  for (const relativePath of PUBLIC_MANIFEST.filter((entry) => entry.endsWith('.css'))) {
    const css = fs.readFileSync(resolveInside(REPOSITORY_ROOT, relativePath), 'utf8');
    for (const dependency of collectCssDependencies(relativePath, css)) {
      if (!MANIFEST_SET.has(dependency)) {
        fail(`local stylesheet dependency is not allowlisted (${relativePath} -> ${dependency})`);
      }
      assertSafeRegularFile(REPOSITORY_ROOT, dependency);
    }
  }

  const sitemap = fs.readFileSync(resolveInside(REPOSITORY_ROOT, 'sitemap.xml'), 'utf8');
  for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const dependency = referenceToManifestPath('sitemap.xml', match[1]);
    if (!dependency || !MANIFEST_SET.has(dependency)) {
      fail(`sitemap URL is not an allowlisted route: ${match[1]}`);
    }
  }
}

function walkOutput(relativeDirectory = '') {
  const directory = relativeDirectory
    ? resolveInside(OUTPUT_ROOT, relativeDirectory)
    : OUTPUT_ROOT;
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name;
    const absolutePath = resolveInside(OUTPUT_ROOT, relativePath);
    const metadata = fs.lstatSync(absolutePath);
    if (metadata.isSymbolicLink()) fail(`symbolic link found in output: ${relativePath}`);
    if (metadata.isDirectory()) {
      if (!EXPECTED_DIRECTORIES.has(relativePath)) fail(`unexpected output directory: ${relativePath}`);
      files.push(...walkOutput(relativePath));
      continue;
    }
    if (!metadata.isFile()) fail(`non-file output entry: ${relativePath}`);
    if (metadata.nlink !== 1) fail(`hard-linked output file: ${relativePath}`);
    if (!MANIFEST_SET.has(relativePath)) fail(`unexpected output file: ${relativePath}`);
    files.push(relativePath);
  }
  return files;
}

function validateExistingOutputBeforeCleanup() {
  if (!fs.existsSync(OUTPUT_ROOT)) return;
  const rootMetadata = fs.lstatSync(OUTPUT_ROOT);
  if (rootMetadata.isSymbolicLink() || !rootMetadata.isDirectory()) {
    fail('_site must be a real directory');
  }
  walkOutput();
}

export function validatePublicArtifact() {
  if (!fs.existsSync(OUTPUT_ROOT)) fail('_site does not exist');
  const actualFiles = walkOutput().sort();
  if (actualFiles.length !== PUBLIC_MANIFEST.length) {
    fail(`output file count mismatch: expected ${PUBLIC_MANIFEST.length}, found ${actualFiles.length}`);
  }
  for (let index = 0; index < PUBLIC_MANIFEST.length; index += 1) {
    if (actualFiles[index] !== PUBLIC_MANIFEST[index]) {
      fail(`output manifest mismatch: expected ${PUBLIC_MANIFEST[index]}, found ${actualFiles[index] || '(missing)'}`);
    }
    const source = assertSafeRegularFile(REPOSITORY_ROOT, PUBLIC_MANIFEST[index]);
    const output = assertSafeRegularFile(OUTPUT_ROOT, PUBLIC_MANIFEST[index]);
    if (!fs.readFileSync(source).equals(fs.readFileSync(output))) {
      fail(`output differs from source: ${PUBLIC_MANIFEST[index]}`);
    }
  }
  return actualFiles;
}

export function buildPublicArtifact() {
  validateSourceBoundary();
  validateExistingOutputBeforeCleanup();

  fs.rmSync(OUTPUT_ROOT, { recursive: true, force: true });
  fs.mkdirSync(OUTPUT_ROOT, { recursive: false });
  for (const relativePath of PUBLIC_MANIFEST) {
    const source = assertSafeRegularFile(REPOSITORY_ROOT, relativePath);
    const output = resolveInside(OUTPUT_ROOT, relativePath);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.copyFileSync(source, output, fs.constants.COPYFILE_EXCL);
  }
  return validatePublicArtifact();
}
