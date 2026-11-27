"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Email-only login: if the email belongs to an existing Supabase user,
// a session is created server-side immediately (no password, no email sent).
export async function login(formData: FormData) {
  const email = formData.get("email");

  if (typeof email !== "string" || !email.trim()) {
    redirect("/admin/login?error=missing");
  }

  const normalizedEmail = email.trim().toLowerCase();

  let tokenHash: string | null = null;

  try {
    const admin = createAdminClient();

    // Only existing users may sign in — never create new accounts here.
    const { data: list, error: listError } =
      await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });

    if (listError) throw listError;

    const user = list.users.find(
      (u) => u.email?.toLowerCase() === normalizedEmail
    );

    if (!user) {
      redirect("/admin/login?error=invalid");
    }

    // Generate a one-time token (no email is sent) and redeem it below.
    const { data: link, error: linkError } =
      await admin.auth.admin.generateLink({
        type: "magiclink",
        email: normalizedEmail,
      });

    if (linkError) throw linkError;

    tokenHash = link.properties.hashed_token;
  } catch (error) {
    // redirect() throws internally; let it through.
    if (
      error instanceof Error &&
      "digest" in error &&
      String((error as { digest?: unknown }).digest).startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("[ADMIN LOGIN ERROR]", error);
    redirect("/admin/login?error=connection");
  }

  // Redeem the token with the cookie-based client so the session is saved.
  const supabase = await createClient();

  const { error: verifyError } = await supabase.auth.verifyOtp({
    token_hash: tokenHash!,
    type: "magiclink",
  });

  if (verifyError) {
    console.error("[ADMIN LOGIN VERIFY ERROR]", verifyError.message);
    redirect("/admin/login?error=connection");
  }

  redirect("/admin");
}
