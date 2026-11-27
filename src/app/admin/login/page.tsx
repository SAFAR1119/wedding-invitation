
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  LockKeyhole,
  Heart,
  ShieldCheck,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { login } from "./actions";

export const instant = false;

interface LoginPageProps {
  searchParams: Promise<{
    error?: string;
  }>;
}

export default async function AdminLogin({
  searchParams,
}: LoginPageProps) {
  // Render at request time: Supabase's getClaims() reads the clock
  // (token expiry), which Cache Components forbids during prerender.
  await connection();

  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  if (data?.claims?.sub) {
    redirect("/admin");
  }

  const params = await searchParams;

  return (
    <main className="admin-login-shell">
      <div className="admin-login-card">

        <div className="admin-login-brand">
          <div className="admin-brand-icon">
            M <Heart size={13} fill="currentColor" /> S
          </div>

          <span>MAHBUBA & SHAH JAHAN</span>
        </div>

        <div className="admin-login-icon">
          <LockKeyhole size={25} strokeWidth={1.4} />
        </div>

        <p className="admin-login-eyebrow">
          PRIVATE ADMINISTRATION
        </p>

        <h1 className="admin-login-title font-display">
          Welcome Back
        </h1>

        <p className="admin-login-description">
          Enter your administrator email to open
          the dashboard.
        </p>


        {params.error && (
          <div className="admin-error">
            {params.error === "missing"
              ? "Please enter your email address."
              : params.error === "connection"
                ? "Cannot connect to Supabase. Check your connection."
                : params.error === "unconfirmed"
                  ? "Please confirm your email address."
                  : params.error === "expired"
                    ? "Your recovery link has expired."
                    : "This email is not an administrator account."}
          </div>
        )}

        <form action={login} className="admin-login-form">
          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="admin@example.com"
            autoComplete="username"
            required
          />


          <button
            type="submit"
            className="admin-primary-button"
          >
            <LockKeyhole size={16} />
            Open Dashboard
          </button>
        </form>

        <div className="admin-login-security">
          <ShieldCheck size={15} />
          Secure administrator access
        </div>

        <p className="admin-login-footer">
          MADE WITH LOVE
          <span>♥</span>
          FOR YOUR SPECIAL DAY
        </p>

      </div>
    </main>
  );
}
