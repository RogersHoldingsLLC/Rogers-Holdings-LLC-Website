# Customer journey — approved release

Brian authorized publication of the reviewed candidate including final mobile corrections on October 13, 2026 at 03:16:58 UTC.

## Bounded scope
Bring the existing Website Creation and Spreadsheet Repair offers directly below the hero, followed by the approved Eastland/Missy preview. Remove repeated friction cards, shorten the hero introduction, make direct project inquiry the closing homepage and Our Work action, and retain Snapshot as optional.
Mobile reads intro, existing Executive Brief image/disclosure, then unchanged CTA buttons. A single figure follows that DOM order; mobile normal flow replaces absolute positioning. Desktop geometry is preserved. Existing case stories, approved assets, offer detail pages, terms and intake stay unchanged.
At this release, Website Creation retained up to five core pages and two consolidated in-scope revision rounds, with agreed scope/quote; domain, hosting and ongoing maintenance were separate. Spreadsheet Repair retained its existing scope. The former public rates are superseded; website and spreadsheet services now require a private custom quote. No new promise or guarantee.

## Validation
All eight npm test suites, the 49-file public build and git diff --check passed.
Protected source/asset checks passed. Chrome checked desktop 1440×900, laptop 1024×768, phones 390×844, 360×800 and 320×800. Mobile sequence, disclosure, overflow, focus order, menu/Escape and both CTA routes verified. Desktop headline, intro, image and button rectangles are identical before/after the final mobile change.
No live inquiry submitted and no customer records changed. Review screenshots and detailed local notes remain outside the release commit/public artifact.

## Release and rollback
Verified current main and successful pre-release Pages revision: 97aa0059cd39213d1961d99e2257f62f70449217.
Scoped branch: improve/customer-journey-local-review.
Rollback reference: rollback/customer-journey-before-release-2026-10-13.
Use the existing PR validation, main-only Pages workflow and environment review gate without protection changes or duplicate deployment dispatches.
Verify exact merged/deployed revision and live desktop/mobile source, assets, navigation and CTA routes before reporting complete. Any later authorized rollback must revert only this release through the established process, preserving subsequent work.
