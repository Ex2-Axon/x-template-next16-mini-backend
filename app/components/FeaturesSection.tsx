"use client";

import { motion } from "framer-motion";
import { Zap, Globe, Code, Heart, Sparkles, Layers } from "lucide-react";

interface FeaturesSectionProps {
  config: {
    title: string;
    description: string;
  };
}

export default function FeaturesSection({ config }: FeaturesSectionProps) {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Blazing Fast",
      description: "Optimized performance with Next.js 16 and Turbopack",
    },
    {
      icon: <Globe className="w-8 h-8 text-secondary" />,
      title: "Global Ready",
      description: "Built for worldwide deployment on any platform",
    },
    {
      icon: <Code className="w-8 h-8 text-accent" />,
      title: "Clean Code",
      description: "TypeScript-first architecture with best practices",
    },
    {
      icon: <Layers className="w-8 h-8 text-primary" />,
      title: "Modern Stack",
      description: "Tailwind CSS 4, Framer Motion, and Lucide Icons",
    },
    {
      icon: <Heart className="w-8 h-8 text-secondary" />,
      title: "Loved by Devs",
      description: "Designed for developer happiness and productivity",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-accent" />,
      title: "Beautiful UI",
      description: "Stunning animations and modern design",
    },
  ];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-black text-foreground mb-4">{config.title}</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">{config.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
              }}
              whileHover={{
                y: -10,
                scale: 1.03 }}
              className="glass-panel p-8"
            >
              <div className="mb-6 p-4 bg-surface rounded-2xl inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
