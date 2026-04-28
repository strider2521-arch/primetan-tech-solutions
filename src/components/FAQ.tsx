import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../constants";

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  const id = q.replace(/\s+/g, "-").toLowerCase();

  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${id}`}
        id={`faq-question-${id}`}
      >
        <span className="font-bold text-white group-hover:text-neon-cyan transition-colors pr-4">{q}</span>
        <ChevronDown 
          className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          aria-hidden="true" 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p 
              className="text-gray-400 pb-6 leading-relaxed"
              id={`faq-answer-${id}`}
              role="region"
              aria-labelledby={`faq-question-${id}`}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 container mx-auto px-6" aria-label="Frequently asked questions">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">FREQUENTLY <span className="text-neon-cyan neon-glow-cyan">ASKED</span></h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
          <p className="text-gray-400 max-w-xl mx-auto">
            Everything you need to know about working with PRIMETAN. Still have questions? <a href="#contact" className="text-neon-cyan hover:underline">Get in touch</a>.
          </p>
        </div>

        <div className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
          {FAQS.map((faq, index) => (
            <FAQItem 
              key={faq.q} 
              q={faq.q} 
              a={faq.a} 
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-neon-cyan transition-colors font-mono"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            STILL HAVE QUESTIONS? CONTACT OUR TEAM
          </a>
        </div>
      </div>
    </section>
  );
}
