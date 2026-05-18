import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, CalendarCheck } from "lucide-react";
import { business, navLinks } from "../data/businessData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMobileNav = useCallback((e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.body.style.overflow = "";
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 350);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo — full horizontal brand logo on sm+, icon-only on mobile */}
          <a href="#home" className="flex-shrink-0">
            <img
              src="/images/logo-header.png"
              alt="La Signature du Parc"
              className="hidden sm:block h-11 md:h-14 w-auto"
            />
            <img
              src="/images/logo-header.png"
              alt="La Signature du Parc"
              className="sm:hidden h-10 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-charcoal/80 hover:text-gold-deep transition-colors rounded-xl hover:bg-gold/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={business.contact.phoneLink}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-charcoal border border-gold-deep/30 rounded-2xl hover:bg-gold/10 transition-all"
            >
              <Phone size={15} />
              Call Now
            </a>
            <a
              href="#reservations"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold gradient-gold text-charcoal rounded-2xl shadow-md hover:shadow-lg hover:brightness-110 transition-all"
            >
              <CalendarCheck size={15} />
              Reserve
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-charcoal hover:bg-gold/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass border-t border-white/20 overflow-hidden"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNav(e, link.href)}
                  className="px-4 py-3 text-base font-medium text-charcoal/80 hover:text-gold-deep hover:bg-gold/10 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gold/20">
                <a
                  href={business.contact.phoneLink}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold border border-gold-deep/30 rounded-2xl text-charcoal hover:bg-gold/10 transition-all"
                >
                  <Phone size={16} />
                  Call Now
                </a>
                <a
                  href="#reservations"
                  onClick={(e) => handleMobileNav(e, "#reservations")}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold gradient-gold text-charcoal rounded-2xl shadow-md"
                >
                  <CalendarCheck size={16} />
                  Reserve a Table
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
