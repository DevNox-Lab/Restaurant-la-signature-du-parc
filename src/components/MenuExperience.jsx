import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Sun,
  Moon,
  Wine,
  GlassWater,
  Coffee,
  Cake,
  Leaf,
  UtensilsCrossed,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import ImageWithFallback from "./ImageWithFallback";
import { demoMenuCategories } from "../data/businessData";

const iconMap = { Sun, Moon, Wine, GlassWater, Coffee, Cake, Leaf, UtensilsCrossed };

const gradients = [
  "from-gold/80 to-gold-deep/80",
  "from-indigo-500/80 to-purple-600/80",
  "from-rose-400/80 to-red-500/80",
  "from-emerald-400/80 to-teal-600/80",
  "from-amber-400/80 to-orange-500/80",
  "from-pink-400/80 to-fuchsia-600/80",
  "from-lime-400/80 to-green-600/80",
  "from-sky-400/80 to-blue-600/80",
];

export default function MenuExperience() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 320,
      behavior: "smooth",
    });
  };

  return (
    <section id="menu" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-cream to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Menu Experience"
          subtitle="A curated preview of what awaits. Exact offerings may vary — this is a demo menu preview."
        />

        <p className="text-center text-xs text-warm-gray-light mb-8 -mt-8">
          ✦ Demo menu items — not the official menu of La Signature du Parc
        </p>

        {/* Desktop scroll arrows */}
        <div className="hidden md:flex justify-end gap-2 mb-4">
          <button
            onClick={() => scroll(-1)}
            className="p-2 rounded-full bg-white border border-gold/20 shadow-md hover:bg-gold/10 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} className="text-gold-deep" />
          </button>
          <button
            onClick={() => scroll(1)}
            className="p-2 rounded-full bg-white border border-gold/20 shadow-md hover:bg-gold/10 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} className="text-gold-deep" />
          </button>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory md:snap-none"
        >
          {demoMenuCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || UtensilsCrossed;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -8 }}
                className="card-3d flex-shrink-0 w-72 snap-center"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-black/5 border border-gold/10 h-full flex flex-col">
                  {/* Card header with gradient */}
                  <div
                    className={`relative h-32 bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}
                  >
                    {cat.image ? (
                      <ImageWithFallback
                        src={`/images/${cat.image}`}
                        alt={cat.title}
                        className="absolute inset-0 w-full h-full"
                        fallbackLabel={cat.title}
                      />
                    ) : null}
                    <div className="relative z-10 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon size={28} className="text-white" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-heading text-lg font-bold text-charcoal mb-3">
                      {cat.title}
                    </h3>
                    <ul className="space-y-2 flex-1">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-warm-gray"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-deep/40 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-warm-gray-light mt-3 italic">
                      Demo items only
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
