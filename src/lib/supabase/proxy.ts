
import { createServerClient } from "@supabase/ssr";
import { getSupabasePublishableKey, getSupabaseUrl } from "@/lib/env";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    getSupabaseUrl(),
    getSupabasePublishableKey(),
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });

          Object.entries(headers).forEach(([key, value]) => {
            supabaseResponse.headers.set(key, value);
          });
        },
      },
    }
  );

  const { data } = await supabase.auth.getClaims();
  const isSignedIn = typeof data?.claims?.sub === "string";

  // Gate the admin area here with a real HTTP redirect. Redirecting from
  // inside the page only happens through streamed JavaScript, which some
  // phones and in-app browsers (WhatsApp, Messenger, Facebook) never run,
  // leaving the page stuck.
  const { pathname } = request.nextUrl;
  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/");
  const isLoginPage =
    pathname === "/admin/login" || pathname.startsWith("/admin/login/");

  // Server Action submissions are POSTs; let them through so the action
  // itself can authorize and redirect.
  if (request.method === "GET" && isAdminArea) {
    if (!isSignedIn && !isLoginPage) {
      return redirectWithCookies(request, "/admin/login", supabaseResponse);
    }

    if (isSignedIn && isLoginPage) {
      return redirectWithCookies(request, "/admin", supabaseResponse);
    }
  }

  if (isAdminArea) {
    // Never let a shared cache keep a copy of an admin page.
    supabaseResponse.headers.set("Cache-Control", "private, no-store");
  }

  return supabaseResponse;
}

function redirectWithCookies(
  request: NextRequest,
  pathname: string,
  from: NextResponse
) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";

  const response = NextResponse.redirect(url);

  // Keep any refreshed session cookies so the user stays signed in.
  from.cookies.getAll().forEach((cookie) => {
    response.cookies.set(cookie);
  });

  response.headers.set("Cache-Control", "private, no-store");

  return response;
}
