import { motion } from "framer-motion";
import {
  Crown,
  Heart,
  Sparkles,
  Sofa,
  Volume2,
  Coffee,
  Wine,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import ImageWithFallback from "./ImageWithFallback";

const atmospheres = [
  { title: "Upmarket", icon: Crown, color: "from-gold to-gold-deep" },
  { title: "Romantic", icon: Heart, color: "from-rose-400 to-rose-600" },
  { title: "Trendy", icon: Sparkles, color: "from-violet-400 to-violet-600" },
  { title: "Cosy", icon: Sofa, color: "from-amber-400 to-amber-600" },
  { title: "Quiet", icon: Volume2, color: "from-slate-400 to-slate-600" },
  { title: "Casual", icon: Coffee, color: "from-emerald-400 to-emerald-600" },
  { title: "Bar on Site", icon: Wine, color: "from-purple-400 to-purple-600" },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-dark pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The Signature Experience"
          subtitle="A refined atmosphere where every detail is curated for comfort, elegance, and memorable moments."
          light
        />

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-2xl glow-gold border border-white/10"
          >
            <ImageWithFallback
              src="/images/restaurant-interior.jpg"
              alt="Interior of Restaurant la signature du parc"
              className="w-full h-64 md:h-80 lg:h-96"
              fallbackLabel="Restaurant Interior"
            />
          </motion.div>

          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {atmospheres.map((atm, i) => (
                <motion.div
                  key={atm.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="card-3d glass-dark rounded-3xl p-5 text-center cursor-default"
                >
                  <div
                    className={`w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br ${atm.color} flex items-center justify-center mb-3 shadow-md`}
                  >
                    <atm.icon size={22} className="text-white" />
                  </div>
                  <span className="text-sm font-semibold text-white/90">
                    {atm.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
