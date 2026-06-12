"use client";

import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    { label: "Projects", value: "10K+" },
    { label: "Developers", value: "5000+" },
    { label: "Stars", value: "2000+" },
    { label: "Downloads", value: "50K+" }
  ];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-panel p-8 sm:p-12 text-center"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                <motion.div
                  key={`count-${idx}`}
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-muted text-sm sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
