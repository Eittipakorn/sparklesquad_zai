"use client";

import { motion } from "framer-motion";
import { Shirt, Bath, UtensilsCrossed, Clock } from "lucide-react";

const painPoints = [
  {
    icon: Shirt,
    title: "The Laundry Mountain",
    description: "That pile of laundry? It's been there for 3 weeks. We see you.",
  },
  {
    icon: Bath,
    title: "Bathroom Situation",
    description: "Your bathroom lowkey smells funky. No cap.",
  },
  {
    icon: UtensilsCrossed,
    title: "Sink Drama",
    description: "Dishes in the sink since last Tuesday? That's not aesthetic.",
  },
  {
    icon: Clock,
    title: "No Time To Adult",
    description: "You work 60-hour weeks. You don't have time to adult today.",
  },
];

export function PainPoints() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Real Talk: Your Apartment Needs Help 😬
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We're not judging (okay, maybe a little). But seriously, let us handle it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center mb-4 shadow-lg">
                <point.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
                {point.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
