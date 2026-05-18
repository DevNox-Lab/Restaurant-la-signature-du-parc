import { motion } from "framer-motion";
import {
  Star,
  MessageSquare,
  DoorClosed,
  TreePine,
  Clock,
} from "lucide-react";
import Button from "./Button";
import ImageWithFallback from "./ImageWithFallback";
import { business, heroContent, trustBadges } from "../data/businessData";

const floatingBadges = [
  { text: "4.4★ Rating", icon: Star, pos: "top-4 -left-4 md:-left-8" },
  { text: "164 Reviews", icon: MessageSquare, pos: "top-1/4 -right-4 md:-right-10" },
  { text: "Private Dining", icon: DoorClosed, pos: "bottom-1/3 -left-6 md:-left-12" },
  { text: "Outdoor Seating", icon: TreePine, pos: "-bottom-2 right-4 md:right-8" },
  { text: "Open Until Midnight", icon: Clock, pos: "bottom-8 -left-2 md:-left-6" },
];

const badgeIcons = {
  Star,
  MessageSquare,
  CalendarCheck: Star,
  DoorClosed,
  TreePine,
  TrendingUp: Star,
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 md:pt-0"
    >
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-gold-deep/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cream-dark/40 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gold/15 border border-gold/30 text-gold-deep text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <img src="/images/logo-header.png" alt="" className="h-5 w-auto" />
              {business.shortLabel}
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.1] mb-6">
              {heroContent.headline.split("Mohammedia")[0]}
              <span className="text-gradient-gold">Mohammedia</span>
            </h1>

            <p className="text-base md:text-lg text-warm-gray leading-relaxed mb-8 max-w-lg">
              {heroContent.subheadline}
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {trustBadges.map((badge) => (
                <motion.span
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + Math.random() * 0.3 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-gold/20 text-xs font-medium text-charcoal shadow-sm"
                >
                  {badge.text}
                </motion.span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="#reservations" className="text-base px-8 py-4">
                Reserve a Table
              </Button>
              <Button
                href="#private-dining"
                variant="secondary"
                className="text-base px-8 py-4"
              >
                Ask About Private Dining
              </Button>
              <Button
                href={business.contact.googleMaps}
                variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base"
              >
                Get Directions
              </Button>
            </div>
          </motion.div>

          {/* Right — Floating 3D image card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[440px] rounded-3xl overflow-hidden shadow-2xl glow-gold border-2 border-white/30">
                  <ImageWithFallback
                    src="/images/hero-restaurant.jpg"
                    alt="Restaurant la signature du parc interior"
                    className="w-full h-full"
                    fallbackLabel="La Signature du Parc"
                  />
                </div>
              </motion.div>

              {/* Floating mini badges */}
              {floatingBadges.map((badge, i) => (
                <motion.div
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className={`absolute ${badge.pos} z-10`}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }}
                    className="glass px-3 py-2 rounded-2xl shadow-lg flex items-center gap-2"
                  >
                    <badge.icon size={14} className="text-gold-deep" />
                    <span className="text-xs font-semibold text-charcoal whitespace-nowrap">
                      {badge.text}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
