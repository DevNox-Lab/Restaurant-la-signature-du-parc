import { motion } from "framer-motion";
import {
  CalendarCheck,
  Phone,
  DoorClosed,
  MapPin,
  Camera,
} from "lucide-react";
import Button from "./Button";
import { business } from "../data/businessData";

const actions = [
  {
    label: "Reserve a Table",
    href: "#reservations",
    icon: CalendarCheck,
    variant: "primary",
  },
  {
    label: "Call Now",
    href: business.contact.phoneLink,
    icon: Phone,
    variant: "secondary",
  },
  {
    label: "Ask About Private Dining",
    href: "#private-dining",
    icon: DoorClosed,
    variant: "secondary",
  },
  {
    label: "Get Directions",
    href: business.contact.googleMaps,
    icon: MapPin,
    variant: "outline",
    external: true,
  },
  {
    label: "Follow on Instagram",
    href: business.contact.instagram,
    icon: Camera,
    variant: "ghost",
    external: true,
  },
];

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 gradient-dark pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/images/logo-header.png"
            alt="La Signature du Parc"
            className="h-14 md:h-16 w-auto mx-auto mb-6"
          />

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Reserve your next lunch, dinner, or private dining experience.
          </h2>

          <p className="text-base md:text-lg text-white/50 leading-relaxed mb-10 max-w-xl mx-auto">
            Open daily from 12 PM to midnight. Located on Boulevard Mohamed
            Zerktouni, Mohammedia.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
            {actions.map((action) => (
              <Button
                key={action.label}
                href={action.href}
                variant={action.variant}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                className="text-sm sm:text-base"
              >
                <action.icon size={18} />
                {action.label}
              </Button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
