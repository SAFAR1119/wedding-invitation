/**
 * Central access to environment variables.
 *
 * NEXT_PUBLIC_* values must be read with a literal `process.env.NAME`
 * so Next.js can inline them into the browser bundle at build time.
 * A missing value fails fast with a clear message instead of a vague
 * Supabase error deep inside a request.
 */

function required(name: string, value: string | undefined): string {
  if (!value || !value.trim()) {
    throw new Error(
      `Missing environment variable ${name}. ` +
        "Set it in .env.local for development, or in your hosting " +
        "provider's environment settings for deployment."
    );
  }

  return value.trim();
}

export function getSupabaseUrl(): string {
  return required(
    "NEXT_PUBLIC_SUPABASE_URL",
    process.env.NEXT_PUBLIC_SUPABASE_URL
  );
}

export function getSupabasePublishableKey(): string {
  return required(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
