import { motion } from "framer-motion";

const variants = {
  primary:
    "gradient-gold text-charcoal font-semibold shadow-lg hover:shadow-xl hover:brightness-110",
  secondary:
    "bg-white/90 text-charcoal border border-gold-deep/30 font-semibold hover:bg-gold/20 hover:border-gold-deep/50",
  outline:
    "bg-transparent border-2 border-gold-deep text-gold-deep font-semibold hover:bg-gold-deep hover:text-white",
  dark:
    "bg-charcoal text-white font-semibold hover:bg-charcoal-light shadow-lg",
  ghost:
    "bg-transparent text-gold-deep font-semibold hover:bg-gold/10 underline-offset-4 hover:underline",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  target,
  rel,
  type = "button",
  fullWidth = false,
}) {
  const base = `inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm transition-all duration-300 cursor-pointer ${
    fullWidth ? "w-full" : ""
  } ${variants[variant] || variants.primary} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={base}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={base}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
