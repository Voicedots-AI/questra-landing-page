# Questra Web3Forms verification — 30 November 2026

## Access-key update

The user subsequently supplied Questra's dedicated public key, ending `94d2`, replacing the shared key ending `ca03`. The centralized configuration now uses the Questra key; mocked submission checks passed again. The live acceptance result below was obtained with the previous key and does not verify the new key's recipient or delivery. No additional test email was sent for this key update.

## Changes

- Replaced the unfinished Formspree/email-draft submission flow with browser-side JSON POST to Web3Forms.
- Centralized the public access key, endpoint, intended recipient `mohasina@voicedots.io`, and Questra subject/sender in `template-solar-main/src/app/enquiry-config.ts`.
- Preserved all eleven visitor fields and validation. Added visitor `replyto`, Questra website/form identifiers and the supported hidden `botcheck` checkbox.
- Submission shows `Sending…`, uses a synchronous in-flight guard, and disables fields/button until completion. HTTP success AND JSON `success === true` are required for success.
- Rejection, malformed responses, rate limiting, network failure and a 20-second timeout leave entered values available for retry. Success is announced with `role="status"`; errors use `role="alert"`.
- Updated the demo metadata and contact-page link wording to match direct sending.
- Existing direct-contact links are unchanged, including direct-email links to `mohasina@voicedots.ai`. The Web3Forms notification recipient is independently configured as `.io`.

## Form inventory

The sole public enquiry form is `/book-demo`. `/contact`, homepage calls to action and other marketing pages route to it. `/contact` has no separate form. Dashboard master-data, question-bank and paper-generation forms are illustrative product interactions and were not converted into email forms.

## Automated checks

- `node scripts/test-web3forms.cjs`: passed. Covers all visitor fields, trimming, reply-to, branding, seven invalid-input cases, honeypot rejection without a network call, HTTP/JSON success combinations (including rejection of string `"true"`), malformed JSON, rate limiting, network/timeout error handling and retry.
- `npm run build`: passed compilation, lint/type validation and generation of all 25 pages.
- Scoped `git diff --check`: passed.

## Browser checks

- Tested the local production build at `http://127.0.0.1:3005/book-demo`.
- Empty submission focuses the first required field without sending.
- At 390 CSS pixels, document width and scroll width both measured 390; form fields and the success message remain readable. At 1440 CSS pixels, both measured 1440.
- Tab moves from name to email, Space toggles consent, Tab moves from consent to submit, and Enter submits.
- With network temporarily offline, the form showed `Sending…` and disabled controls, then displayed an accessible error. Name, institution and message remained intact; retry was enabled. Connectivity and viewport overrides were restored after testing.
- `/contact` was checked: its demo links route to `/book-demo`, and its direct-email links are preserved.
- No browser console errors were reported after recovery.

## Live delivery test

Exactly one real submission was made through the sole public form after the offline check. It used Questra branding, synthetic test details, and the message `TEST ONLY — no follow-up required`, identifying the Questra `/book-demo` form and local production build. No further real submissions were made.

- **Provider acceptance:** confirmed. Web3Forms returned HTTP 200 and `{"success":true,"message":"Form submitted successfully!"}`. The on-page success message appeared; fields reset; URL remained on the website.
- **Inbox receipt:** not independently confirmed. The user previously reported V Campus delivery using this key, which is separate from confirming receipt of this Questra test.

## Scope and running locally

No deployment, Git push, DNS change, mailbox credential access or email-data modification was performed. Unrelated existing work, including `PrioritySections.tsx`, was preserved.

The local production server runs on port 3005. To restart later, run `npm run build` followed by `npm start -- --hostname 127.0.0.1 --port 3005` from `template-solar-main`.
