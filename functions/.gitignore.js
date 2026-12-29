/* Stage 310 security audit: .gitignore lives in the repo for
   reference but must not be publicly downloadable from the site
   (it answered 200 on the live site; patterns only, no secrets). */
export function onRequest() {
  return new Response('Not found', { status: 404, headers: {
    'content-type': 'text/plain; charset=utf-8',
    'x-robots-tag': 'noindex, nofollow',
    'x-content-type-options': 'nosniff',
    'strict-transport-security': 'max-age=31536000; includeSubDomains',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'x-frame-options': 'SAMEORIGIN',
    'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), midi=(), display-capture=(), xr-spatial-tracking=(), browsing-topics=(), attribution-reporting=()',
    'x-permitted-cross-domain-policies': 'none',
    'content-security-policy': "default-src 'none'; frame-ancestors 'self'",
  } });
}
