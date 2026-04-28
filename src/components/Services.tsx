import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { SERVICES } from "../constants";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-24 container mx-auto px-6" aria-label="Our services">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">WHAT WE <span className="text-neon-cyan neon-glow-cyan">DO</span></h2>
          <div className="w-24 h-1 bg-neon-magenta" aria-hidden="true" />
        </div>
        <div className="max-w-md">
          <p className="text-gray-400 mb-4 text-sm md:text-base">
            From IT infrastructure to brand-building, we provide end-to-end technology services for ambitious UK businesses. 
            One partner, one relationship, one point of contact.
          </p>
          <div className="flex gap-2 text-[10px] font-mono text-neon-cyan opacity-60">
            <span>#LONDON</span> <span>#BIRMINGHAM</span> <span>#MANCHESTER</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES.map((s, i) => (
          <Link key={s.title} to={s.path || "#"} aria-label={`Learn more about ${s.title}`}>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card h-full rounded-[2rem] p-8 group hover:border-neon-cyan/50 transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-8 transform translate-x-4 -translate-y-4 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-150" aria-hidden="true">
                {s.icon}
              </div>

              <div className="mb-6 inline-flex items-center gap-3">
                <div className="p-4 rounded-2xl bg-white/5 text-white" aria-hidden="true">
                  {s.icon}
                </div>
              </div>

              <div className="text-xs font-mono text-neon-cyan mb-2 tracking-tighter font-bold uppercase">{s.tag}</div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-gray-400 mb-8 line-clamp-3">
                {s.description}
              </p>

              <ul className="space-y-3 mb-8" aria-label={`${s.title} features`}>
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 text-neon-cyan font-bold text-sm group-hover:gap-4 transition-all uppercase tracking-widest mt-auto">
                Learn More <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
