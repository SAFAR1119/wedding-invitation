
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  Heart,
  Users,
  CalendarDays,
  Plus,
  LogOut,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { wedding } from "@/data/wedding";

import {
  createInvitation,
  logout,
} from "./actions";

import InvitationList, {
  type InvitationItem,
} from "@/components/admin/InvitationList";

interface AdminPageProps {
  searchParams: Promise<{
    created?: string;
    error?: string;
  }>;
}

export const instant = false;


export default async function AdminDashboard({
  searchParams,
}: AdminPageProps) {
  // Render at request time: Supabase's getClaims() reads the clock
  // (token expiry), which Cache Components forbids during prerender.
  await connection();

  const supabase = await createClient();

  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    redirect("/admin/login");
  }

  const { data, error } = await supabase
    .from("invitations")
    .select(
      "id, token, guest_name, salutation, event_ids, created_at"
    )
    .eq("created_by", userId)
    .order("created_at", { ascending: false });

  const invitations = (data ?? []) as InvitationItem[];

  const params = await searchParams;

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");

  const adminEmail =
    typeof claimsData?.claims.email === "string"
      ? claimsData.claims.email
      : "Administrator";

  return (
    <main className="admin-dashboard">
      <div className="admin-dashboard-container">

        {/* HEADER */}

        <header className="admin-dashboard-header">
          <div className="admin-dashboard-brand">
            <div className="admin-dashboard-logo">
              M <Heart size={14} fill="currentColor" /> S
            </div>

            <div>
              <h1>Wedding Manager</h1>
              <p>INVITATION ADMINISTRATION</p>
            </div>
          </div>

          <div className="admin-user-area">
            <div className="admin-user-info">
              <ShieldCheck size={17} />
              <span>{adminEmail}</span>
            </div>

            <form action={logout}>
              <button
                type="submit"
                className="admin-logout-button"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </header>

        {/* WELCOME */}

        <section className="admin-welcome">
          <div>
            <p className="admin-section-eyebrow">
              YOUR WEDDING, BEAUTIFULLY ORGANIZED
            </p>

            <h2>
              Invitation <span>Dashboard</span>
            </h2>

            <p>
              Create personalized invitations and choose
              which celebrations each guest can attend.
            </p>
          </div>

          <div className="admin-welcome-decoration">
            <Sparkles size={38} />
            <span>♥</span>
          </div>
        </section>

        {/* NOTIFICATIONS */}

        {params.created && (
          <div className="admin-success">
            <ShieldCheck size={18} />
            Invitation successfully created!
            You can now copy and share its unique link.
          </div>
        )}

        {params.error && (
          <div className="admin-error">
            {params.error === "guest_name"
              ? "Please enter a valid guest or family name."
              : params.error === "events"
                ? "Please select at least one wedding event."
                : params.error === "delete_failed"
                  ? "Unable to delete the invitation."
                  : "Something went wrong. Please check your details and try again."}
          </div>
        )}

        {error && (
          <div className="admin-error">
            Unable to load invitations.
            Please check your Supabase connection and permissions.
          </div>
        )}

        {/* STATISTICS */}

        <section className="admin-stat-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Users size={21} />
            </div>

            <div>
              <span>Total Invitations</span>
              <h3>{invitations.length}</h3>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <CalendarDays size={21} />
            </div>

            <div>
              <span>Wedding Events</span>
              <h3>04</h3>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Heart size={21} />
            </div>

            <div>
              <span>Couple</span>
              <h3>Mahbuba & Shah Jahan</h3>
            </div>
          </div>
        </section>

        {/* CREATE INVITATION */}

        <section className="admin-create-card">
          <div className="admin-card-heading">
            <div className="admin-card-heading-icon">
              <Plus size={20} />
            </div>

            <div>
              <h2>Create New Invitation</h2>
              <p>
                Add a guest and choose their invitation events.
              </p>
            </div>
          </div>

          <form
            action={createInvitation}
            className="admin-create-form"
          >
            <div className="admin-form-field guest-name-field">
              <label htmlFor="guest_name">
                Guest / Invitation Card Name
              </label>

              <input
                id="guest_name"
                name="guest_name"
                type="text"
                placeholder="e.g. Ariyan and his family"
                maxLength={120}
                required
              />

              <small>
                This name will appear on the invitation envelope.
              </small>
            </div>

            <div className="admin-form-field salutation-field">
              <label htmlFor="salutation">
                Greeting
              </label>

              <input
                id="salutation"
                name="salutation"
                type="text"
                defaultValue="প্রিয়"
                maxLength={40}
                placeholder="প্রিয়"
              />

              <small>
                Bengali or English greeting.
              </small>
            </div>

            {/* EVENT SELECTION */}

            <fieldset className="event-selection">
              <div className="event-selection-heading">
                <div>
                  <h3>Choose Wedding Events</h3>
                  <p>
                    Select all events this guest is invited to.
                  </p>
                </div>

                <span className="event-selection-count">
                  {wedding.events.length} Events
                </span>
              </div>

              <div className="event-selection-grid">
                {wedding.events.map((event) => (
                  <label
                    key={event.id}
                    className="event-selection-option"
                    htmlFor={`event-${event.id}`}
                  >
                    <input
                      type="checkbox"
                      id={`event-${event.id}`}
                      name="event_ids"
                      value={event.id}
                      defaultChecked
                    />

                    <span className="event-checkbox-design" />

                    <span className="event-selection-info">
                      <strong>{event.title}</strong>

                      <small>{event.bengaliTitle}</small>

                      <span className="event-selection-meta">
                        <CalendarDays size={12} />
                        {event.date}
                      </span>

                      <span className="event-selection-meta">
                        <Clock size={12} />
                        {event.time}
                      </span>

                      <span className="event-selection-meta">
                        <MapPin size={12} />
                        {event.venue}
                      </span>
                    </span>
                  </label>
                ))}
              </div>

              <p className="event-selection-help">
                All four events are selected by default.
                Uncheck any event that should not appear
                on this guest's invitation.
              </p>
            </fieldset>

            <button
              type="submit"
              className="admin-primary-button create-invitation-button"
            >
              <Plus size={18} />
              Create Invitation
            </button>
          </form>

          <div className="admin-create-note">
            <ShieldCheck size={15} />
            Each guest receives a unique link showing
            only their selected events.
          </div>
        </section>

        {/* INVITATION LIST */}

        <InvitationList
          invitations={invitations}
          baseUrl={siteUrl}
        />

        {/* FOOTER */}

        <footer className="admin-dashboard-footer">
          <span>MADE WITH LOVE</span>
          <Heart size={13} fill="currentColor" />
          <span>MAH BUBA & SHAH JAHAN</span>
        </footer>

      </div>
    </main>
  );
}
