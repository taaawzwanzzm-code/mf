/* MF Firebase config — dedicated MF project (free Spark plan).
   Web apiKey is a public project identifier, not a secret; access is
   controlled by Firebase Auth + Firestore rules (see firestore.rules). */
window.MF_FIREBASE = {
  apiKey: "AIzaSyCdoh2rD1wkNip4H7INiLSHo00M2wk9qb8",
  /* Stage 135: auth helper served from OUR domain (Pages Function
     proxy in functions/__/auth/) so no firebaseapp.com page ever
     shows during sign-in. mf-french.pages.dev is an authorized
     domain + OAuth redirect URI for this project (verified). */
  authDomain: "mf-french.pages.dev",
  /* Public OAuth web client id (not a secret): Google Identity
     Services renders the account-chooser box directly on MF. */
  googleClientId: "586935338629-8k661e4bis3905ijc3oo604939cegj1e.apps.googleusercontent.com",
  projectId: "mf-french",
  storageBucket: "mf-french.firebasestorage.app",
  messagingSenderId: "586935338629",
  /* Stage 209: paste the PUBLIC reCAPTCHA v3 site key here after
     registering App Check in Firebase Console (APP-CHECK.md).
     Empty = App Check off. The secret key never goes in code. */
  appCheckSiteKey: "",
  appId: "1:586935338629:web:2e2c3f68547ea97a244bec"
};
