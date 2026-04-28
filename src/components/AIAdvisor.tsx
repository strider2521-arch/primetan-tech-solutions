import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { Send, Bot, Sparkles, Camera, Globe, Monitor, Film, Instagram, Code, Shield, Users, Zap } from "lucide-react";

interface Response {
  keywords: string[];
  content: string;
}

const AI_RESPONSES: Response[] = [
  {
    keywords: ["it support", "managed it", "it help", "computer", "network", "server", "tech support", "infrastructure"],
    content: "PRIMETAN's Managed IT Services are designed to be your complete technology backbone. We handle 24/7 network monitoring, cybersecurity, cloud management (M365 & Google Workspace), hardware procurement, and employee onboarding/offboarding — all with UK-based engineers in London, Birmingham, and Manchester. Our proactive approach means we catch issues before they affect your business, so you can focus on growth, not IT headaches."
  },
  {
    keywords: ["small business", "smb", "small", "startup", "starting out", "new business"],
    content: "Small businesses are at the heart of what we do at PRIMETAN. We offer a dedicated remote-first IT support package tailored specifically for businesses without an internal IT team — covering help desk, proactive monitoring, cybersecurity essentials, cloud management, and backup & recovery. Plus, our Venture Launchpad Protocol can take you from zero to fully operational with domain, email, website, and security in just 7 days. It's enterprise-grade support, built for businesses that are on the move."
  },
  {
    keywords: ["website", "web development", "web design", "ecommerce", "e-commerce", "shopify", "online store", "site"],
    content: "Your website is your most powerful sales tool, and at PRIMETAN we build high-performance, conversion-optimised sites using modern frameworks like React and Next.js. Whether you need a custom web application, an e-commerce store on Shopify or WooCommerce, or a complete brand identity with UI/UX design, we deliver results — not just pretty pages. Most projects launch within 2-4 weeks, and we include SEO optimisation and analytics as standard."
  },
  {
    keywords: ["photography", "photograph", "photo", "product shoot", "product photo", "commercial photography"],
    content: "PRIMETAN's photography service covers everything from commercial product shots for your e-commerce store to brand and corporate shoots that capture your company's identity. We also do professional team headshots, website hero photography, and social media content. Every image is colour-graded and retouched to perfection — ready for web, print, or social. Your brand deserves visuals that stop the scroll."
  },
  {
    keywords: ["videography", "video", "film", "reel", "tiktok", "youtube", "brand film", "corporate video", "explainer"],
    content: "Video is the most engaging content format, and PRIMETAN's videography service delivers professional results. We produce brand films, customer testimonials, explainer videos, company overviews, and short-form content optimised for Instagram Reels, TikTok, LinkedIn, and YouTube. From concept to final edit, we handle everything — scripting, filming, direction, and post-production. Let's tell your story in motion."
  },
  {
    keywords: ["social media", "instagram", "linkedin", "facebook", "content", "marketing", "digital marketing"],
    content: "PRIMETAN creates scroll-stopping visual content for every major platform — Instagram, LinkedIn, TikTok, Facebook, and more. We produce professional photography, short-form video, and branded assets that build your presence and drive engagement. Combined with our web development services, we can give you a complete digital ecosystem: a stunning website backed by a consistent, high-quality social media presence that converts followers into customers."
  },
  {
    keywords: ["cybersecurity", "security", "hack", "ransomware", "data breach", "gdpr", "compliance", "protect"],
    content: "Cybersecurity is built into everything PRIMETAN does. We take a layered approach: endpoint protection, threat detection, employee security awareness training, and compliance audits. Our Business Pro and Enterprise plans include SOC monitoring for round-the-clock threat surveillance. We help you achieve GDPR compliance and build resilience against ransomware and data breaches — because your data and reputation are worth protecting."
  },
  {
    keywords: ["venture launchpad", "launchpad", "7 days", "from scratch", "new venture", "starting a business"],
    content: "The Venture Launchpad Protocol is one of our most popular offerings — and for good reason. In just 7 days, PRIMETAN takes your new venture from concept to fully operational: domain registration, professional email setup (M365 or Google), a 5-page responsive website, basic cybersecurity hardening, cloud storage, and CRM integration (HubSpot or Zoho). Plus, you get one month of post-launch support. We've had clients taking orders before their competitors even registered a domain."
  },
  {
    keywords: ["how much", "pricing", "cost", "price", "expensive", "afford", "budget", "cheap"],
    content: "At PRIMETAN, we believe in transparent, value-driven partnerships. Our services are tailored to your specific needs — whether that's managed IT support, web development, photography, videography, or a full IT + web package. We offer flexible month-to-month options with no long-term lock-in contracts, and every engagement starts with a conversation about what you actually need. The best way to get a clear picture is to book a free consultation — no obligation, just honest advice about what will work for your business."
  },
  {
    keywords: ["response time", "sla", "how fast", "urgent", "emergency", "downtime", "critical"],
    content: "When your systems go down, every minute counts. PRIMETAN's support structure is built around getting you back up and running as quickly as possible. Our UK-based engineers prioritise urgent issues and work fast to resolve them. We have physical hubs in London, Birmingham, and Manchester with on-site support available, plus remote support nationwide. Our proactive monitoring means we often detect and resolve issues before you even notice them."
  },
  {
    keywords: ["london", "birmingham", "manchester", "uk", "location", "onsite", "on-site", "remote"],
    content: "PRIMETAN has physical hubs in London, Birmingham, and Manchester with on-site engineers available in all three cities. Remote support is available nationwide across the entire UK. Whether you're a London law firm, a Birmingham retailer, or a Manchester healthcare practice, we've got you covered with real, UK-based engineers — no offshore call centres, no language barriers, just genuine accountability."
  },
  {
    keywords: ["free trial", "trial", "try", "test", "obligation", "commitment", "contract", "month to month"],
    content: "We're confident you'll love working with PRIMETAN, which is why we offer a 14-day free trial with full access to our support team and monitoring tools — no credit card required, no commitment. After that, we offer flexible month-to-month and annual billing options with no long-term lock-in contracts. We earn your business every month by delivering exceptional service. That's the PRIMETAN promise."
  },
  {
    keywords: ["it audit", "audit", "assessment", "review", "health check", "infrastructure review"],
    content: "Our Free IT Audit is the perfect starting point. PRIMETAN's engineers will conduct a comprehensive assessment of your current technology infrastructure — network, security posture, backup systems, hardware lifecycle, and software licensing. You'll receive a detailed report with findings and actionable recommendations. No obligation to proceed, just clarity on where you stand and what could be improved. It's amazing what we uncover."
  },
  {
    keywords: ["microsoft 365", "m365", "office 365", "google workspace", "email", "cloud", "migration"],
    content: "PRIMETAN handles the full setup, migration, and ongoing administration of Microsoft 365 and Google Workspace environments. From email configuration and data migration to security policy enforcement and user management, we ensure your collaboration tools are secure, reliable, and optimised for productivity. Our quarterly business reviews include a health check of your cloud environment to keep everything running at peak performance."
  },
  {
    keywords: ["hello", "hi", "hey", "greetings", "good morning", "good afternoon"],
    content: "Welcome to PRIMETAN! I'm your AI brand ambassador, and I'm here to help you explore how we can support your business. We offer managed IT services, web development, professional photography and videography, social media content, cybersecurity, and our rapid Venture Launchpad Protocol. What aspect of your business would you like to discuss? I'm here to give you honest, helpful guidance."
  }
];

const FALLBACK_RESPONSES = [
  "That's a great question! At PRIMETAN, we bring together IT support, web development, photography, videography, and digital content under one roof — so you have a single partner for your entire technology ecosystem. Whether you need 24/7 IT monitoring, a new website, professional product photography, or social media content that drives engagement, we've got the expertise. What area are you most interested in?",
  "PRIMETAN is built differently. We're both a managed service provider and a creative agency — meaning we handle everything from your server infrastructure to your brand's visual identity. Our UK-based team serves London, Birmingham, and Manchester with on-site support, and we offer remote support nationwide. The best part? One relationship, one point of contact, no juggling multiple vendors. What can I help you explore?",
  "Every business is unique, and at PRIMETAN we tailor our approach to match. Our services span managed IT support, web development (React, Next.js, Shopify, WooCommerce), commercial photography and videography, social media content creation, cybersecurity, and our 7-day Venture Launchpad Protocol for new businesses. We'd love to understand what you're working on and point you in the right direction.",
  "What sets PRIMETAN apart is our full-stack capability. We bridge the gap between IT infrastructure and creative digital services — so you get enterprise-grade technology support alongside stunning websites and visual content, all from one trusted team. No offshore call centres, no hidden complexity, just real UK-based experts who care about your business. What would you like to know more about?"
];

export default function AIAdvisor() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const usedResponseIndices = useRef<Set<number>>(new Set());
  const usedFallbackIndices = useRef<Set<number>>(new Set());

  const getResponse = useCallback((userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    // Find matching responses based on keywords
    const matchingIndices = AI_RESPONSES
      .map((resp, idx) => ({ idx, matchCount: resp.keywords.filter(kw => lowerInput.includes(kw)).length }))
      .filter(m => m.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount);

    if (matchingIndices.length > 0) {
      // Try to find an unused matching response
      for (const match of matchingIndices) {
        if (!usedResponseIndices.current.has(match.idx)) {
          usedResponseIndices.current.add(match.idx);
          return AI_RESPONSES[match.idx].content;
        }
      }
      // All matching responses used, reset and use the best match
      usedResponseIndices.current.clear();
      usedResponseIndices.current.add(matchingIndices[0].idx);
      return AI_RESPONSES[matchingIndices[0].idx].content;
    }

    // No keyword match — use fallback
    const availableFallbacks = FALLBACK_RESPONSES
      .map((_, idx) => idx)
      .filter(idx => !usedFallbackIndices.current.has(idx));

    if (availableFallbacks.length === 0) {
      usedFallbackIndices.current.clear();
      usedFallbackIndices.current.add(0);
      return FALLBACK_RESPONSES[0];
    }

    const chosenIdx = availableFallbacks[Math.floor(Math.random() * availableFallbacks.length)];
    usedFallbackIndices.current.add(chosenIdx);
    return FALLBACK_RESPONSES[chosenIdx];
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const response = getResponse(input);
      const aiMsg = { 
        role: "assistant", 
        content: response
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 1200);
  };

  return (
    <section id="advisor" className="py-24 container mx-auto px-6" aria-label="AI Brand Ambassador">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-magenta/10 text-neon-magenta text-xs font-bold tracking-widest mb-4 uppercase border border-neon-magenta/20">
            <Sparkles className="w-4 h-4" aria-hidden="true" /> AI-POWERED
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">MEET YOUR <span className="text-neon-magenta neon-glow-magenta">BRAND AMBASSADOR</span></h2>
          <div className="w-24 h-1 bg-neon-magenta mx-auto mb-6" aria-hidden="true" />
          <p className="text-gray-400 max-w-xl mx-auto">
            Ask me anything about PRIMETAN — IT support, web development, photography, videography, social media, and more. I'm here to help you discover what we can do for your business.
          </p>
        </div>

        <div className="glass-card rounded-[2rem] border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-magenta/20 flex items-center justify-center" aria-hidden="true">
              <Bot className="w-5 h-5 text-neon-magenta" />
            </div>
            <div>
              <div className="font-bold text-sm">PRIMETAN Brand Ambassador</div>
              <div className="text-[10px] text-gray-500 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
                ONLINE — ASK ME ANYTHING
              </div>
            </div>
          </div>

          <div className="p-6 h-80 overflow-y-auto space-y-4" role="log" aria-label="Chat messages" aria-live="polite">
            {messages.length === 0 && (
              <div className="text-center py-12">
                <Bot className="w-12 h-12 text-gray-700 mx-auto mb-4" aria-hidden="true" />
                <p className="text-gray-600 text-sm">Hi! I'm your PRIMETAN brand ambassador. Ask me about any of our services.</p>
                <div className="flex flex-wrap gap-2 justify-center mt-6">
                  {[
                    "What IT support do you offer?",
                    "Tell me about web development",
                    "Do you do photography?",
                    "What about videography?",
                    "Social media content?",
                    "Best for a startup?"
                  ].map(q => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); }}
                      className="text-xs px-4 py-2 rounded-full border border-white/10 text-gray-400 hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
                      aria-label={`Ask: ${q}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {[
                    <Camera className="w-3 h-3" />,
                    <Globe className="w-3 h-3" />,
                    <Monitor className="w-3 h-3" />,
                    <Film className="w-3 h-3" />,
                    <Instagram className="w-3 h-3" />,
                    <Shield className="w-3 h-3" />
                  ].map((icon, i) => (
                    <span key={i} className="text-gray-700 flex items-center">
                      {icon}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm whitespace-pre-line ${
                  msg.role === "user" 
                    ? "bg-neon-cyan text-black font-medium" 
                    : "bg-white/5 text-gray-200"
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="flex gap-1" aria-label="AI is thinking">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t border-white/5 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about IT support, web dev, photography, videography..."
              className="flex-1 bg-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:ring-1 focus:ring-neon-magenta/50 transition-all"
              aria-label="Ask the brand ambassador a question"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-neon-magenta text-black px-6 py-3 rounded-xl font-bold text-sm hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              aria-label="Send question"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
