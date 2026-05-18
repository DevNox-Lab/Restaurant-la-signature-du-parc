import { motion } from "framer-motion";
import {
  CalendarCheck,
  DoorClosed,
  TreePine,
  UtensilsCrossed,
  ShoppingBag,
  MapPin,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { business } from "../data/businessData";

const cards = [
  {
    icon: CalendarCheck,
    title: "Reserve a Table",
    desc: "Book lunch, dinner, or weekend dining in advance.",
    href: "#reservations",
    color: "from-gold to-gold-deep",
  },
  {
    icon: DoorClosed,
    title: "Private Dining",
    desc: "Inquire about the private dining room for special occasions.",
    href: "#private-dining",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: TreePine,
    title: "Outdoor Seating",
    desc: "Reserve a table in the outdoor seating area.",
    href: "#outdoor-seating",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    icon: UtensilsCrossed,
    title: "Catering",
    desc: "Ask about catering services for events and groups.",
    href: "#private-dining",
    color: "from-rose-400 to-rose-600",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    desc: "Call to place a takeaway order.",
    href: business.contact.phoneLink,
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: MapPin,
    title: "Get Directions",
    desc: "Navigate to the restaurant with Google Maps.",
    href: business.contact.googleMaps,
    external: true,
    color: "from-teal-400 to-teal-600",
  },
];

export default function SocialConversion() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="From Instagram Discovery to a Reserved Table"
          subtitle="Customers may discover the restaurant on Instagram or Google. This page gives them one premium destination to reserve, call, ask about private dining, view the experience, or get directions."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="card-3d group"
            >
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="block bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-black/5 border border-gold/10 h-full transition-all duration-300 group-hover:border-gold-deep/30"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform`}
                >
                  <card.icon size={24} className="text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-charcoal mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-warm-gray leading-relaxed">
                  {card.desc}
                </p>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
