import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createBooking, fetchAvailability, type BookingPayload } from "../lib/api";
import { SERVICES, STYLISTS, type Stylist } from "../data/content";

const FLEX_STYLIST: Stylist = {
  id: "flex",
  name: "First available",
  role: "Concierge match",
  bio: "We assign the next open senior artist for your selected time.",
  image:
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=60",
};

const STYLIST_OPTIONS = [...STYLISTS, FLEX_STYLIST];

function todayISODate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${day}`;
}

type Props = {
  open: boolean;
  onClose: () => void;
};

export function BookingModal({ open, onClose }: Props) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(SERVICES[0]!.id);
  const [stylistId, setStylistId] = useState(STYLIST_OPTIONS[0]!.id);
  const [date, setDate] = useState(todayISODate());
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");
  const [available, setAvailable] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const loadSlots = useCallback(async () => {
    if (!date || !stylistId) return;
    setLoadingSlots(true);
    setError(null);
    setTimeSlot("");
    try {
      const res = await fetchAvailability({ date, stylistId });
      setAvailable(res.available ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load times");
      setAvailable([]);
    } finally {
      setLoadingSlots(false);
    }
  }, [date, stylistId]);

  useEffect(() => {
    if (!open) return;
    setSuccess(false);
    setError(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    void loadSlots();
  }, [open, loadSlots]);

  const canSubmit = useMemo(() => {
    return (
      fullName.trim().length > 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      /^\+?[0-9\s-]{8,}$/.test(phone) &&
      serviceId &&
      stylistId &&
      date &&
      timeSlot
    );
  }, [fullName, email, phone, serviceId, stylistId, date, timeSlot]);

  async function handleSubmit(e: import("react").FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    const payload: BookingPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      serviceId,
      stylistId,
      date,
      timeSlot,
      notes: notes.trim() || undefined,
    };
    try {
      await createBooking(payload);
      setSuccess(true);
      void loadSlots();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setSuccess(false);
    setError(null);
    setTimeSlot("");
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-matte/70 backdrop-blur-sm"
            aria-label="Close booking"
            onClick={handleClose}
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-matte/95 p-6 text-cream shadow-glass sm:rounded-3xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-gold">Concierge</p>
                <h3 className="mt-2 font-display text-3xl">Reserve your visit</h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-widest text-cream/70 hover:border-gold/40 hover:text-gold"
              >
                Close
              </button>
            </div>
            {success ? (
              <div className="py-10 text-center">
                <p className="font-serif text-xl text-cream/90">Your appointment is confirmed.</p>
                <p className="mt-3 text-sm text-cream/55">
                  A Lasea host will follow up shortly with calendar details.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-8 rounded-full bg-gold px-8 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-matte"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="text-cream/60">Full name</span>
                    <input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="text-cream/60">Phone</span>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                    />
                  </label>
                </div>
                <label className="block text-sm">
                  <span className="text-cream/60">Email</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-cream/60">Service</span>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-matte text-cream">
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="text-cream/60">Stylist</span>
                  <select
                    value={stylistId}
                    onChange={(e) => setStylistId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                  >
                    {STYLIST_OPTIONS.map((s) => (
                      <option key={s.id} value={s.id} className="bg-matte text-cream">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="text-cream/60">Date</span>
                  <input
                    type="date"
                    required
                    min={todayISODate()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                  />
                </label>
                <div>
                  <p className="text-sm text-cream/60">Time</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {loadingSlots && (
                      <span className="text-xs text-cream/45">Loading openings…</span>
                    )}
                    {!loadingSlots &&
                      available.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-widest transition ${
                            timeSlot === slot
                              ? "border-gold bg-gold/20 text-gold"
                              : "border-white/15 text-cream/70 hover:border-gold/35"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    {!loadingSlots && available.length === 0 && (
                      <span className="text-xs text-cream/45">
                        No openings for this selection—try another day or stylist.
                      </span>
                    )}
                  </div>
                </div>
                <label className="block text-sm">
                  <span className="text-cream/60">Notes (optional)</span>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none ring-gold/30 focus:ring-2"
                  />
                </label>
                {error && <p className="text-sm text-red-300/90">{error}</p>}
                <button
                  type="submit"
                  disabled={!canSubmit || submitting}
                  className="w-full rounded-full bg-gold py-3 text-xs font-semibold uppercase tracking-[0.25em] text-matte shadow-glow transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {submitting ? "Confirming…" : "Confirm appointment"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BookingSection({ onOpen }: { onOpen: () => void }) {
  return (
    <section
      id="booking"
      className="snap-section scroll-mt-28 bg-cream py-24 dark:bg-matte"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 text-center lg:flex-row lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Online booking</p>
          <h2 className="mt-4 font-display text-4xl text-matte dark:text-cream md:text-5xl">
            Your next hour of quiet luxury
          </h2>
          <p className="mt-4 max-w-xl font-serif text-lg text-matte/70 dark:text-cream/70">
            Choose your service, preferred artist, and time. We validate every slot in real
            time—no double bookings, no guesswork.
          </p>
          <button
            type="button"
            onClick={onOpen}
            className="mt-8 rounded-full bg-matte px-10 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-cream shadow-glass transition hover:bg-matte/90 dark:bg-gold dark:text-matte dark:hover:brightness-110"
          >
            Open booking panel
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="glass-light w-full max-w-md rounded-3xl border border-matte/10 p-8 text-left shadow-glass dark:border-white/10"
        >
          <p className="text-sm text-matte/65 dark:text-cream/65">
            Inside the panel: date picker, live openings, stylist selection, and secure
            confirmation. Built for busy calendars—and zero friction.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-matte/70 dark:text-cream/70">
            <li>· Live availability by stylist</li>
            <li>· Duplicate slot protection</li>
            <li>· Concierge follow-up on request</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
