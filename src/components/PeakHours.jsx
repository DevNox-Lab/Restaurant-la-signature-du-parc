import { motion } from "framer-motion";
import { TrendingUp, Clock, CalendarCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { business } from "../data/businessData";

export default function PeakHours() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-white to-cream pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Weekend Demand Is Strong — Reserve Ahead"
          subtitle="Weekend afternoons and evenings are the busiest times. Secure your table in advance to avoid waiting."
        />

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Peak chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gold/10"
          >
            <h3 className="font-heading text-xl font-bold text-charcoal mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-gold-deep" />
              Peak Busyness Insights
            </h3>

            <div className="space-y-4">
              {business.peakTimes.map((peak, i) => (
                <motion.div
                  key={`${peak.day}-${peak.time}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-28 flex-shrink-0">
                    <span className="text-sm font-semibold text-charcoal">
                      {peak.day}
                    </span>
                    <br />
                    <span className="text-xs text-warm-gray">{peak.time}</span>
                  </div>

                  <div className="flex-1 h-6 bg-cream-dark rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${peak.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className={`h-full rounded-full ${
                        peak.score >= 95
                          ? "bg-gradient-to-r from-red-400 to-red-500"
                          : peak.score >= 85
                          ? "bg-gradient-to-r from-orange-400 to-amber-500"
                          : "bg-gradient-to-r from-gold to-gold-deep"
                      }`}
                    />
                  </div>

                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      peak.score >= 95
                        ? "bg-red-100 text-red-700"
                        : peak.score >= 85
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gold/20 text-gold-deep"
                    }`}
                  >
                    {peak.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <div className="card-3d bg-white rounded-3xl p-6 shadow-lg border border-gold/10">
                <Clock size={28} className="text-gold-deep mb-3" />
                <h4 className="font-heading text-lg font-bold text-charcoal mb-2">
                  Sunday Afternoon Is Peak
                </h4>
                <p className="text-sm text-warm-gray leading-relaxed">
                  Sunday 3–5 PM reaches the highest busyness scores, with 4 PM
                  hitting the maximum. Reserve ahead for weekend lunch or
                  afternoon dining.
                </p>
              </div>

              <div className="card-3d bg-white rounded-3xl p-6 shadow-lg border border-gold/10">
                <CalendarCheck size={28} className="text-gold-deep mb-3" />
                <h4 className="font-heading text-lg font-bold text-charcoal mb-2">
                  Saturday Night Dining
                </h4>
                <p className="text-sm text-warm-gray leading-relaxed">
                  Saturday evenings (9–10 PM) see strong late dining traffic.
                  Secure your dinner reservation, outdoor table, or private
                  dining room in advance.
                </p>
              </div>

              <div className="card-3d bg-white/80 rounded-3xl p-6 shadow-md border border-gold/20">
                <p className="text-sm text-warm-gray leading-relaxed mb-4">
                  A dedicated website helps capture reservation demand before
                  customers arrive or call — converting online visitors into
                  confirmed bookings.
                </p>
                <Button href="#reservations" className="text-sm">
                  Reserve a Table Now
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
