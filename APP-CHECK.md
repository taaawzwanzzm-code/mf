# Firebase App Check — MF setup (Stage 209)

Goal: make it much harder for a script/bot to burn the daily Firestore
free quota (50k reads / 20k writes) and stop account sync for everyone.
App Check proves requests come from the real MF site in a real browser.
It does **not** replace Auth or Firestore rules.

Status: code is wired (`js/auth.js`) but **inactive** until a public
reCAPTCHA v3 site key is pasted into `js/auth-config.js`
(`appCheckSiteKey`). CSP already allows the reCAPTCHA/App Check hosts.

## Owner steps (Firebase Console, project mf-french)

1. Register the site for **reCAPTCHA v3** (google.com/recaptcha/admin):
   domains `mf-french.pages.dev` (add any future custom domain too).
   You get a **site key** (public) and a **secret key** (private).
2. Firebase Console → Security → **App Check** → Apps → register the
   MF web app with the reCAPTCHA v3 provider; paste the **secret key**
   there only. Never put the secret in code/chat.
3. Paste the **site key** into `js/auth-config.js` → `appCheckSiteKey`,
   bump build, publish.
4. Verify tokens flow: open the live site, sign in, and in DevTools →
   Network confirm `firebaseappcheck.googleapis.com/.../exchangeRecaptchaV3Token`
   returns 200 and Firestore requests carry `X-Firebase-AppCheck`.
   Watch App Check → APIs metrics for verified vs unverified requests
   for a few days.
5. Only then: App Check → APIs → **Enforce** for Cloud Firestore
   (and Authentication if offered). Enforcing before step 4 can lock
   out real users.
6. Localhost testing after enforcement needs a debug token:
   App Check → Apps → Manage debug tokens (never ship a debug token).

## Honest limits

- A determined abuser with a real browser can still pass reCAPTCHA v3;
  App Check raises the cost a lot, it is not absolute.
- Free Spark quota is still daily; if it is ever exhausted, sync pauses
  until reset — accounts/data are not lost, lessons keep working.
- Also enable **2-step verification** on the Google account that owns
  Firebase/GitHub/Cloudflare: that email is the admin key to everything.
