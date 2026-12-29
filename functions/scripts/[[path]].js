/* Stage 296 security audit: build scripts are repo tooling, not site
   content — never serve them publicly. */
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
