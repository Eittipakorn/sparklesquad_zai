"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Jamie",
    age: 27,
    location: "Chicago",
    quote: "My apartment went from 'depression den' to 'pinterest aesthetic' in 2 hours. No cap, I almost cried.",
    rating: 5,
    avatar: "🧑",
  },
  {
    name: "Alex",
    age: 24,
    location: "Brooklyn",
    quote: "I literally booked this while procrastinating at work. 10/10 would recommend.",
    rating: 5,
    avatar: "👨",
  },
  {
    name: "Morgan",
    age: 31,
    location: "Austin",
    quote: "The cleaner was so nice about my mess. I felt zero judgment. Just pure healing.",
    rating: 5,
    avatar: "👩",
  },
  {
    name: "Taylor",
    age: 26,
    location: "Seattle",
    quote: "My mom visited unexpectedly and I didn't panic. That's never happened before.",
    rating: 5,
    avatar: "🧑‍🦱",
  },
  {
    name: "Jordan",
    age: 29,
    location: "Denver",
    quote: "Worth every penny. My bathroom hasn't been this clean since I moved in. And I've lived here 3 years.",
    rating: 5,
    avatar: "👩‍🦰",
  },
  {
    name: "Casey",
    age: 25,
    location: "Portland",
    quote: "Finally, a cleaning service that gets it. No awkward small talk, just vibes and clean surfaces.",
    rating: 5,
    avatar: "🧔",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 px-4 gradient-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Don't Take Our Word For It{" "}
            <span className="text-slate-400">(We're Biased)</span> 💅
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Real reviews from real people who were once just as skeptical as you.
          </p>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={testimonial.name} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{testimonial.avatar}</span>
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">
                              {testimonial.name}, {testimonial.age}
                            </p>
                            <p className="text-sm text-slate-500">{testimonial.location}</p>
                          </div>
                        </div>
                        <Quote className="w-8 h-8 text-sky-300" />
                      </div>

                      <div className="flex gap-1 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      <p className="text-slate-600 dark:text-slate-400 italic">
                        "{testimonial.quote}"
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4" />
          <CarouselNext className="hidden md:flex -right-4" />
        </Carousel>
      </div>
    </section>
  );
}
