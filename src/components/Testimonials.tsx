import { motion } from "motion/react";
import { Quote, MapPin, Star } from "lucide-react";
import { TESTIMONIALS } from "../constants";

export default function Testimonials() {
  return (
    <section className="py-24 container mx-auto px-6" aria-label="Client testimonials">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">TRUSTED BY <span className="text-neon-cyan neon-glow-cyan">BUSINESSES</span></h2>
        <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
        <p className="text-gray-400 max-w-xl mx-auto">
          Real results from real UK businesses. Here's what our clients say about working with PRIMETAN.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.author}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 border-white/5 relative group hover:border-neon-cyan/30 transition-all"
          >
            <Quote className="w-10 h-10 text-neon-cyan/20 absolute top-6 right-6" aria-hidden="true" />
            
            {/* Star Rating */}
            <div className="flex gap-1 mb-4" aria-label="5 star rating">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-neon-cyan text-neon-cyan" aria-hidden="true" />
              ))}
            </div>

            <div className="mb-6">
              <p className="text-gray-300 leading-relaxed text-sm italic">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
            <div className="border-t border-white/5 pt-6 mt-6">
              <div className="font-bold text-white">{t.author}</div>
              <div className="text-sm text-gray-500">{t.role}</div>
              <div className="flex items-center gap-1 mt-2 text-[10px] font-mono text-neon-cyan uppercase tracking-wider">
                <MapPin className="w-3 h-3" aria-hidden="true" /> {t.location}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
