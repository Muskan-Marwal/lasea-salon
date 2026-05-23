import { Link } from "react-router-dom";
import { SALON } from "../data/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-matte py-14 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-[0.25em] text-gold">LASEA</p>
          <p className="mt-3 max-w-xs text-sm text-cream/55">
            Luxury beauty for Mumbai women who lead with grace.
          </p>
        </div>
        <div className="flex flex-wrap gap-10 text-sm text-cream/60">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-cream/35">Explore</p>
            <a className="block hover:text-gold" href="#about">
              About
            </a>
            <a className="block hover:text-gold" href="#services">
              Services
            </a>
            <a className="block hover:text-gold" href="#booking">
              Booking
            </a>
            <Link className="block hover:text-gold" to="/admin">
              Staff login
            </Link>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-cream/35">Social</p>
            <a className="block hover:text-gold" href={SALON.instagram}>
              Instagram
            </a>
            <span className="block text-cream/35">Pinterest</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <p className="mt-6 text-center text-xs text-cream/35">
          © {new Date().getFullYear()} {SALON.name}. Crafted for premium beauty experiences.
        </p>
      </div>
    </footer>
  );
}
