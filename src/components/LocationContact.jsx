import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Car,
  Hash,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import ImageWithFallback from "./ImageWithFallback";
import Button from "./Button";
import { business } from "../data/businessData";

export default function LocationContact() {
  return (
    <section id="location" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-white to-cream pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Find Us in Mohammedia"
          subtitle="Located at Le Joyau du Parc on Boulevard Mohamed Zerktouni. Free parking available."
        />

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gold/10">
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Address
                    </h4>
                    <p className="text-sm text-warm-gray leading-relaxed">
                      {business.location.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Phone
                    </h4>
                    <a
                      href={business.contact.phoneLink}
                      className="text-sm text-gold-deep hover:underline font-medium"
                    >
                      {business.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Hours
                    </h4>
                    <p className="text-sm text-warm-gray">
                      {business.hours.schedule}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Navigation size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Coordinates
                    </h4>
                    <p className="text-sm text-warm-gray">
                      {business.location.latitude}, {business.location.longitude}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Hash size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Plus Code
                    </h4>
                    <p className="text-sm text-warm-gray">
                      {business.location.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0">
                    <Car size={20} className="text-gold-deep" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal text-sm mb-0.5">
                      Parking
                    </h4>
                    <p className="text-sm text-warm-gray">
                      {business.parking.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                href={business.contact.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm"
              >
                <MapPin size={16} />
                Open in Google Maps
              </Button>
              <Button
                href={business.contact.phoneLink}
                variant="secondary"
                className="text-sm"
              >
                <Phone size={16} />
                Call {business.contact.phone}
              </Button>
            </div>
          </motion.div>

          {/* Image / map side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl glow-gold border-2 border-white/30 mb-4">
              <ImageWithFallback
                src="/images/location-restaurant.jpg"
                alt="Restaurant la signature du parc exterior"
                className="w-full h-64 md:h-80 lg:h-96"
                fallbackLabel="Restaurant Location"
              />
            </div>

            {/* Embedded map */}
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gold/10 h-64">
              <iframe
                title="Restaurant la signature du parc location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d${business.location.longitude}!3d${business.location.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7b7c8a80386d7%3A0x2b8b499c455783e5!2sRestaurant%20la%20signature%20du%20parc!5e0!3m2!1sen!2sma!4v1`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
