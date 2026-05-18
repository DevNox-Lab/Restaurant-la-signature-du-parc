import { motion } from "framer-motion";
import {
  Star,
  MessageSquare,
  Clock,
  DoorClosed,
  TreePine,
  CalendarCheck,
} from "lucide-react";

const stats = [
  {
    icon: Star,
    value: "4.4",
    label: "Google Rating",
    accent: "from-amber-400 to-yellow-500",
  },
  {
    icon: MessageSquare,
    value: "164",
    label: "Reviews",
    accent: "from-gold to-gold-deep",
  },
  {
    icon: Clock,
    value: "12 PM – 12 AM",
    label: "Open Daily",
    accent: "from-emerald-400 to-emerald-600",
  },
  {
    icon: DoorClosed,
    value: "Private",
    label: "Dining Room",
    accent: "from-purple-400 to-purple-600",
  },
  {
    icon: TreePine,
    value: "Outdoor",
    label: "Seating Available",
    accent: "from-teal-400 to-teal-600",
  },
  {
    icon: CalendarCheck,
    value: "Reservations",
    label: "Accepted",
    accent: "from-gold-deep to-gold-dark",
  },
];

export default function TrustStats() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-white to-cream pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="card-3d bg-white rounded-3xl p-5 md:p-6 shadow-lg shadow-black/5 border border-gold/10 text-center"
            >
              <div
                className={`w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br ${stat.accent} flex items-center justify-center mb-3 shadow-md`}
              >
                <stat.icon size={22} className="text-white" />
              </div>
              <div className="font-heading text-xl md:text-2xl font-bold text-charcoal mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-warm-gray font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
