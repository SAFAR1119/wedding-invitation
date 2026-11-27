
"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function getAuthenticatedAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const userId = data?.claims?.sub;

  if (error || typeof userId !== "string") {
    redirect("/admin/login");
  }

  return {
    supabase,
    userId,
  };
}

export async function createInvitation(formData: FormData) {
  const { supabase, userId } = await getAuthenticatedAdmin();

  const guestName = formData.get("guest_name");
  const salutation = formData.get("salutation");

  if (
    typeof guestName !== "string" ||
    !guestName.trim() ||
    guestName.trim().length > 120
  ) {
    redirect("/admin?error=guest_name");
  }

  const safeSalutation =
    typeof salutation === "string" && salutation.trim()
      ? salutation.trim().slice(0, 40)
      : "প্রিয়";

  // 24 cryptographically random bytes = 192 bits of entropy.
  const token = randomBytes(24).toString("base64url");

  const { error } = await supabase
    .from("invitations")
    .insert({
      token,
      guest_name: guestName.trim(),
      salutation: safeSalutation,
      created_by: userId,
    });

  if (error) {
    console.error("Invitation creation failed:", error.message);
    redirect("/admin?error=create_failed");
  }

  revalidatePath("/admin");

  redirect("/admin?created=1");
}

export async function deleteInvitation(formData: FormData) {
  const { supabase, userId } = await getAuthenticatedAdmin();

  const invitationId = formData.get("id");

  if (
    typeof invitationId !== "string" ||
    !invitationId.trim()
  ) {
    redirect("/admin?error=delete_failed");
  }

  const { error } = await supabase
    .from("invitations")
    .delete()
    .eq("id", invitationId)
    .eq("created_by", userId);

  if (error) {
    console.error("Invitation deletion failed:", error.message);
    redirect("/admin?error=delete_failed");
  }

  revalidatePath("/admin");
}

export async function logout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/admin/login");
}
