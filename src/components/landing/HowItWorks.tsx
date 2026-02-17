"use client";

import { motion } from "framer-motion";
import { Sparkles, Calendar, TreePalm } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Sparkles,
    title: "Pick Your Vibe",
    description: "Tell us how bad it is. No judgment, just solutions. Choose from our cleaning packages.",
  },
  {
    number: "02",
    icon: Calendar,
    title: "Lock In The Time",
    description: "Choose a slot that fits your chaotic schedule. We work around YOUR life, not the other way around.",
  },
  {
    number: "03",
    icon: TreePalm,
    title: "Touch Grass",
    description: "Go live your life. We handle the rest. Come back to paradise without lifting a finger.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Three Steps To A Clean Home{" "}
            <span className="text-slate-400">(Yes, Just Three)</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We kept it simple because your life is already complicated enough.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-sky-300 via-teal-300 to-violet-300" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center"
            >
              {/* Step number */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-mono text-slate-500 dark:text-slate-400">
                {step.number}
              </div>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-sky-400 to-teal-400 flex items-center justify-center mb-6 shadow-xl"
              >
                <step.icon className="w-10 h-10 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
