import { motion } from "framer-motion";

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  align = "center",
}) {
  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${alignClass}`}
    >
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-warm-gray"}`}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-4 flex items-center gap-2 justify-center">
        <span className="block h-px w-12 bg-gold-deep/40" />
        <span className="block h-1.5 w-1.5 rounded-full bg-gold-deep" />
        <span className="block h-px w-12 bg-gold-deep/40" />
      </div>
    </motion.div>
  );
}
