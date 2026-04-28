import React from "react";
import { motion } from "motion/react";
import { Rocket, Globe, Mail, Shield, CheckCircle, ArrowRight, Zap, Target } from "lucide-react";

export default function LaunchpadPage() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="container mx-auto px-6 py-20 text-center flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-blue-500/20 text-blue-500 rounded-2xl flex items-center justify-center mb-8 rotate-3"
        >
          <Rocket className="w-10 h-10" />
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black mb-8 italic uppercase tracking-tighter">VENTURE <br /><span className="bg-gradient-to-r from-blue-500 to-neon-cyan bg-clip-text text-transparent">LAUNCHPAD.</span></h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          The definitive rapid-start protocol for new businesses. We handle the 100+ technical steps required to launch a modern venture, so you can focus on your vision.
        </p>
        <div className="flex gap-4 mb-20 font-mono text-[10px] text-gray-500">
          <span>#STARTUP_READY</span> <span>#DOMAIN_SECURED</span> <span>#WORKSPACE_SYNC</span>
        </div>
      </section>

      <section className="container mx-auto px-6 mb-32">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card p-10 rounded-[3rem] border-white/5 space-y-8">
            <h2 className="text-3xl font-black italic uppercase">PHASE 01: ORIGIN</h2>
            <p className="text-gray-400">Everything you need to exist in the digital sphere, configured correctly from day zero.</p>
            <ul className="space-y-6">
              {[
                { title: "Domain & SSL Governance", desc: "Premium domain sourcing and multi-tier SSL implementation.", icon: <Globe /> },
                { title: "Professional Mail & Workspace", desc: "Google Workspace or M365 setup with custom routing.", icon: <Mail /> },
                { title: "Legal Tech Compliance", desc: "GDPR, Privacy Policy, and Cookies auto-governance.", icon: <Shield /> }
              ].map(item => (
                <li key={item.title} className="flex gap-4">
                   <div className="text-blue-500 mt-1">{item.icon}</div>
                   <div>
                     <div className="font-bold text-white">{item.title}</div>
                     <div className="text-sm text-gray-500 mt-1">{item.desc}</div>
                   </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-10 rounded-[3rem] border-white/5 space-y-8 bg-gradient-to-br from-blue-500/5 to-transparent">
            <h2 className="text-3xl font-black italic uppercase">PHASE 02: VELOCITY</h2>
            <p className="text-gray-400">Transforming your concept into a market-ready platform with built-in growth tools.</p>
            <ul className="space-y-6">
              {[
                { title: "MVP / Foundation Site", desc: "A high-conversion landing page or site to capture initial demand.", icon: <Zap /> },
                { title: "Strategic Roadmap", desc: "12-month tech and growth scaling strategy session.", icon: <Target /> },
                { title: "Analytics & Tracking", desc: "Full event mapping to understand every visitor movement.", icon: <CheckCircle /> }
              ].map(item => (
                <li key={item.title} className="flex gap-4">
                   <div className="text-neon-cyan mt-1">{item.icon}</div>
                   <div>
                     <div className="font-bold text-white">{item.title}</div>
                     <div className="text-sm text-gray-500 mt-1">{item.desc}</div>
                   </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white/5 py-24 px-6 border-y border-white/5">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl font-black italic mb-8 uppercase">FROM ZERO TO <br />MARKET-READY IN <span className="text-blue-500">7 DAYS.</span></h2>
          <p className="text-gray-400 mb-10 leading-relaxed text-lg">
            Don't waste weeks on domain problems or email configurations. Our Launchpad protocol gets your business active, secure, and professional in record time.
          </p>
          <button className="bg-white text-black px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto">
            START LAUNCHPAD <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
