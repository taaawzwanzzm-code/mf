# Firebase App Check + rate limiting — Stage 455

Owner condition: do it correctly and verify afterwards, or do not do it.
Enforcement must never be flipped before real-student tokens are proven.

## Status in Build 455

- Client wiring is in `js/auth.js`: App Check initializes before Auth /
  Firestore use, only when `appCheckSiteKey` in `js/auth-config.js` is set.
- The site key is still empty: registering reCAPTCHA v3 and the web app
  is a Firebase/Google Console step for the parent agent. Until then
  App Check is dormant and sign-in/sync are untouched.
- CSP already allows the reCAPTCHA and App Check hosts.
- Rate limiting is in `firestore.rules` (server-timestamp stamps):
  progress write 1 per 5s per account (client retries after 6s),
  public-profile write 1 per 2s (client retries once), verification
  request 1 per 60s via the `mf_rate/{uid}` batch stamp, pending
  request refresh 1 per 10s. Size/field caps were already in place.

## Console steps (parent agent, project mf-french)

1. Register the site for reCAPTCHA v3 (free, no card) with domains
   `mafrench-online.pages.dev` and `mf-french.pages.dev`.
   You get a public site key and a private secret key.
2. Firebase Console → Security → App Check → Apps → register the web
   app with the reCAPTCHA v3 provider; paste the secret key there only.
   Never put the secret in code or chat.
3. Put the public site key in `js/auth-config.js` → `appCheckSiteKey`,
   bump the build, publish, and confirm live.
4. Monitor first: sign in on the live site, save progress, then check
   App Check → APIs metrics for verified vs unverified Firestore and
   Authentication requests over several days / real usage.
5. Only when verified requests dominate and a real sign-in + save +
   second-device sync pass: enforce Cloud Firestore first, re-test,
   then Authentication if offered. If anything breaks, unenforce
   immediately — that is the rollback.
6. Publish `firestore.rules` from this repo in Firebase Console →
   Firestore → Rules after Build 455 is live, and verify the new
   version date. Old Build 454 clients may pause sync/profile writes
   until their phone auto-updates; local progress stays safe.

## Honest limits

- App Check raises abuse cost; a real browser can still pass reCAPTCHA v3.
- Rate limits are per account/document. Reads are not rate-limited by
  rules; App Check enforcement is the read-abuse layer.
- The free Spark quota can still be exhausted by a large attack;
  accounts/data are not lost and lessons keep working offline/local.
