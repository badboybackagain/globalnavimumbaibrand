"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { StoredSubmission } from "@/lib/submissionsStore";

type AuthState = "checking" | "locked" | "misconfigured" | "unlocked";

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsv(value: string): string {
  const s = value.replace(/"/g, '""');
  return `"${s}"`;
}

export function SubmissionsDashboard() {
  const [authState, setAuthState] = useState<AuthState>("checking");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<StoredSubmission[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [search, setSearch] = useState("");
  const [actionMsg, setActionMsg] = useState("");

  const loadList = useCallback(async () => {
    const res = await fetch("/api/submissions", { cache: "no-store" });
    if (res.status === 503) {
      setAuthState("misconfigured");
      return;
    }
    if (res.status === 401 || !res.ok) {
      setAuthState("locked");
      return;
    }
    const data = (await res.json()) as {
      ok?: boolean;
      submissions?: StoredSubmission[];
    };
    setSubmissions(data.submissions || []);
    setAuthState("unlocked");
  }, []);

  const fetchSubmissions = useCallback(async () => {
    setLoadingList(true);
    try {
      await loadList();
    } catch {
      setLoginError("Unable to reach the server. Please refresh.");
    } finally {
      setLoadingList(false);
    }
  }, [loadList]);

  useEffect(() => {
    let active = true;
    fetch("/api/submissions?check=1", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 503) {
          setAuthState("misconfigured");
          return;
        }
        if (res.status === 401 || !res.ok) {
          setAuthState("locked");
          return;
        }
        const data = (await res.json()) as {
          ok?: boolean;
          authenticated?: boolean;
          submissions?: StoredSubmission[];
        };
        if (!active) return;
        if (!data.authenticated) {
          setAuthState("locked");
          return;
        }
        setSubmissions(data.submissions || []);
        setAuthState("unlocked");
      })
      .catch(() => {
        if (active) {
          setLoginError("Unable to reach the server. Please refresh.");
          setAuthState("locked");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setLoginError("Please enter the submissions password.");
      return;
    }
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.status === 503) {
        setAuthState("misconfigured");
        return;
      }
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setLoginError(err.error || "Incorrect password.");
        return;
      }
      setPassword("");
      await fetchSubmissions();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/submissions?logout=1", { method: "DELETE" });
    setSubmissions([]);
    setAuthState("locked");
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/submissions?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      setActionMsg("Entry removed.");
      setTimeout(() => setActionMsg(""), 2500);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return submissions;
    return submissions.filter((s) =>
      [s.name, s.phone, s.email, s.message, s.referenceId, s.source]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [submissions, search]);

  const handleExportCsv = () => {
    const headers = [
      "Submitted At",
      "Reference ID",
      "Name",
      "Phone",
      "Email",
      "Message",
      "Source",
      "Webhook Status",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
    ];
    const rows = filtered.map((s) =>
      [
        escapeCsv(formatDateTime(s.submittedAt)),
        escapeCsv(s.referenceId),
        escapeCsv(s.name),
        escapeCsv(s.phone),
        escapeCsv(s.email),
        escapeCsv(s.message || ""),
        escapeCsv(s.source),
        escapeCsv(s.webhookStatus),
        escapeCsv(s.utm_source || ""),
        escapeCsv(s.utm_medium || ""),
        escapeCsv(s.utm_campaign || ""),
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `global-navi-mumbai-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sentCount = useMemo(
    () => submissions.filter((s) => s.webhookStatus === "sent").length,
    [submissions]
  );

  return (
    <div className="min-h-screen bg-[#f4f5f5] font-futura-medium text-[#414143]">
      {/* Header */}
      <header className="bg-white border-b border-[#cecfd1]">
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/assets/logos/global-wordmark.webp"
                alt="Global Navi Mumbai"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <span className="hidden sm:inline-block h-5 w-px bg-[#cecfd1]" />
            <span className="hidden sm:inline-block text-xs uppercase tracking-[0.16em] text-[#515254]">
              Enquiry Submissions
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-3.5 py-2 border border-[#cecfd1] bg-white hover:border-[#f6851f] hover:text-[#f6851f] text-xs uppercase tracking-[0.14em] transition-colors"
            >
              Back to Site
            </Link>
            {authState === "unlocked" && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-2 bg-[#414143] hover:bg-[#231f20] text-white text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Lock
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        {authState === "checking" && (
          <div className="max-w-md mx-auto bg-white border border-[#cecfd1] p-8 text-center text-sm text-[#515254]">
            Verifying access...
          </div>
        )}

        {authState === "misconfigured" && (
          <div className="max-w-lg mx-auto bg-white border border-[#d43f27] p-8 space-y-3">
            <div className="text-xs uppercase tracking-[0.16em] text-[#d43f27]">
              Configuration Required
            </div>
            <h1 className="text-xl uppercase text-[#231f20]">
              Submissions Password Not Configured
            </h1>
            <p className="text-sm text-[#515254] leading-relaxed">
              Add <code className="px-1.5 py-0.5 bg-[#f4f5f5] text-[#231f20]">SUBMISSIONS_PASSWORD</code> in
              Hostinger Environment variables (or <code className="px-1.5 py-0.5 bg-[#f4f5f5] text-[#231f20]">.env.local</code>)
              and redeploy to access saved enquiry submissions.
            </p>
          </div>
        )}

        {authState === "locked" && (
          <div className="max-w-md mx-auto bg-white border border-[#cecfd1] shadow-sm p-6 sm:p-8 relative">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 gnm-gradient-bar" />
            <p className="text-xs uppercase tracking-[0.18em] text-[#f6851f] mb-1">
              Protected Access
            </p>
            <h1 className="text-2xl uppercase text-[#414143] mb-2">
              View Submissions
            </h1>
            <p className="text-sm text-[#515254] leading-relaxed mb-6">
              Enter your submissions password to view enquiries received from
              Global Navi Mumbai.
            </p>

            {loginError && (
              <div
                role="alert"
                className="mb-4 p-3 border border-[#d43f27] bg-[#d43f27]/10 text-[#d43f27] text-sm"
              >
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="submissions-password"
                  className="block text-xs uppercase tracking-[0.14em] text-[#414143] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="submissions-password"
                    type={showPw ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter SUBMISSIONS_PASSWORD"
                    className="w-full px-3.5 py-2.5 pr-16 text-base text-[#231f20] bg-white border border-[#cecfd1] focus:border-[#f6851f] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((p) => !p)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs uppercase tracking-wider text-[#515254] hover:text-[#f6851f] cursor-pointer"
                  >
                    {showPw ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full py-3 px-6 bg-[#f6851f] hover:bg-[#d43f27] disabled:opacity-60 text-white uppercase text-xs tracking-[0.16em] transition-colors cursor-pointer"
              >
                {loggingIn ? "Unlocking..." : "Unlock Submissions"}
              </button>
            </form>
          </div>
        )}

        {authState === "unlocked" && (
          <div className="space-y-6">
            {/* Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#cecfd1] p-5">
                <div className="text-xs uppercase tracking-[0.14em] text-[#515254]">
                  Total Enquiries
                </div>
                <div className="text-3xl text-[#f6851f] mt-1">
                  {submissions.length}
                </div>
              </div>
              <div className="bg-white border border-[#cecfd1] p-5">
                <div className="text-xs uppercase tracking-[0.14em] text-[#515254]">
                  Synced to Webhook / CRM
                </div>
                <div className="text-3xl text-[#414143] mt-1">{sentCount}</div>
              </div>
              <div className="bg-white border border-[#cecfd1] p-5">
                <div className="text-xs uppercase tracking-[0.14em] text-[#515254]">
                  Latest Enquiry
                </div>
                <div className="text-base text-[#231f20] mt-2">
                  {submissions[0]
                    ? formatDateTime(submissions[0].submittedAt)
                    : "No submissions yet"}
                </div>
              </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white border border-[#cecfd1] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-[220px] max-w-md">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, phone, email, ref ID..."
                  aria-label="Search submissions"
                  className="w-full px-3.5 py-2 text-base text-[#231f20] bg-[#f4f5f5]/60 border border-[#cecfd1] focus:border-[#f6851f] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {actionMsg && (
                  <span className="text-xs text-[#f6851f] uppercase tracking-wider">
                    {actionMsg}
                  </span>
                )}
                <button
                  type="button"
                  onClick={fetchSubmissions}
                  disabled={loadingList}
                  className="px-4 py-2 border border-[#cecfd1] bg-white hover:border-[#f6851f] hover:text-[#f6851f] text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  {loadingList ? "Refreshing..." : "Refresh"}
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filtered.length === 0}
                  className="px-4 py-2 bg-[#f6851f] hover:bg-[#d43f27] disabled:opacity-50 text-white text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  Export CSV
                </button>
              </div>
            </div>

            {/* Data View */}
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#cecfd1] p-12 text-center text-[#515254] text-sm">
                {submissions.length === 0
                  ? "No enquiries recorded yet. Submit the form on the home page to see entries here."
                  : "No matching enquiries found for your search."}
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden lg:block bg-white border border-[#cecfd1] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#cecfd1] bg-[#f4f5f5] text-[11px] uppercase tracking-[0.14em] text-[#515254]">
                        <th className="py-3.5 px-4">Date &amp; Time</th>
                        <th className="py-3.5 px-4">Ref ID</th>
                        <th className="py-3.5 px-4">Full Name</th>
                        <th className="py-3.5 px-4">Mobile</th>
                        <th className="py-3.5 px-4">Email</th>
                        <th className="py-3.5 px-4">Message</th>
                        <th className="py-3.5 px-4">CRM / Webhook</th>
                        <th className="py-3.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#cecfd1]/60 text-sm text-[#231f20]">
                      {filtered.map((s) => (
                        <tr key={s.id} className="hover:bg-[#fef1ea]/35">
                          <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#515254]">
                            {formatDateTime(s.submittedAt)}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap text-xs font-mono text-[#414143]">
                            {s.referenceId}
                          </td>
                          <td className="py-3.5 px-4 font-medium">{s.name}</td>
                          <td className="py-3.5 px-4 whitespace-nowrap">{s.phone}</td>
                          <td className="py-3.5 px-4">{s.email}</td>
                          <td className="py-3.5 px-4 max-w-[260px] text-[#515254]">
                            {s.message || "—"}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-0.5 text-[11px] uppercase tracking-wider ${
                                s.webhookStatus === "sent"
                                  ? "bg-[#f6851f]/15 text-[#f6851f]"
                                  : s.webhookStatus === "failed"
                                    ? "bg-[#d43f27]/15 text-[#d43f27]"
                                    : "bg-[#cecfd1]/40 text-[#515254]"
                              }`}
                            >
                              {s.webhookStatus === "sent"
                                ? "Synced"
                                : s.webhookStatus === "failed"
                                  ? `Failed${s.webhookHttpStatus ? ` (${s.webhookHttpStatus})` : ""}`
                                  : "Saved Only"}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(s.id)}
                              className="text-xs uppercase tracking-wider text-[#515254] hover:text-[#d43f27] cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Cards */}
                <div className="lg:hidden space-y-3">
                  {filtered.map((s) => (
                    <div
                      key={s.id}
                      className="bg-white border border-[#cecfd1] p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-base text-[#231f20]">{s.name}</div>
                          <div className="text-xs text-[#515254]">
                            {formatDateTime(s.submittedAt)} · {s.referenceId}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                            s.webhookStatus === "sent"
                              ? "bg-[#f6851f]/15 text-[#f6851f]"
                              : s.webhookStatus === "failed"
                                ? "bg-[#d43f27]/15 text-[#d43f27]"
                                : "bg-[#cecfd1]/40 text-[#515254]"
                          }`}
                        >
                          {s.webhookStatus === "sent"
                            ? "Synced"
                            : s.webhookStatus === "failed"
                              ? "Failed"
                              : "Saved Only"}
                        </span>
                      </div>

                      <div className="text-sm text-[#414143] space-y-0.5">
                        <div>Mobile: {s.phone}</div>
                        <div>Email: {s.email}</div>
                        {s.message && (
                          <div className="text-[#515254] pt-1">
                            Note: {s.message}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 border-t border-[#cecfd1]/60 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleDelete(s.id)}
                          className="text-xs uppercase tracking-wider text-[#515254] hover:text-[#d43f27] cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
