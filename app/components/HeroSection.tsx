"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  config: {
    title: string;
    description: string;
  };
}

export default function HeroSection({ config }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section className="relative hero-backdrop">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-32 sm:pt-28 sm:pb-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-surface/90 border border-border px-6 py-3 text-muted backdrop-blur-xl">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span className="text-sm font-semibold">Now with Full Animations</span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              {config.title}
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-2xl text-muted max-w-3xl mx-auto mb-10"
          >
            {config.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm sm:text-lg font-bold text-background shadow-xl shadow-primary/30"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border-2 border-border bg-surface/80 backdrop-blur-xl px-8 py-4 text-sm sm:text-lg font-semibold text-foreground"
            >
              View Documentation
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 sm:left-20 w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-primary/20 blur-3xl"
          animate={{
            x: [0, 40, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            ease: "easeInOut" as const,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-32 right-10 sm:right-32 w-40 sm:w-56 h-40 sm:h-56 rounded-full bg-secondary/20 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut" as const,
            repeat: Infinity,
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-16 sm:w-24 h-16 sm:h-24 rounded-full bg-accent/20 blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            ease: "easeInOut" as const,
            repeat: Infinity,
            delay: 2,
          }}
        />
      </div>
    </section>
  );
}
