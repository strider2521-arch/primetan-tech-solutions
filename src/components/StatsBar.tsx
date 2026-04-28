import { motion } from "motion/react";
import { SOCIAL_PROOF } from "../constants";

export default function StatsBar() {
  return (
    <section className="py-16 bg-white/5 border-y border-white/5 px-6" aria-label="Company statistics">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {SOCIAL_PROOF.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-black text-white mb-1">{stat.number}</div>
              <div className="text-xs text-gray-500 font-mono uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
