"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CtaSectionProps {
  config: {
    title: string;
    description: string;
  };
}

export default function CtaSection({ config }: CtaSectionProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center glass-panel p-10 sm:p-16"
        >
          <h2 className="text-3xl sm:text-5xl font-black text-foreground mb-6">{config.title}</h2>
          <p className="text-lg text-muted mb-10 max-w-2xl mx-auto">{config.description}</p>
          <motion.button
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-10 py-5 text-base sm:text-xl font-bold text-background shadow-xl shadow-primary/30 mx-auto"
          >
            Get Started for Free
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
