"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, CircleUserRound, Save } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function DashboardProfilePage() {
  const { data: session, isPending } = authClient.useSession();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    const name = (form?.name ?? session?.user?.name ?? "").trim();
    if (name.length < 2) {
      setStatus({ type: "error", message: "Please enter at least 2 characters for your name." });
      return;
    }

    setSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name,
        image: (form?.image ?? session?.user?.image ?? "").trim() || null,
      });

      if (error) {
        setStatus({
          type: "error",
          message: error.message || "Your profile could not be updated.",
        });
        return;
      }

      setForm({
        name,
        image: (form?.image ?? user.image ?? "").trim(),
      });
      setStatus({ type: "success", message: "Your profile has been updated." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Your profile could not be updated.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-[60vh] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="h-8 w-48 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mt-8 h-64 rounded-3xl bg-gray-100" />
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5 py-12">
        <div className="max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <CircleUserRound className="mx-auto text-blue-800" size={42} aria-hidden="true" />
          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Sign in to view your profile
          </h1>
          <p className="mt-3 leading-7 text-gray-600">
            Your account details and profile settings are available after you
            sign in.
          </p>
          <Link
            href="/auth/signin"
            className="mt-6 inline-flex rounded-xl bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-900"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const user = session.user;
  const initials = (user.name || user.email || "U")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-[70vh] bg-gray-50 px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href={
            user.role === "admin"
              ? "/dashboard/admin/overview"
              : "/dashboard/patient/overview"
          }
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-800"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to dashboard
        </Link>

        <div className="mt-6">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
            Account settings
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your profile
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-gray-600">
            Keep your account information up to date. Your email address and
            account role are shown here for reference.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <section className="h-fit rounded-3xl bg-blue-950 p-7 text-white shadow-sm sm:p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/20 bg-white/10 text-2xl font-bold">
              {initials}
            </div>
            <h2 className="mt-5 text-xl font-semibold">{user.name || "Your account"}</h2>
            <p className="mt-1 break-all text-sm text-blue-100">{user.email}</p>
            <span className="mt-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold capitalize text-blue-50">
              {user.role || "patient"} account
            </span>
            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="text-sm leading-6 text-blue-100">
                Your email and role are managed securely with your account and
                cannot be changed from this page.
              </p>
            </div>
          </section>

          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Personal information
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Update the name and profile photo URL shown on your account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <label className="block text-sm font-medium text-gray-700">
                Full name
                <input
                  type="text"
                  name="name"
                  value={form?.name ?? user.name ?? ""}
                  onChange={(event) => {
                    setForm((current) => ({
                      ...(current || {
                        name: user.name ?? "",
                        image: user.image ?? "",
                      }),
                      name: event.target.value,
                    }));
                    setStatus(null);
                  }}
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  placeholder="Your full name"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Profile photo URL
                <input
                  type="url"
                  name="image"
                  value={form?.image ?? user.image ?? ""}
                  onChange={(event) => {
                    setForm((current) => ({
                      ...(current || {
                        name: user.name ?? "",
                        image: user.image ?? "",
                      }),
                      image: event.target.value,
                    }));
                    setStatus(null);
                  }}
                  maxLength={2000}
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-base outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  placeholder="https://example.com/photo.jpg"
                />
                <span className="mt-2 block text-xs leading-5 text-gray-500">
                  Leave blank to remove your current profile photo.
                </span>
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Email address
                <input
                  type="email"
                  value={user.email || ""}
                  disabled
                  className="mt-2 w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-500"
                />
              </label>

              {status && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
                    status.type === "error"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : "border-green-200 bg-green-50 text-green-800"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  {status.message}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      name: user.name || "",
                      image: user.image || "",
                    });
                    setStatus(null);
                  }}
                  className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Reset changes
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} aria-hidden="true" />
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
