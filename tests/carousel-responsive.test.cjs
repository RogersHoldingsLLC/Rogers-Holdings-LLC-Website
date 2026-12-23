const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..'), html = fs.readFileSync(root + '/index.html', 'utf8');
const exists = p => fs.existsSync(path.join(root, p.split('?')[0]));
const preload = '<link rel="preload" as="image" href="assets/images/brand/rh-abstract-fold.svg" fetchpriority="high" media="not (prefers-contrast: more)">';
assert.equal(html.split(preload).length - 1, 1);
assert.ok(html.indexOf(preload) < html.indexOf('<style'));
assert.ok(exists('assets/images/brand/rh-abstract-fold.svg'));
const css = fs.readFileSync(root + '/assets/css/homepage-graphite.css', 'utf8');
assert.match(css, /@media\(max-width:860px\)/);
assert.match(css, /@media\(prefers-contrast:more\)/);

const region = html.match(/<section class="rh-selected"[\s\S]*?(?=<script>\n\(\(\) => \{\n  const legacy)/)?.[0];
assert.ok(region, 'selected projects region');
assert.ok(region.indexOf('id="our-apps"')>0 && region.indexOf('id="our-apps"')<region.indexOf('class="rh-visitor"'), 'Our Apps lead the homepage work section');
assert.ok(region.indexOf('class="rh-visitor"')<region.indexOf('class="rh-client-workbook"'), 'Eastland still leads client work');
assert.doesNotMatch(region, /aria-roledescription="carousel"|<iframe|<form/);
const images = [...region.matchAll(/<img ([^>]+)>/g)].map(m => m[1]);
const lsoAssets = [
 'https://lso.rogersholdingsllc.com/assets/live-sales-organizer-on-air-touch.png',
];
const appImages = images.filter(img => img.includes('/assets/images/our-apps/'));
const racingAssets = [
 'https://racing.rogersholdingsllc.com/rowdy-share.jpg',
 'https://racing.rogersholdingsllc.com/rowdy-icon-192.png',
];
const racingImages = images.filter(img => /src="https:\/\/racing\.rogersholdingsllc\.com\//.test(img));
assert.deepEqual(racingImages.map(img=>img.match(/\bsrc="([^"]+)"/)?.[1]),racingAssets);
const lsoImages=images.filter(img => /src="https:\/\/lso\.rogersholdingsllc\.com\//.test(img));
assert.deepEqual(lsoImages.map(img=>img.match(/\bsrc="([^"]+)"/)?.[1]),lsoAssets);
assert.equal(images.length - appImages.length - lsoImages.length - racingImages.length, 3, 'preserve all three existing project images');
assert.deepEqual(appImages.map(img => img.match(/our-apps\/([^"]+)"/)?.[1]), [
 'roster-ring-laptop-top.jpg', 'roster-ring-phone-screen.jpg', 'roster-ring-icon.svg', 'check-premium.jpg', 'check-icon.png', 'shelf-premium.jpg', 'shelf-icon.png', 'lso-mobile-showcase.svg', 'pray-awhile-share.webp', 'pray-awhile-icon.png',
], 'local product screenshots and icons in intended order');
assert.equal(images.filter(img => img.includes('/portfolio/showcase/missy-redacted.png')).length, 1);
for (const image of images) {
 const src = image.match(/\bsrc="([^"]+)"/)?.[1];
 assert.ok(src && (lsoAssets.includes(src) || racingAssets.includes(src) || exists(src)));
 assert.match(image, /\bwidth="[1-9]\d*" height="[1-9]\d*"/);
 assert.match(image, /\bloading="lazy" decoding="async"/);
}
const video = region.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0];
assert.ok(video);
assert.match(video, /controls muted playsinline loop preload="none"/);
assert.match(video, /data-src="\/assets\/media\/eastland-homepage-tour\.mp4"/);
assert.doesNotMatch(video, /<source src=/, 'do not fetch the homepage walkthrough before reaching it');
assert.match(video, /kind="chapters"[^>]*srclang="en"/);
assert.match(region, /<noscript><a href="\/assets\/media\/eastland-homepage-tour\.mp4"/);
assert.match(region, /IntersectionObserver/);
assert.match(region, /prefers-reduced-motion: reduce/);
for (const [, asset] of video.matchAll(/\b(?:poster|data-src|src)="([^"]+)"/g)) assert.ok(exists(asset), asset);
console.log('PASS Graphite homepage: responsive media, safe video timing, reduced-motion support and no-script access.');

for (const [page, content] of [['homepage', html], ['Our Apps', fs.readFileSync(root + '/our-apps/index.html', 'utf8')]]) {
 const appSection = content.match(/<section class="rh-apps"[^>]*>[\s\S]*?<\/section>/)?.[0];
 assert.ok(appSection, page);
 const isFeatured = 'class="rh-app-card rh-app-roster rh-app-spotlight" id="roster-ring"';
 assert.equal(appSection.split(isFeatured).length - 1, 1, page + ' has one featured Roster Ring');
 assert.ok(appSection.indexOf(isFeatured) < appSection.indexOf('class="rh-apps-grid"'), page + ' leads with the wide feature');
 for (const app of ['check', 'shelf', 'lso', 'pray', 'rally']) {
  assert.ok(appSection.indexOf('class="rh-app-card rh-app-' + app + '"') > appSection.indexOf('class="rh-apps-grid"'), page + ': ' + app + ' remains compact');
 }
}

const galleryCss = fs.readFileSync(root + '/assets/css/our-apps.css', 'utf8');
assert.match(galleryCss, /\.rh-apps \.rh-app-card\{display:flex;flex-direction:column/);
assert.doesNotMatch(galleryCss, /\.rh-apps \.rh-app-spotlight\{[^}]*grid-template-columns/, 'featured card stacks like the other app cards');
assert.match(galleryCss, /\.rr-device-stage\{[^}]*aspect-ratio:1200\/630/, 'screenshot stage matches the other cards');
assert.match(galleryCss, /\.rr-laptop-screen\{/);
assert.match(galleryCss, /\.rr-phone-screen\{/);
