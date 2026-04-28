import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../constants";

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white/5 border-y border-white/5 px-6" aria-label="Why choose PRIMETAN">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">WHY <span className="text-neon-cyan neon-glow-cyan">PRIMETAN?</span></h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
          <p className="text-gray-400 max-w-xl mx-auto">
            We're not just another IT provider. Here's what sets us apart — and why UK businesses trust us with their technology.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-neon-cyan/20 transition-all" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
