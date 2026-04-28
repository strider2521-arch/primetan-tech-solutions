import React from "react";
import { motion } from "motion/react";
import { Shield, CheckCircle, MapPin, Search, Lock, Zap } from "lucide-react";
import { LOCATIONS } from "../constants";

export default function MSPPage() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="container mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <div className="flex gap-4 mb-6">
            {LOCATIONS.map(loc => (
              <span key={loc} className="flex items-center gap-1 text-[10px] font-mono text-neon-cyan px-2 py-1 rounded bg-neon-cyan/5 border border-neon-cyan/20 uppercase tracking-tighter">
                <MapPin className="w-2 h-2" /> {loc}_CORE
              </span>
            ))}
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-8 italic">MANAGED IT <br /><span className="text-neon-cyan neon-glow-cyan">FOR THE ELITE.</span></h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            We provide enterprise-grade infrastructure management for small and medium businesses. Our proactive protocols ensure 99.9% uptime and impenetrable security across our hubs in London, Birmingham, and Manchester.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {[
            { icon: <Search className="w-5 h-5" />, title: "Proactive Audit", desc: "Weekly vulnerability scans and network health checks." },
            { icon: <Lock className="w-5 h-5" />, title: "Encrypted Backups", desc: "Immutable off-site storage for your mission critical data." },
            { icon: <Zap className="w-5 h-5" />, title: "Instant Response", desc: "Dedicated local engineers ready for on-site mobilization." },
            { icon: <Shield className="w-5 h-5" />, title: "Endpoint Security", desc: "Next-gen AI protection on every device in your network." }
          ].map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-2xl border-white/5"
            >
              <div className="text-neon-cyan mb-4">{item.icon}</div>
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white/5 py-24 border-y border-white/5 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic">LOCAL ON-SITE <br />SUPPORT MAPPING</h2>
            <p className="text-gray-400">
              Unlike remote-only providers, PRIMETAN maintains physical presence in the UK's major tech hubs. If the cloud fails, our boots are on the ground in London, Manchester, and Birmingham.
            </p>
            <ul className="space-y-4">
              {[
                "London: Shoreditch & City Core Coverage",
                "Manchester: MediaCity & Spinngfields Rapid Response",
                "Birmingham: Digbeth & Colmore Row Logistics"
              ].map(point => (
                <li key={point} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-neon-cyan" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square glass-card rounded-full flex items-center justify-center p-12 overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.1),transparent_70%)]" />
               <div className="relative z-10 text-center">
                 <div className="text-6xl font-black text-neon-cyan mb-2">15m</div>
                 <div className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500">Avg. Critical Response</div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
