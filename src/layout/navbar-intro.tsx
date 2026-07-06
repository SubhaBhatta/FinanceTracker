import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur-xl transition duration-300">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <Link
            className="group flex items-center gap-3 focus:outline-none"
            to="/"
            aria-label="Spendee home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-sm border border-white/20 bg-white text-[11px] font-black tracking-tight text-black shadow-[0_0_32px_rgba(255,255,255,0.18)]">
              S
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.32em] text-white/90 transition group-hover:text-white">
              Spendee
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            <a href="#features" className="hover:text-white transition duration-200">
              Features
            </a>
            <a href="#security" className="hover:text-white transition duration-200">
              Security
            </a>
            <Link to="/terms" className="hover:text-white transition duration-200">
              Legal
            </Link>
          </nav>

          {/* Desktop Call to Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="text-xs font-semibold uppercase tracking-wider text-white/80 hover:text-white px-3 py-1.5 transition"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black hover:bg-white/90 transition"
            >
              <Sparkles size={11} className="text-black/80" />
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg border border-white/10 bg-white/[0.02] text-white/80 hover:text-white transition focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (Glassmorphic Slide-Down) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/5 bg-[#09090b]/95 backdrop-blur-2xl px-6 py-6 space-y-6">
          <nav className="flex flex-col gap-4 text-xs font-semibold uppercase tracking-wider text-white/60">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition"
            >
              Features
            </a>
            <a
              href="#security"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition"
            >
              Security
            </a>
            <Link
              to="/terms"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition"
            >
              Legal
            </Link>
          </nav>

          <div className="h-px bg-white/5" />

          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg border border-white/10 bg-white/[0.02] py-2.5 text-xs font-semibold uppercase tracking-wider text-white/80 transition"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-white/95 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
