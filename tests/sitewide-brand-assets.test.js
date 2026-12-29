const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const homepage = read('index.html');
const snapshot = read('business-snapshot/index.html');
const brian = read('brian/index.html');
const privacy = read('privacy/index.html');
const repair = read('spreadsheet-repair/index.html');
const sitemap = read('sitemap.xml');
const css = read('assets/css/site.css');

const jsonLdSource = homepage.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
assert.ok(jsonLdSource, 'homepage must include JSON-LD');
const jsonLd = JSON.parse(jsonLdSource);
const organization = jsonLd['@graph'].find((entry) => entry['@id'] === 'https://rogersholdingsllc.com/#organization');
const founder = jsonLd['@graph'].find((entry) => entry['@id'] === 'https://rogersholdingsllc.com/#brian-keith-rogers');
const website = jsonLd['@graph'].find((entry) => entry['@id'] === 'https://rogersholdingsllc.com/#website');
assert.equal(organization.legalName, 'Rogers Holdings LLC');
assert.equal(organization.alternateName, 'Rogers Holdings');
assert.equal(organization.logo.url, 'https://rogersholdingsllc.com/assets/images/brand/rogers-holdings-logo.png');
assert.deepEqual(organization.founder, { '@id': 'https://rogersholdingsllc.com/#brian-keith-rogers' });
assert.deepEqual(organization.knowsAbout, [
  'Websites', 'Spreadsheets', 'Custom web apps', 'Everyday task automation', 'Forms and intake',
  'Business documents and templates', 'SEO and local search foundations'
]);
assert.equal(founder.name, 'Brian Keith Rogers');
assert.equal(founder.jobTitle, 'Founder');
assert.deepEqual(founder.worksFor, { '@id': 'https://rogersholdingsllc.com/#organization' });
assert.equal(website.alternateName, 'Rogers Holdings');

const snapshotJsonLdSource = snapshot.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
assert.ok(snapshotJsonLdSource, 'Business Snapshot must include JSON-LD');
const snapshotJsonLd = JSON.parse(snapshotJsonLdSource);
const snapshotService = snapshotJsonLd['@graph'].find((entry) => entry['@id'] === 'https://rogersholdingsllc.com/business-snapshot/#service');
assert.equal(snapshotService.name, 'Free Business Snapshot');
assert.equal(snapshotService.provider['@id'], 'https://rogersholdingsllc.com/#organization');

const webCreation = read('website-creation/index.html');
const marketablePages = [homepage, webCreation, snapshot, privacy, repair];
for (const page of marketablePages) {
  assert.match(page, /<meta property="og:locale" content="en_US">/);
  assert.match(page, /<meta property="og:image:secure_url" content="https:\/\/rogersholdingsllc\.com\/assets\/images\/social\//);
  assert.match(page, /<meta property="og:image:type" content="image\/jpeg">/);
  assert.match(page, /<meta property="og:image:width" content="1200">/);
  assert.match(page, /<meta property="og:image:height" content="630">/);
  assert.match(page, /<meta property="og:image:alt" content="[^"]+">/);
  assert.match(page, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(page, /<meta name="twitter:title" content="[^"]+">/);
  assert.match(page, /<meta name="twitter:description" content="[^"]+">/);
  assert.match(page, /<meta name="twitter:image" content="https:\/\/rogersholdingsllc\.com\/assets\/images\/social\//);
  assert.match(page, /<meta name="twitter:image:alt" content="[^"]+">/);
}
const corporateShare = 'assets/images/social/rogers-holdings-corporate-share-20261222.jpg';
const corporateShareUrl = 'https://rogersholdingsllc.com/' + corporateShare;
const corporateShareTags = new Map([
  ['og:image', corporateShareUrl], ['og:image:secure_url', corporateShareUrl],
  ['og:image:type', 'image/jpeg'], ['og:image:width', '1200'], ['og:image:height', '630'],
  ['og:image:alt', 'Rogers Holdings LLC — Let’s make work easier. Websites, spreadsheets, web apps, and automation.'],
  ['twitter:card', 'summary_large_image'], ['twitter:image', corporateShareUrl],
  ['twitter:image:alt', 'Rogers Holdings LLC: Let’s make work easier. Websites, spreadsheets, web apps, and automation.']
]);
const marketingRoutes = ['index.html', 'about/index.html', 'business-snapshot/index.html',
  'our-apps/index.html', 'our-work/index.html', 'packages/index.html', 'services/index.html',
  'spreadsheet-repair/index.html', 'website-creation/index.html'];
const publicManifest = JSON.parse(read('tests/approved-public-manifest.json'));
assert.ok(publicManifest.includes(corporateShare));
for (const file of marketingRoutes) {
  assert.ok(publicManifest.includes(file), file);
  const page = read(file);
  for (const [tag, expected] of corporateShareTags) {
    const attr = tag.startsWith('og:') ? 'property' : 'name';
    const matches = [...page.matchAll(new RegExp('<meta '+attr+'="'+tag+'" content="([^"]+)">', 'g'))];
    assert.deepEqual(matches.map(m => m[1]), [expected], file + ': ' + tag);
  }
}
for (const page of [homepage, snapshot, webCreation]) {
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const primary = graph.find(entry => entry.primaryImageOfPage)?.primaryImageOfPage;
  assert.ok(primary, 'primary image is defined');
  assert.equal(primary.url, corporateShareUrl);
  assert.equal(primary.width, 1200);
  assert.equal(primary.height, 630);
}
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'assets/images/social/rogers-holdings-form-field-site-and-sheet-share.jpg'))).digest('hex'), '0a4fd65cc9234f251993ec1c1c6fd8153b1d6d5d9db7e335af498fcfdb43ed80', 'previous portfolio share artwork remains unchanged');
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'assets/images/social/rogers-holdings-corporate-share-20261222.jpg'))).digest('hex'), 'bd70f18418f3df904230acae8812f0062319ddce1440bbfd4343eadfc2e8cce9', 'exact approved corporate share artwork');
assert.deepEqual(jpegDimensions('assets/images/social/rogers-holdings-corporate-share-20261222.jpg'), { width: 1200, height: 630 });
assert.ok(fs.statSync(path.join(ROOT, 'assets/images/social/rogers-holdings-corporate-share-20261222.jpg')).size < 500_000);
assert.match(homepage, /Let’s make work easier\. Websites, spreadsheets, web apps, and automation\./);
assert.ok(publicManifest.includes('assets/images/social/business-snapshot-share.jpg'), 'previous Snapshot artwork preserved');
assert.doesNotMatch(homepage + snapshot + brian + privacy + repair, /brand-card\.jpeg/);

for (const page of [homepage, snapshot, brian, privacy, repair]) {
  assert.match(page, /<link rel="icon" type="image\/png" sizes="64x64" href="(?:https:\/\/rogersholdingsllc\.com)?\/favicon\.png">/);
  assert.match(page, /<link rel="shortcut icon" href="(?:https:\/\/rogersholdingsllc\.com)?\/favicon\.ico">/);
  assert.match(page, /<link rel="apple-touch-icon" sizes="180x180" href="(?:https:\/\/rogersholdingsllc\.com)?\/apple-touch-icon\.png">/);
  assert.doesNotMatch(page, /(?:favicon|apple-touch-icon)\.(?:png|ico)\?v=/);
}

function pngDimensions(relativePath) {
  const bytes = fs.readFileSync(path.join(ROOT, relativePath));
  assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function jpegDimensions(relativePath) {
  const bytes = fs.readFileSync(path.join(ROOT, relativePath));
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  let offset = 2;
  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = bytes[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9) continue;
    const length = bytes.readUInt16BE(offset);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return { height: bytes.readUInt16BE(offset + 3), width: bytes.readUInt16BE(offset + 5) };
    }
    offset += length;
  }
  throw new Error(`JPEG dimensions not found: ${relativePath}`);
}

assert.deepEqual(pngDimensions('favicon.png'), { width: 64, height: 64 });
assert.deepEqual(pngDimensions('apple-touch-icon.png'), { width: 180, height: 180 });
for (const asset of [
  'assets/images/social/rogers-holdings-home-share.jpg',
  'assets/images/social/rogers-holdings-work-together-share.jpg',
  'assets/images/social/rogers-holdings-make-work-easier-share.jpg',
  'assets/images/social/rogers-holdings-eastland-website-share.jpg',
  'assets/images/social/business-snapshot-share.jpg'
]) {
  assert.deepEqual(jpegDimensions(asset), { width: 1200, height: 630 });
  assert.ok(fs.statSync(path.join(ROOT, asset)).size < 500_000, `${asset} must remain below 500 KB`);
}

assert.doesNotMatch(sitemap, /<priority>|<changefreq>/);
assert.match(sitemap, /<loc>https:\/\/rogersholdingsllc\.com\/<\/loc>\s*<lastmod>2026-11-18<\/lastmod>/);
assert.match(sitemap, /<loc>https:\/\/rogersholdingsllc\.com\/spreadsheet-repair\/<\/loc>\s*<lastmod>2026-12-29<\/lastmod>/);
assert.match(sitemap, /<loc>https:\/\/rogersholdingsllc\.com\/website-creation\/<\/loc>\s*<lastmod>2026-12-29<\/lastmod>/);
assert.match(sitemap, /<loc>https:\/\/rogersholdingsllc\.com\/our-work\/<\/loc>\s*<lastmod>2026-12-29<\/lastmod>/);
assert.match(sitemap, /<loc>https:\/\/rogersholdingsllc\.com\/business-snapshot\/<\/loc>\s*<lastmod>2026-08-22<\/lastmod>/);

assert.match(snapshot, /<footer class="[^"]*site-footer[^"]*">[\s\S]*?rogers-holdings-logo\.png/);
assert.match(privacy, /<footer class="[^"]*site-footer[^"]*">[\s\S]*?rogers-holdings-logo\.png/);
assert.doesNotMatch(snapshot, /<footer[\s\S]*?rogers-holdings-logo-reversed\.png/);
assert.doesNotMatch(privacy, /<footer[\s\S]*?rogers-holdings-logo-reversed\.png/);
assert.equal((homepage.match(/rh-executive-materials-01-/g) || []).length, 0);
assert.match(homepage, /href="\/about\/"/, 'founder remains reachable from the homepage');
const about = read('about/index.html');
assert.match(about, /<figure class="about-photo"><img src="\.\.\/assets\/images\/about\/keith\.webp\?v=[a-f0-9]{12}" width="1040" height="1040"/);
assert.match(about, /alt="Brian Keith Rogers, founder of Rogers Holdings LLC,[^"]+"/);
assert.match(css, /grid-template-columns: minmax\(380px, \.84fr\) minmax\(0, 1\.16fr\)/);
assert.match(css, /\.phase3-founder-portrait-frame[\s\S]*?aspect-ratio: 4 \/ 5/);
const optimizedFounderPortrait = fs.readFileSync(path.join(ROOT, 'assets/images/homepage/brian-smiling-portrait.webp'));
assert.equal(optimizedFounderPortrait.toString('ascii', 0, 4), 'RIFF');
assert.equal(optimizedFounderPortrait.toString('ascii', 8, 12), 'WEBP');
assert.ok(optimizedFounderPortrait.length > 0 && optimizedFounderPortrait.length < 100_000, 'homepage founder portrait must remain below 100 KB');
const digitalCardPortrait = fs.statSync(path.join(ROOT, 'assets/images/digital-business-card/brian-keith-rogers.jpg'));
assert.ok(digitalCardPortrait.size < 100_000, 'digital-card portrait must remain below 100 KB');

for (const asset of ['assets/images/brand/rogers-holdings-logo-reversed.png']) {
  const stat = fs.statSync(path.join(ROOT, asset));
  assert.ok(stat.size > 0, `${asset} must not be empty`);
}
for (const asset of [
  'assets/images/brand/rh-executive-materials-01-480.avif',
  'assets/images/brand/rh-executive-materials-01-768.avif',
  'assets/images/brand/rh-executive-materials-01-480.webp',
  'assets/images/brand/rh-executive-materials-01-768.webp',
  'assets/images/brand/rh-executive-materials-01-768.jpg'
]) {
  const stat = fs.statSync(path.join(ROOT, asset));
  assert.ok(stat.size > 0 && stat.size < 300_000, `${asset} must remain below 300 KB`);
}

console.log('Sitewide brand-asset contract tests passed.');
