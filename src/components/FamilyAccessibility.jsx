import { motion } from "framer-motion";
import {
  Baby,
  Accessibility,
  CreditCard,
  Smartphone,
  UtensilsCrossed,
  Armchair,
  DoorOpen,
  Heart,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  { icon: Heart, label: "Family Friendly", color: "from-rose-400 to-rose-500" },
  { icon: UtensilsCrossed, label: "Kids' Menu", color: "from-amber-400 to-amber-500" },
  { icon: Armchair, label: "High Chairs", color: "from-blue-400 to-blue-500" },
  { icon: Baby, label: "Changing Tables", color: "from-pink-400 to-pink-500" },
  { icon: DoorOpen, label: "Wheelchair-Accessible Entrance", color: "from-emerald-400 to-emerald-500" },
  { icon: Accessibility, label: "Wheelchair-Accessible Seating", color: "from-teal-400 to-teal-500" },
  { icon: Accessibility, label: "Wheelchair-Accessible Toilet", color: "from-cyan-400 to-cyan-500" },
  { icon: CreditCard, label: "Credit & Debit Cards", color: "from-violet-400 to-violet-500" },
  { icon: Smartphone, label: "NFC Mobile Payments", color: "from-indigo-400 to-indigo-500" },
];

export default function FamilyAccessibility() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-cream to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Family-Friendly & Fully Accessible"
          subtitle="Everyone is welcome. La Signature du Parc is equipped with accessibility features, family amenities, and modern payment options."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="card-3d bg-white rounded-3xl p-5 shadow-md border border-gold/10 text-center"
            >
              <div
                className={`w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-3 shadow-md`}
              >
                <feat.icon size={22} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-charcoal leading-tight">
                {feat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
