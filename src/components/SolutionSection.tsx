import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Globe, Smartphone } from "lucide-react";

const solutions = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for speed with next-gen frameworks ensuring instant load times.",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "Enterprise-grade security protocols baked into every layer of development.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description:
      "CDN-backed infrastructure ready to serve users from anywhere on Earth.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Responsive interfaces that feel native on every device and screen size.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } },
};

export const SolutionSection = () => {
  return (
    <section className="min-h-screen py-24 bg-background flex flex-col justify-center">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            The <span className="text-primary">Perfect Formula</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            We combine aesthetics with engineering excellence to deliver
            products that perform.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {solutions.map((sol, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="p-8 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <sol.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{sol.title}</h3>
              <p className="text-muted-foreground">{sol.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
