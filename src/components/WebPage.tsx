import React from "react";
import { motion } from "motion/react";
import { Camera, Video, Layout, Share2, Instagram, Utensils, Zap, BarChart } from "lucide-react";

export default function WebPage() {
  return (
    <div className="pt-24 min-h-screen">
      <section className="container mx-auto px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <div className="inline-block px-3 py-1 rounded bg-neon-magenta/10 border border-neon-magenta/30 text-neon-magenta text-[10px] font-mono mb-6 tracking-widest uppercase">
            Performance & Promotion Architecture
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 italic">WEBSITES + <br /><span className="text-neon-magenta neon-glow-magenta">AMPLIFICATION.</span></h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            We don't just build websites; we create digital engines that dominate search and social. From high-performance React builds to professional storytelling through photo and video.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { icon: <Layout className="w-6 h-6" />, title: "Full-Stack Dev", desc: "React and Next.js platforms optimized for speed, conversion, and global SEO." },
            { icon: <Camera className="w-6 h-6" />, title: "Content Capture", desc: "Professional photography for your team, products, or venue." },
            { icon: <Video className="w-6 h-6" />, title: "Cinematic Media", desc: "4K video production for social media, ads, and brand storytelling." }
          ].map((item, i) => (
            <div key={item.title} className="glass-card p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden group hover:border-neon-magenta/40 transition-all">
              <div className="text-neon-magenta mb-6 bg-neon-magenta/10 w-fit p-3 rounded-2xl group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold mb-4 italic uppercase tracking-tight">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="glass-card rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
              <Utensils className="w-full h-full rotate-12" />
            </div>
            
            <div className="max-w-2xl relative z-10">
              <div className="flex items-center gap-2 text-neon-magenta mb-6 font-mono text-xs font-bold tracking-widest uppercase">
                <Instagram className="w-4 h-4" /> Case Study: Hospitality Promotion
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 italic italic uppercase">RESTAURANT <br />SOCIAL DOMINANCE.</h2>
              <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                We've managed and scaled social media presence for leading restaurants in London and Manchester. Our strategy combines high-end food photography with viral-ready short-form video content.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-black text-white italic">+240%</div>
                  <div className="text-xs text-gray-500 font-mono uppercase mt-1">Organic Engagement</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white italic">4.2M</div>
                  <div className="text-xs text-gray-500 font-mono uppercase mt-1">Impressions Delivered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-black italic uppercase">THE PROMOTION STACK</h2>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "PPC Management", icon: <BarChart className="w-4 h-4" /> },
            { label: "Organic Growth", icon: <Share2 className="w-4 h-4" /> },
            { label: "Influencer Outreach", icon: <Instagram className="w-4 h-4" /> },
            { label: "AI Search SEO", icon: <Zap className="w-4 h-4" /> }
          ].map(tool => (
            <div key={tool.label} className="p-4 rounded-xl border border-white/5 bg-white/2 flex items-center gap-3 text-xs font-bold text-gray-400 hover:text-white hover:border-white/20 transition-all cursor-default">
              <span className="text-neon-magenta">{tool.icon}</span>
              {tool.label}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
