/* Stage 135: transparent reverse proxy for the Firebase Auth helper.
   authDomain is mf-french.pages.dev, so the sign-in popup opens
   mf-french.pages.dev/__/auth/handler (our own domain, professional)
   instead of mf-french.firebaseapp.com. Requests are forwarded
   server-side to the project's Firebase Hosting helper; the browser
   never sees the firebaseapp.com address. Not a redirect (Firebase
   requires transparent forwarding). */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = 'https://mf-french.firebaseapp.com' + url.pathname + url.search;
  const init = {
    method: context.request.method,
    headers: context.request.headers,
    redirect: 'manual',
  };
  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
    init.body = context.request.body;
  }
  const res = await fetch(target, init);
  const headers = new Headers(res.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  headers.set('x-robots-tag', 'noindex, nofollow');
  return new Response(res.body, { status: res.status, headers });
}
