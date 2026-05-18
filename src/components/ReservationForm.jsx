import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ImageWithFallback from "./ImageWithFallback";

const seatingOptions = ["Indoor", "Outdoor", "Private Dining"];

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
    seating: "Indoor",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservations"
      className="py-16 md:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 gradient-dark pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Reserve Your Table"
          subtitle="Request a reservation for lunch, dinner, outdoor seating, or private dining. We'll confirm your booking."
          light
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block rounded-3xl overflow-hidden shadow-2xl glow-gold border border-white/10"
          >
            <ImageWithFallback
              src="/images/dinner-table.jpg"
              alt="Dinner table at La Signature du Parc"
              className="w-full h-[540px]"
              fallbackLabel="Fine Dining"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-dark rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full gradient-gold flex items-center justify-center shadow-lg">
                      <Check size={36} className="text-charcoal" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white mb-3">
                      Reservation Requested
                    </h3>
                    <p className="text-white/60 max-w-sm mx-auto mb-6">
                      Thank you, {form.name || "guest"}! This is a demo
                      confirmation. In production, the restaurant would confirm
                      your reservation.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-gold-deep hover:text-gold text-sm font-semibold underline underline-offset-4 transition-colors"
                    >
                      Make Another Reservation
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all"
                          placeholder="+212 ..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                          Guests
                        </label>
                        <select
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all"
                        >
                          <option value="" className="text-charcoal">Select</option>
                          {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                            <option key={n} value={n} className="text-charcoal">
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                          Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                          Time
                        </label>
                        <input
                          type="time"
                          name="time"
                          value={form.time}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                        Seating Preference
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {seatingOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, seating: opt })
                            }
                            className={`px-5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                              form.seating === opt
                                ? "gradient-gold text-charcoal shadow-md"
                                : "bg-white/10 text-white/70 border border-white/10 hover:border-gold-deep/30"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">
                        Occasion or Notes
                      </label>
                      <textarea
                        name="notes"
                        value={form.notes}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-gold-deep/50 focus:ring-1 focus:ring-gold-deep/30 transition-all resize-none"
                        placeholder="Birthday, anniversary, business dinner..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 gradient-gold text-charcoal font-bold rounded-2xl shadow-lg text-base transition-all hover:shadow-xl"
                    >
                      <CalendarCheck size={20} />
                      Request Reservation
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
