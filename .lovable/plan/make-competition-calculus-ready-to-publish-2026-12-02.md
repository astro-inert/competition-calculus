# Make Competition Calculus ready to publish

## Scope
Preserve the light-red design, lessons, questions, solutions, and resource text. Fix missing or unreliable functionality and verify the existing study experience. Prepare the site for publication; **do not publish it automatically**.

Keep the current account-free experience and browser-saved completion progress. Accounts, cross-device syncing, automatic answer grading, payments, and new study content are not required for publishing and are outside this plan.

## What the review confirmed
- All five pages open directly with successful responses and distinct page titles. None had page-wide horizontal overflow at the tested phone size.
- Practice hints and solutions, empty search results, tournament/year filters, resource expansion, and the missing-page screen worked in browser checks.
- Clicking the Module 7 overview card opens Lessons with Module 1 selected. Overview module links do not carry a module selection.
- The phone menu does not close with Escape, and its toggle does not announce whether it is expanded.
- Completion progress uses browser storage; storage errors are silently ignored. Practice answer fields are temporary, not saved after leaving the card.
- The production dependency check reported no known vulnerabilities. Existing security results contain no findings, but some checks are stale; this is not a full security clearance.
- The site is not published. A previously recorded ResizeObserver warning did not recur in these browser checks.

## Changes
### 1. Make navigation keep the chosen module
- Make each overview module card open its matching Lessons module.
- Carry the current module from Lessons to Practice.
- Keep module selections in shareable URLs and restore them on refresh and browser Back/Forward.
- Handle invalid module selections safely by showing a valid default.

### 2. Finish keyboard and phone navigation
- Give the phone menu proper expanded-state announcements, Escape dismissal, focus management, and background interaction protection while open.
- Add a skip-to-main-content link and visible keyboard focus for study controls, searches, and filters.
- Make module/source/difficulty/tournament selectors behave correctly with the keyboard and communicate their selected state.
- Preserve the current appearance while using the existing accessible control components.
- Remove the inactive profile placeholders rather than imply that an account feature exists.

### 3. Make existing completion tracking reliable
- Preserve existing completion IDs and saved progress.
- Validate stored progress, avoid duplicate entries, and synchronize changes across open tabs.
- Keep completion counts consistent between Lessons, Practice, Competitions, and Overview.
- If browser storage is unavailable, keep the page usable and clearly report that progress could not be saved rather than silently imply success.
- Keep practice self-checking and temporary answer fields as they are; do not introduce automatic grading or account storage.

### 4. Check remaining publication requirements
- Verify searches, filters, hints, solutions, completion toggles, resource sections, and navigation across all ten modules.
- Check official problem/solution PDFs and outside reference destinations for reachability; repair confirmed incorrect destinations only, without rewriting study material. Distinguish unavailable links from sites that block automated checks.
- Check page metadata, favicon, direct links, refresh, missing-page recovery, and error recovery.
- Investigate the recorded ResizeObserver warning if it can be reproduced; do not hide errors merely to pass the checks.
- Refresh the basic security check and rerun dependency checks if dependencies change. A deep security audit is separate and requires your request.

## Technical implementation
- Use validated TanStack Router search parameters for module selection; retain the existing route structure and shared shell.
- Extract browser-safe completion handling into a focused reusable module/hook, preserving the current storage key and IDs. Do not add server services for this readiness pass.
- Keep curriculum and reference data in their existing data modules; restrict edits there to verified link repairs.
- Record structural decisions in `AGENTS.md` and track this work in `roadmap.md` during implementation.

## Completion checks
- Add focused regression tests for module destinations, invalid selections, saved-progress preservation, toggling, tab synchronization, and storage failures; run them alongside the existing relevant tests.
- Exercise the full flow on desktop and phone: choose Module 7, open a lesson, mark it complete, continue to matching practice, reveal a hint and solution, mark a problem complete, refresh, and confirm Overview counts.
- Check keyboard-only menu/selector use, browser Back/Forward, tournament filters, and expanded resource tables/formulas without page-wide overflow.
- Confirm the preview's latest automatic build has no errors, commit the changes, and report any unresolved external-link or deployment limitations.
- Publication completion itself can only be verified after a separate publish request.
