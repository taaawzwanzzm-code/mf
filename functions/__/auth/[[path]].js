/* Stage 135: transparent reverse proxy for the Firebase Auth helper.
   authDomain is mf-french.pages.dev, so the sign-in popup opens
   mf-french.pages.dev/__/auth/handler (our own domain, professional)
   instead of mf-french.firebaseapp.com. Requests are forwarded
   server-side to the project's Firebase Hosting helper; the browser
   never sees the firebaseapp.com address. Not a redirect (Firebase
   requires transparent forwarding). */
export async function onRequest(context) {
  if (!['GET', 'HEAD', 'POST', 'OPTIONS'].includes(context.request.method)) {
    return new Response('Method not allowed', { status: 405, headers: { 'cache-control': 'no-store' } });
  }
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
  headers.set('cache-control', 'no-store');
  /* Security audit: _headers does not cover Function responses, so
     carry the baseline set here too. Frame-ancestors is APPENDED as
     a second CSP (browsers intersect policies) so any upstream CSP
     the handler needs stays intact; SAMEORIGIN still allows our own
     hidden auth iframe and the top-level popup. No COOP: it would
     sever the popup opener channel. */
  headers.set('strict-transport-security', 'max-age=31536000; includeSubDomains');
  headers.set('x-content-type-options', 'nosniff');
  headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  headers.set('x-frame-options', 'SAMEORIGIN');
  headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), midi=(), display-capture=(), xr-spatial-tracking=(), browsing-topics=(), attribution-reporting=()');
  headers.set('x-permitted-cross-domain-policies', 'none');
  headers.append('content-security-policy', "frame-ancestors 'self'");
  const loc = headers.get('location');
  if (loc && loc.startsWith('https://mf-french.firebaseapp.com/')) {
    headers.set('location', url.origin + loc.slice('https://mf-french.firebaseapp.com'.length));
  }
  return new Response(res.body, { status: res.status, headers });
}
