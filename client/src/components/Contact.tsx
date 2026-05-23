import { useState } from "react";
import { motion } from "framer-motion";
import { submitContact } from "../lib/api";
import { SALON } from "../data/content";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: import("react").FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErr(null);
    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setStatus("ok");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("err");
      setErr(error instanceof Error ? error.message : "Failed to send");
    }
  }

  return (
    <section id="contact" className="snap-section scroll-mt-28 bg-matte py-24 text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Visit</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Concierge desk</h2>
          <div className="mt-8 space-y-4 font-serif text-lg text-cream/75">
            <p>{SALON.address}</p>
            <p>
              <a className="hover:text-gold" href={`tel:${SALON.phone.replace(/\s/g, "")}`}>
                {SALON.phone}
              </a>
            </p>
            <p>
              <a className="hover:text-gold" href={`mailto:${SALON.email}`}>
                {SALON.email}
              </a>
            </p>
            <p className="text-sm uppercase tracking-[0.2em] text-cream/45">{SALON.hours}</p>
          </div>
          <div className="mt-8 flex gap-4 text-xs uppercase tracking-[0.25em]">
            <a className="text-gold hover:text-nude" href={SALON.instagram}>
              Instagram
            </a>
            <span className="text-cream/25">|</span>
            <span className="text-cream/50">Pinterest</span>
          </div>
        </motion.div>
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-glass backdrop-blur-xl"
        >
          <p className="text-sm text-cream/60">Send a note to our front desk.</p>
          <label className="mt-6 block text-sm">
            <span className="text-cream/55">Name</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none ring-gold/30 focus:ring-2"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="text-cream/55">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none ring-gold/30 focus:ring-2"
            />
          </label>
          <label className="mt-4 block text-sm">
            <span className="text-cream/55">Message</span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none ring-gold/30 focus:ring-2"
            />
          </label>
          {err && <p className="mt-3 text-sm text-red-300/90">{err}</p>}
          {status === "ok" && (
            <p className="mt-3 text-sm text-gold/90">Received. We will reply shortly.</p>
          )}
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 w-full rounded-full bg-gold py-3 text-xs font-semibold uppercase tracking-[0.25em] text-matte transition hover:brightness-110 disabled:opacity-40"
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
