"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Crown, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  onBookNow: () => void;
}

const services = [
  {
    icon: Zap,
    name: "Basic Reset",
    price: 79,
    description: "Quick tidy-up for when your place is 'fine' but not fine fine.",
    features: ["Dusting & wiping", "Vacuuming", "Bathroom refresh", "Kitchen tidy"],
    popular: false,
  },
  {
    icon: Sparkles,
    name: "Deep Clean",
    price: 149,
    description: "For when you've been ignoring that one corner for months.",
    features: ["Everything in Basic", "Deep scrubbing", "Appliance cleaning", "Window cleaning"],
    popular: true,
  },
  {
    icon: Crown,
    name: "The Full Glow Up",
    price: 249,
    description: "Move-out ready or just main character behavior.",
    features: ["Everything in Deep", "Inside cabinets", "Baseboards & vents", "Grout cleaning"],
    popular: false,
  },
  {
    icon: Building2,
    name: "Commercial/Office",
    price: null,
    description: "Your workspace deserves better. Period.",
    features: ["Custom packages", "Flexible scheduling", "Team discounts", "After-hours service"],
    popular: false,
  },
];

export function Services({ onBookNow }: ServicesProps) {
  return (
    <section className="py-20 px-4 gradient-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            We Handle The Mess, You Handle Your Life 💅
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Choose your vibe. We've got options for every level of chaos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative p-6 rounded-2xl border shadow-lg hover:shadow-xl transition-all duration-300 ${
                service.popular
                  ? "bg-gradient-to-br from-sky-50 to-teal-50 dark:from-slate-800 dark:to-slate-900 border-sky-300 dark:border-sky-700"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-sky-400 to-teal-400 text-white text-sm font-medium rounded-full shadow-lg">
                  Most Popular 🔥
                </div>
              )}

              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center mb-4 shadow-lg">
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
                {service.name}
              </h3>

              <div className="mb-4">
                {service.price ? (
                  <span className="text-3xl font-bold gradient-text">${service.price}</span>
                ) : (
                  <span className="text-xl font-semibold text-slate-600 dark:text-slate-400">
                    Custom Quote
                  </span>
                )}
                {service.price && (
                  <span className="text-slate-500 dark:text-slate-400 text-sm ml-1">starting</span>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <Sparkles className="w-4 h-4 text-sky-400 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                onClick={onBookNow}
                className={`w-full ${
                  service.popular
                    ? "bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-500 hover:to-teal-500 text-white"
                    : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100"
                }`}
              >
                Book Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
