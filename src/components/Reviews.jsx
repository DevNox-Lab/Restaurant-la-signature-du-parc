import { motion } from "framer-motion";
import { Star, MessageSquare } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { business, demoReviews } from "../data/businessData";

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={16}
          className={
            s <= rating
              ? "fill-gold-deep text-gold-deep"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}

function ReviewBreakdownBar({ stars, count, total }) {
  const pct = Math.round((count / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-charcoal w-6 text-right">
        {stars}
      </span>
      <Star size={14} className="fill-gold-deep text-gold-deep flex-shrink-0" />
      <div className="flex-1 h-2.5 bg-cream-dark rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-full rounded-full gradient-gold"
        />
      </div>
      <span className="text-xs text-warm-gray w-8">{count}</span>
    </div>
  );
}

export default function Reviews() {
  const { reviews } = business;

  return (
    <section id="reviews" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-dark pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Guests Are Saying"
          subtitle="La Signature du Parc is rated 4.4 stars on Google with 164 reviews."
          light
        />

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Overall rating card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass-dark rounded-3xl p-8 text-center lg:col-span-1"
          >
            <div className="text-6xl font-heading font-bold text-gradient-gold mb-2">
              {reviews.rating}
            </div>
            <StarRating rating={Math.round(reviews.rating)} />
            <p className="text-white/50 text-sm mt-2 mb-6">
              {reviews.total} Google Reviews
            </p>

            <div className="space-y-2.5">
              {[5, 4, 3, 2, 1].map((stars) => (
                <ReviewBreakdownBar
                  key={stars}
                  stars={stars}
                  count={reviews.breakdown[stars]}
                  total={reviews.total}
                />
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-center gap-2 text-gold-deep">
                <MessageSquare size={16} />
                <span className="text-sm font-semibold">
                  {reviews.breakdown[5]} five-star reviews
                </span>
              </div>
            </div>
          </motion.div>

          {/* Demo review cards */}
          <div className="lg:col-span-2 grid gap-5">
            {demoReviews.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card-3d glass-dark rounded-3xl p-6 border border-white/5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-charcoal font-bold text-sm">
                    {review.name.split(" ").pop().charAt(0)}
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-white">
                      {review.name}
                    </span>
                    <div className="mt-0.5">
                      <StarRating rating={review.rating} />
                    </div>
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed mb-3">
                  "{review.text}"
                </p>
                <p className="text-[10px] text-white/30 italic">
                  {review.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
