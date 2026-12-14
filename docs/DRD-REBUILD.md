# DRD coaching rebuild — phase 1

This branch is a design preview, not a production release. Main and the existing app are untouched. Existing tools, routes, API and data remain intact; the homepage no longer promotes supplements, gear or old workout products. Claire's typography and editorial rhythm informed the design, but the layout and wordmark are distinct.

## Before opening the waitlist
- Replace the typographic hero with approved real training/portrait photography if desired; no stock athlete or fabricated results.
- Confirm controller identity, contact details and complete UK privacy notice including retention, processor details, rights and lawful basis. The preview notice is deliberately incomplete. Update notice version consistently.
- Provision an isolated DRD database; review and apply the SQL in this directory. Set DRD_WAITLIST_SUPABASE_URL and DRD_WAITLIST_SERVICE_KEY as server-only Vercel environment variables scoped to the intended environment; never expose the key. Keep DRD_WAITLIST_ENABLED unset until these steps and a real submission test are complete.
- Add server-side rate limiting/bot protection, deletion and export workflows and a protected CRM. Confirm duplicate handling and provider permissions. No automated email is sent yet. Test with non-real fixture data first.
- Review legacy privacy/terms and existing app access; preserve user data. Review legacy cut-controller/signup flows separately (the old signup endpoint currently logs rather than durably stores submissions).
- Update sitemap/canonical/robots before production launch; the new pages explicitly use noindex in preview. Do not merge until approved. No payment or paid coaching until qualifications and insurance are confirmed.
