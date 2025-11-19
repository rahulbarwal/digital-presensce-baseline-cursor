import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

export const ProblemSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1]);
  const x = useTransform(scrollYProgress, [0.2, 0.5], [-100, 0]);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-foreground text-background py-20 overflow-hidden"
    >
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div style={{ opacity, x }} className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 blur-2xl rounded-full" />
          <img
            src="https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=1000"
            alt="Chaos and confusion"
            className="relative rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        <motion.div style={{ opacity, scale }} className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Drowning in <br />
            <span className="text-red-500">Digital Noise?</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            In a world saturated with content, standing out isn't just an
            option—it's survival. Generic templates and lackluster designs are
            costing you attention, trust, and revenue.
          </p>
          <div className="flex gap-4">
            <div className="h-1 w-20 bg-red-500 rounded-full" />
            <div className="h-1 w-10 bg-gray-700 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
