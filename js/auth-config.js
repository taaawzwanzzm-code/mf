/* Mafrench-Online Firebase config — dedicated Mafrench-Online project (free Spark plan).
   Web apiKey is a public project identifier, not a secret; access is
   controlled by Firebase Auth + Firestore rules (see firestore.rules). */
window.MF_FIREBASE = {
  apiKey: "AIzaSyCdoh2rD1wkNip4H7INiLSHo00M2wk9qb8",
  /* Stage 135: auth helper served from OUR domain (Pages Function
     proxy in functions/__/auth/) so no firebaseapp.com page ever
     shows during sign-in. mafrench-online.pages.dev and mf-french.pages.dev must be authorized
     domain + OAuth redirect URI for this project (verified). */
  authDomain: (location.hostname === "mafrench-online.pages.dev" ? "mafrench-online.pages.dev" : "mf-french.pages.dev"),
  /* Public OAuth web client id (not a secret): Google Identity
     Services renders the account-chooser box directly on Mafrench-Online. */
  googleClientId: "586935338629-8k661e4bis3905ijc3oo604939cegj1e.apps.googleusercontent.com",
  projectId: "mf-french",
  storageBucket: "mf-french.firebasestorage.app",
  messagingSenderId: "586935338629",
  appId: "1:586935338629:web:2e2c3f68547ea97a244bec",
  /* Stage456 App Check: PUBLIC reCAPTCHA Fraud Defense (Enterprise)
     site key from Firebase Console registration. Monitor only:
     Firestore and Authentication enforcement are OFF. Secret never
     in code.
     Enforcement stays OFF until token metrics prove real students
     pass; see APP-CHECK.md. */
  appCheckSiteKey: "6LdoplYuAAAAAODs1jnq-ssH7zIcwosgDkQY3iTI"
};
