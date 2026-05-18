import { motion } from "framer-motion";
import {
  DoorClosed,
  Users,
  UtensilsCrossed,
  Heart,
  Plane,
  PartyPopper,
  Phone,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import ImageWithFallback from "./ImageWithFallback";
import Button from "./Button";
import { business } from "../data/businessData";

const highlights = [
  { icon: DoorClosed, label: "Private Dining Room" },
  { icon: UtensilsCrossed, label: "Catering Services" },
  { icon: Users, label: "Group Events" },
  { icon: Heart, label: "Family-Friendly Meals" },
  { icon: Plane, label: "Tourists Welcome" },
  { icon: PartyPopper, label: "Special Occasions" },
];

export default function PrivateDining() {
  return (
    <section
      id="private-dining"
      className="py-16 md:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-white to-cream pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Private Dining, Groups & Catering"
          subtitle="Host your next celebration, business dinner, or family gathering in an exclusive private setting."
        />

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="card-3d bg-white rounded-2xl p-4 shadow-md border border-gold/10 text-center"
                >
                  <h.icon
                    size={24}
                    className="mx-auto mb-2 text-gold-deep"
                  />
                  <span className="text-xs font-semibold text-charcoal">
                    {h.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                href={business.contact.phoneLink}
                className="text-base"
              >
                <Phone size={18} />
                Ask About Private Dining
              </Button>
              <Button
                href="#reservations"
                variant="secondary"
                className="text-base"
              >
                Reserve a Table
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl glow-gold border-2 border-white/30">
              <ImageWithFallback
                src="/images/private-dining.jpg"
                alt="Private dining room at La Signature du Parc"
                className="w-full h-64 md:h-80 lg:h-96"
                fallbackLabel="Private Dining Room"
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 glass px-4 py-3 rounded-2xl shadow-lg"
            >
              <span className="text-sm font-bold text-charcoal">
                ✦ Private Events & Catering
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
