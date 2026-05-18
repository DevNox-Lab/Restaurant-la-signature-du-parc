import { motion } from "framer-motion";
import { TreePine, Sun, Wind } from "lucide-react";
import Button from "./Button";
import ImageWithFallback from "./ImageWithFallback";

export default function OutdoorSeating() {
  return (
    <section
      id="outdoor-seating"
      className="py-16 md:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-charcoal to-charcoal pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <TreePine size={14} />
              Outdoor Experience
            </div>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Dine Under the Open Sky
            </h2>

            <p className="text-base md:text-lg text-white/60 leading-relaxed mb-8 max-w-md">
              Enjoy lunch, dinner, or weekend brunch at the outdoor terrace of La
              Signature du Parc. Reserve your outdoor table ahead, especially on
              weekends when demand is highest.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {[
                { icon: TreePine, text: "Terrace Seating" },
                { icon: Sun, text: "Weekend Favourites" },
                { icon: Wind, text: "Fresh Air Dining" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-white/70"
                >
                  <item.icon size={16} className="text-emerald-400" />
                  {item.text}
                </div>
              ))}
            </div>

            <Button href="#reservations" className="text-base">
              Reserve Outdoor Seating
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-400/20"
            >
              <ImageWithFallback
                src="/images/outdoor-seating.jpg"
                alt="Outdoor seating at La Signature du Parc"
                className="w-full h-64 md:h-80 lg:h-[440px]"
                fallbackLabel="Outdoor Seating"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
