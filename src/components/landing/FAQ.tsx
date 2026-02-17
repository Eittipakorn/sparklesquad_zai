"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need to clean before the cleaner comes?",
    answer: "Bestie, no. That defeats the whole point. We handle everything. You literally just open the door and let the magic happen. Our cleaners have seen it all – from 'I haven't cleaned in 6 months' to 'my roommate is a tornado.' Zero judgment, just results.",
  },
  {
    question: "What if I'm not home during the cleaning?",
    answer: "Totally fine! Key drop-off, smart lock access, under the mat (not recommended but we won't judge) – whatever works. We're basically cleaning ghosts. You come back and your place is spotless. It's like magic but with elbow grease.",
  },
  {
    question: "Is this legit? How do I know you won't steal my stuff?",
    answer: "We take this seriously. All cleaners are background-checked, insured, and thoroughly vetted. Your stuff is safe. Plus, we have a zero-tolerance policy for any sketchy behavior. We're building trust here, not breaking it.",
  },
  {
    question: "Can I cancel last minute?",
    answer: "We get it, life happens. Free cancellation up to 24 hours before your scheduled clean. After that, there's a $25 fee (we gotta pay our cleaners for the reserved time). But we try to be chill about rescheduling.",
  },
  {
    question: "How do I know the cleaner is actually good?",
    answer: "Every cleaner goes through our rigorous screening process. We check references, test their skills, and only keep the ones who actually care. Plus, you can rate your experience after each clean. Low performers don't last long.",
  },
  {
    question: "What if I'm not satisfied with the cleaning?",
    answer: "We've got your back. If something's not right, let us know within 24 hours and we'll send someone back to fix it – free of charge. We call it our 'You Deserve Better' guarantee. Because you do.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer: "Nope! Our cleaners come fully equipped with everything they need. Unless you have specific products you want us to use (we see you, eco-warriors), just sit back and relax.",
  },
  {
    question: "Can I request the same cleaner every time?",
    answer: "Absolutely! Once you find your perfect cleaner match, you can request them for future bookings. They'll learn your preferences and it becomes a whole vibe. Just note they might not always be available, but we'll always hook you up with someone great.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Questions You're Too Afraid To Ask 😅
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            No question is too weird. We've heard it all.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-slate-50 dark:bg-slate-800 px-6 rounded-xl border-0"
              >
                <AccordionTrigger className="text-left font-semibold text-slate-900 dark:text-white hover:no-underline hover:text-sky-500 dark:hover:text-sky-400 transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-400 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
