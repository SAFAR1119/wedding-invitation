import "server-only";

import { headers } from "next/headers";

/**
 * Public base URL used to build shareable guest links.
 *
 * Order of preference:
 * 1. NEXT_PUBLIC_SITE_URL: set this once you have a custom domain.
 * 2. The host of the current request: works on any host or preview URL
 *    without configuration.
 * 3. VERCEL_PROJECT_PRODUCTION_URL: set automatically on Vercel.
 * 4. http://localhost:3000 for local development.
 */
export async function getSiteUrl(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    const withProtocol = /^https?:\/\//i.test(configured)
      ? configured
      : `https://${configured}`;

    return withProtocol.replace(/\/+$/, "");
  }

  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    requestHeaders.get("host");

  if (host) {
    const forwardedProto = requestHeaders
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim();
    const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
    const protocol = forwardedProto || (isLocal ? "http" : "https");

    return `${protocol}://${host}`;
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  return "http://localhost:3000";
}
