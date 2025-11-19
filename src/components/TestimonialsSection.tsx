import React from "react";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "The attention to detail is simply unmatched. It's not just a website; it's an experience.",
    author: "Sarah Jenkins",
    role: "CTO, TechFlow",
  },
  {
    quote:
      "Our conversion rates doubled within a month of launching. The ROI is incredible.",
    author: "Michael Chen",
    role: "Founder, StartUp Inc",
  },
  {
    quote:
      "Professional, creative, and technically brilliant. The perfect partner for our growth.",
    author: "Elena Rodriguez",
    role: "Director, Creative Arts",
  },
  {
    quote:
      "They took our vague vision and turned it into a masterpiece. Highly recommended.",
    author: "David Smith",
    role: "CEO, Future Systems",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          Trusted by Visionaries
        </h2>
      </div>

      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-secondary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-secondary to-transparent z-10" />

        <motion.div
          className="flex gap-8 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="w-[400px] p-8 rounded-2xl bg-background shadow-sm border border-border/50 flex-shrink-0"
            >
              <p className="text-lg italic mb-6 text-muted-foreground">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {t.author[0]}
                </div>
                <div>
                  <h4 className="font-bold">{t.author}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
