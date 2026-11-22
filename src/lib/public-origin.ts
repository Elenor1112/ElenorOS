import type { NextRequest } from "next/server";

/**
 * The origin the browser actually used, for building absolute redirect URLs.
 *
 * On the VPS the app sits behind an Apache `.htaccess` proxy, which cannot set
 * ProxyPreserveHost, so Next sees `Host: 127.0.0.1:<port>` and `req.nextUrl`
 * points at localhost. Apache always adds X-Forwarded-Host/-Proto, so prefer
 * those. On Vercel the headers match the request host, so nothing changes.
 * Edge-safe: used from middleware.
 */
export function publicOrigin(req: NextRequest): string {
  const host = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  if (!host) return req.nextUrl.origin;
  const proto =
    req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
    req.nextUrl.protocol.replace(/:$/, "");
  return `${proto}://${host}`;
}
