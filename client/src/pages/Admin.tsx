import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  adminFetchBookings,
  adminLogin,
  adminUpdateBookingStatus,
  type AdminBooking,
} from "../lib/api";
import { clearAdminToken, getAdminToken, setAdminToken } from "../lib/adminAuth";

function todayISODate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(() => getAdminToken());
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [filterDate, setFilterDate] = useState(todayISODate());
  const [filterStatus, setFilterStatus] = useState("confirmed");
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setListError(null);
    try {
      const res = await adminFetchBookings(token, {
        date: filterDate || undefined,
        status: filterStatus,
      });
      setBookings(res.bookings);
    } catch (e) {
      setListError(e instanceof Error ? e.message : "Failed to load");
      if (e instanceof Error && e.message.includes("expired")) {
        clearAdminToken();
        setToken(null);
      }
    } finally {
      setLoading(false);
    }
  }, [token, filterDate, filterStatus]);

  useEffect(() => {
    if (token) void loadBookings();
  }, [token, loadBookings]);

  async function handleLogin(e: import("react").FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const { token: t } = await adminLogin(password);
      setAdminToken(t);
      setToken(t);
      setPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    clearAdminToken();
    setToken(null);
    setBookings([]);
  }

  async function setStatus(id: string, status: "confirmed" | "cancelled") {
    if (!token) return;
    setUpdatingId(id);
    try {
      await adminUpdateBookingStatus(token, id, status);
      await loadBookings();
    } catch (e) {
      setListError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setUpdatingId(null);
    }
  }

  if (!token) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-matte px-6 text-cream">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur-xl">
          <Link
            to="/"
            className="text-xs uppercase tracking-[0.25em] text-gold hover:text-nude"
          >
            ← Back to site
          </Link>
          <p className="mt-6 text-[10px] uppercase tracking-[0.35em] text-gold">Staff only</p>
          <h1 className="mt-2 font-display text-3xl">Lasea Admin</h1>
          <p className="mt-2 text-sm text-cream/55">Sign in to view and manage appointments.</p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <label className="block text-sm">
              <span className="text-cream/60">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none ring-gold/30 focus:ring-2"
                autoComplete="current-password"
              />
            </label>
            {loginError && <p className="text-sm text-red-300/90">{loginError}</p>}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-gold py-3 text-xs font-semibold uppercase tracking-[0.25em] text-matte disabled:opacity-50"
            >
              {loggingIn ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-cream text-matte dark:bg-matte dark:text-cream">
      <header className="border-b border-matte/10 px-6 py-5 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold">Lasea</p>
            <h1 className="font-display text-2xl">Appointment desk</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.2em] text-matte/60 hover:text-gold dark:text-cream/60"
            >
              Public site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-matte/15 px-4 py-2 text-xs uppercase tracking-widest hover:border-gold/40 dark:border-white/15"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-wrap items-end gap-4 rounded-2xl border border-matte/10 bg-white/60 p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <label className="text-sm">
            <span className="text-matte/60 dark:text-cream/60">Date</span>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="mt-1 block rounded-lg border border-matte/15 bg-transparent px-3 py-2 dark:border-white/15"
            />
          </label>
          <label className="text-sm">
            <span className="text-matte/60 dark:text-cream/60">Status</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="mt-1 block rounded-lg border border-matte/15 bg-transparent px-3 py-2 dark:border-white/15"
            >
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="all">All</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => void loadBookings()}
            className="rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-matte"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setFilterDate("")}
            className="text-xs uppercase tracking-widest text-matte/50 hover:text-gold dark:text-cream/50"
          >
            All dates
          </button>
        </div>

        {listError && <p className="mt-4 text-sm text-red-600 dark:text-red-300">{listError}</p>}
        {loading && <p className="mt-8 text-sm text-matte/50 dark:text-cream/50">Loading…</p>}

        {!loading && bookings.length === 0 && (
          <p className="mt-12 text-center font-serif text-lg text-matte/50 dark:text-cream/50">
            No appointments for this filter.
          </p>
        )}

        <ul className="mt-8 space-y-4">
          {bookings.map((b) => (
            <li
              key={b.id}
              className={`rounded-2xl border p-5 shadow-glass ${
                b.status === "cancelled"
                  ? "border-matte/10 opacity-60 dark:border-white/10"
                  : "border-matte/10 dark:border-white/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl">{b.fullName}</p>
                  <p className="mt-1 text-sm text-gold">
                    {b.date} · {b.timeSlot}
                  </p>
                  <p className="mt-2 text-sm text-matte/70 dark:text-cream/70">
                    {b.serviceLabel} · {b.stylistLabel}
                  </p>
                  <p className="mt-2 text-sm">
                    <a className="hover:text-gold" href={`tel:${b.phone}`}>
                      {b.phone}
                    </a>
                    {" · "}
                    <a className="hover:text-gold" href={`mailto:${b.email}`}>
                      {b.email}
                    </a>
                  </p>
                  {b.notes && (
                    <p className="mt-2 text-sm italic text-matte/55 dark:text-cream/55">
                      {b.notes}
                    </p>
                  )}
                  <span
                    className={`mt-3 inline-block rounded-full px-3 py-0.5 text-[10px] uppercase tracking-widest ${
                      b.status === "confirmed"
                        ? "bg-gold/20 text-gold"
                        : "bg-matte/10 text-matte/50 dark:bg-white/10 dark:text-cream/50"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {b.status === "confirmed" ? (
                    <button
                      type="button"
                      disabled={updatingId === b.id}
                      onClick={() => void setStatus(b.id, "cancelled")}
                      className="rounded-full border border-red-400/40 px-4 py-2 text-xs uppercase tracking-widest text-red-700 hover:bg-red-50 dark:text-red-300"
                    >
                      Cancel
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={updatingId === b.id}
                      onClick={() => void setStatus(b.id, "confirmed")}
                      className="rounded-full border border-gold/40 px-4 py-2 text-xs uppercase tracking-widest text-gold"
                    >
                      Restore
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
