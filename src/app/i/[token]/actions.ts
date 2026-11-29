"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { isValidInvitationToken } from "@/lib/invitation-token";

/** Saves a guest's RSVP for one event. Returns true on success. */
export async function saveRsvp(
  token: string,
  eventId: string,
  attending: boolean
): Promise<boolean> {
  if (!isValidInvitationToken(token) || typeof attending !== "boolean") return false;

  const supabase = createAdminClient();

  const { data: invitation, error } = await supabase
    .from("invitations")
    .select("id, event_ids")
    .eq("token", token)
    .maybeSingle();

  if (error || !invitation) return false;

  // Guests may only answer for events they were invited to.
  const eventIds: unknown[] = Array.isArray(invitation.event_ids)
    ? invitation.event_ids
    : [];
  if (!eventIds.includes(eventId)) return false;

  const { error: upsertError } = await supabase.from("rsvps").upsert(
    {
      invitation_id: invitation.id,
      event_id: eventId,
      attending,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "invitation_id,event_id" }
  );

  if (upsertError) {
    console.error("[RSVP SAVE ERROR]", upsertError.message);
    return false;
  }

  return true;
}
