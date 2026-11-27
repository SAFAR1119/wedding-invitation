
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  Users,
  Link2,
  CalendarDays,
} from "lucide-react";

import { deleteInvitation } from "@/app/admin/actions";
import { wedding } from "@/data/wedding";

export interface InvitationItem {
  id: string;
  token: string;
  guest_name: string;
  salutation: string;
  event_ids: string[];
  created_at: string;
}

interface InvitationListProps {
  invitations: InvitationItem[];
  baseUrl: string;
}

export default function InvitationList({
  invitations,
  baseUrl,
}: InvitationListProps) {
  const [search, setSearch] = useState("");
  const [copiedToken, setCopiedToken] = useState("");
  const [copyError, setCopyError] = useState("");

  const filteredInvitations = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return invitations;

    return invitations.filter((item) =>
      `${item.guest_name} ${item.token}`
        .toLowerCase()
        .includes(value)
    );
  }, [invitations, search]);

  async function copyInvitationLink(token: string) {
    const url = `${baseUrl}/i/${token}`;

    try {
      await navigator.clipboard.writeText(url);

      setCopiedToken(token);
      setCopyError("");

      window.setTimeout(() => {
        setCopiedToken((current) =>
          current === token ? "" : current
        );
      }, 2000);
    } catch {
      setCopyError(
        "Unable to copy. Please open the invitation and copy its address."
      );
    }
  }

  return (
    <div className="invitation-list-wrapper">
      <div className="invitation-list-heading">
        <div>
          <h2>Guest Invitations</h2>
          <p>
            Manage guests, view their event access and share
            personalized invitation links.
          </p>
        </div>

        <span className="invitation-count">
          {invitations.length} Total
        </span>
      </div>

      <div className="invitation-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search guest or invitation..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {copyError && (
        <p className="admin-error">{copyError}</p>
      )}

      {filteredInvitations.length > 0 ? (
        <div className="invitation-list">
          {filteredInvitations.map((invitation) => {
            const invitationUrl =
              `${baseUrl}/i/${invitation.token}`;

            const selectedEvents = wedding.events.filter(
              (event) =>
                invitation.event_ids?.includes(event.id)
            );

            return (
              <div
                key={invitation.id}
                className="invitation-list-item"
              >
                <div className="invitation-guest-icon">
                  <Users size={19} />
                </div>

                <div className="invitation-guest-info">
                  <h3>{invitation.guest_name}</h3>

                  <p>
                    {invitation.salutation}{" "}
                    {invitation.guest_name}
                  </p>

                  <div className="invitation-guest-date">
                    <Link2 size={12} />
                    <span>
                      /i/{invitation.token.slice(0, 12)}...
                    </span>
                  </div>

                  <div className="invitation-event-tags">
                    {selectedEvents.map((event) => (
                      <span key={event.id}>
                        <CalendarDays size={11} />
                        {event.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="invitation-actions">
                  <button
                    type="button"
                    className="invitation-icon-button copy-button"
                    title="Copy invitation link"
                    onClick={() =>
                      copyInvitationLink(invitation.token)
                    }
                  >
                    {copiedToken === invitation.token ? (
                      <Check size={17} />
                    ) : (
                      <Copy size={17} />
                    )}

                    <span>
                      {copiedToken === invitation.token
                        ? "Copied"
                        : "Copy"}
                    </span>
                  </button>

                  <a
                    href={invitationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="invitation-icon-button"
                    title="Open invitation"
                  >
                    <ExternalLink size={17} />
                  </a>

                  <form
                    action={deleteInvitation}
                    onSubmit={(event) => {
                      if (
                        !window.confirm(
                          `Delete the invitation for ${invitation.guest_name}?`
                        )
                      ) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <input
                      type="hidden"
                      name="id"
                      value={invitation.id}
                    />

                    <button
                      type="submit"
                      className="invitation-icon-button delete-button"
                      title="Delete invitation"
                    >
                      <Trash2 size={17} />
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="invitation-empty">
          <div className="invitation-empty-icon">
            <Users size={28} />
          </div>

          <h3>
            {search
              ? "No matching invitations"
              : "No invitations created yet"}
          </h3>

          <p>
            {search
              ? "Try searching with another guest name."
              : "Create your first personalized guest invitation above."}
          </p>
        </div>
      )}
    </div>
  );
}
