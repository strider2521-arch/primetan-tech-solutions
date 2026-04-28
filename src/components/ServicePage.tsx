import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle, Building2, Headphones, Cloud, Shield, Monitor, Users, HardDrive, Wifi, Camera, Image, Video, Instagram, Sparkles, Globe, Film, Palette, Zap } from "lucide-react";
import { SERVICES } from "../constants";
import SEO from "./SEO";

const SMB_BENEFITS = [
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "Dedicated Help Desk",
    description: "Your team gets access to a responsive help desk staffed by UK-based engineers. No offshore call centres, no endless hold music — just real people who know your business."
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: "Cloud & M365 Management",
    description: "We set up and manage your Microsoft 365 or Google Workspace environment. Email, file sharing, calendars, and collaboration tools — all configured for security and productivity."
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Cybersecurity Essentials",
    description: "Antivirus, firewall, endpoint protection, and security awareness training. We protect your business from the most common threats without overwhelming you with complexity."
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "Proactive Monitoring",
    description: "We monitor your systems 24/7 for issues before they become problems. Automated alerts, health checks, and preventative maintenance keep your business running smoothly."
  },
  {
    icon: <HardDrive className="w-6 h-6" />,
    title: "Backup & Recovery",
    description: "Automated daily backups with tested recovery procedures. Whether it's accidental file deletion or a ransomware attack, we ensure your data is always recoverable."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Employee Onboarding & Offboarding",
    description: "New hire? We set up their accounts, devices, and access permissions. Employee leaving? We securely offboard and reclaim assets. Seamless and secure."
  },
  {
    icon: <Wifi className="w-6 h-6" />,
    title: "Network & Hardware Support",
    description: "Wi-Fi issues, printer problems, slow computers — we handle the day-to-day IT headaches. Hardware procurement assistance included, with recommendations tailored to your needs."
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Business Continuity Planning",
    description: "We help you build resilience. From backup strategies to disaster recovery plans, we ensure your business can keep operating no matter what comes your way."
  }
];

const SMB_HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discovery Call",
    description: "We learn about your business, current setup, and pain points. No jargon, no pressure — just a conversation about what you need."
  },
  {
    step: "02",
    title: "Onboarding & Setup",
    description: "We deploy monitoring tools, configure security, migrate your data, and set up your help desk. Most businesses are fully operational within a week."
  },
  {
    step: "03",
    title: "Ongoing Support",
    description: "Your dedicated engineers handle everything. Submit a ticket, call, or email — we respond quickly and keep your systems running at peak performance."
  },
  {
    step: "04",
    title: "Monthly Reviews",
    description: "We provide monthly health reports with insights, recommendations, and a clear view of your IT environment. No surprises, full transparency."
  }
];

const MEDIA_SERVICES = [
  {
    icon: <Camera className="w-6 h-6" />,
    title: "Commercial Product Photography",
    description: "High-quality product shots for your website, catalogue, or e-commerce store. Clean, consistent, and conversion-focused imagery that makes your products look their absolute best."
  },
  {
    icon: <Image className="w-6 h-6" />,
    title: "Brand & Corporate Shoots",
    description: "Hero images, about page photography, and visual assets that communicate your brand identity. We capture the essence of your business in every frame."
  },
  {
    icon: <Instagram className="w-6 h-6" />,
    title: "Social Media Content",
    description: "Scroll-stopping visuals for Instagram, LinkedIn, TikTok, and Facebook. Professional content that builds your brand presence and drives engagement across every platform."
  },
  {
    icon: <Video className="w-6 h-6" />,
    title: "Short-Form Video & Reels",
    description: "Engaging video content optimised for social media. Product demos, behind-the-scenes, team culture, and promotional reels that capture attention in seconds."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Team Headshots & Portraits",
    description: "Professional headshots for your website, LinkedIn, and marketing materials. Consistent, polished, and personality-driven — because your team is your greatest asset."
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Website Hero Photography",
    description: "Custom photography for your website's hero sections, banners, and key landing pages. Unique visuals that set you apart from competitors using stock imagery."
  },
  {
    icon: <Film className="w-6 h-6" />,
    title: "Corporate Video Production",
    description: "Brand films, customer testimonials, explainer videos, and company overviews. Professional video production that tells your story and builds trust with your audience."
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Post-Production & Editing",
    description: "Professional colour grading, retouching, and editing. Every image and video is polished to perfection before delivery, ready for web, print, or social media."
  }
];

const MEDIA_PLATFORMS = [
  { name: "Website & E-Commerce", icon: <Globe className="w-5 h-5" /> },
  { name: "Instagram & TikTok", icon: <Instagram className="w-5 h-5" /> },
  { name: "LinkedIn & Facebook", icon: <Users className="w-5 h-5" /> },
  { name: "Print & Marketing", icon: <Palette className="w-5 h-5" /> },
  { name: "YouTube & Video", icon: <Video className="w-5 h-5" /> },
  { name: "Email Campaigns", icon: <Zap className="w-5 h-5" /> }
];

const MEDIA_PROCESS = [
  {
    step: "01",
    title: "Creative Brief",
    description: "We discuss your vision, brand guidelines, and content needs. Whether it's a product shoot or a brand film, we align on the creative direction before we begin."
  },
  {
    step: "02",
    title: "Planning & Prep",
    description: "We handle all logistics — location scouting, styling, scheduling, and shot lists. You show up (or we shoot at your premises), we handle the rest."
  },
  {
    step: "03",
    title: "Shoot Day",
    description: "Professional-grade equipment, expert direction, and efficient workflows. We respect your time and deliver a relaxed, productive shoot experience."
  },
  {
    step: "04",
    title: "Post-Production & Delivery",
    description: "Every asset is carefully edited, colour-graded, and optimised for your specific use case. Delivered digitally with fast turnaround."
  }
];

function scrollToContact() {
  setTimeout(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

export default function ServicePage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = SERVICES.find(s => s.id === serviceId);

  // IT Support for Small Businesses page
  if (serviceId === "smb-it-support") {
    return (
      <>
        <SEO
          title="IT Support for Small Businesses"
          description="Enterprise-grade IT support designed specifically for small businesses. Remote-first help desk, proactive monitoring, cybersecurity essentials, and cloud management — without the enterprise price tag."
          path="/services/smb-it-support"
        />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 via-transparent to-transparent"></div>
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0, 243, 255, 0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>

          <div className="container mx-auto relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-neon-cyan transition-colors mb-12 text-sm" aria-label="Back to home page">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="p-4 rounded-2xl bg-white/5" aria-hidden="true">
                  <Building2 className="w-8 h-8 text-neon-cyan" />
                </div>
                <span className="text-xs font-mono text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full">
                  REMOTE-FIRST
                </span>
              </div>

              <div className="text-xs font-mono text-neon-cyan mb-2 tracking-tighter font-bold uppercase">SMALL BUSINESS IT</div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                IT Support for <span className="text-neon-cyan neon-glow-cyan">Small Businesses</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl">
                Enterprise-grade IT support, designed for businesses that don't have an internal IT team. 
                Remote-first, flexible, and built around how you actually work — not the other way around.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/#contact"
                  onClick={scrollToContact}
                  className="bg-neon-cyan text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
                  aria-label="Get started with IT support"
                >
                  GET STARTED <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  to="/#contact"
                  onClick={scrollToContact}
                  className="glass-card px-10 py-5 rounded-xl font-bold text-lg hover:border-white/30 transition-all flex items-center justify-center gap-2"
                  aria-label="Book a free consultation"
                >
                  BOOK A CONSULTATION
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-24 px-6" aria-label="What's included">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">EVERYTHING YOU <span className="text-neon-cyan neon-glow-cyan">NEED</span></h2>
              <div className="w-24 h-1 bg-neon-magenta mx-auto mb-6" aria-hidden="true" />
              <p className="text-gray-400 max-w-xl mx-auto">
                Comprehensive IT support that covers the essentials — and then some. No fluff, no unnecessary complexity.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SMB_BENEFITS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-6 border-white/5 hover:border-neon-cyan/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-white/5 border-y border-white/5 px-6" aria-label="How it works">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">HOW IT <span className="text-neon-cyan neon-glow-cyan">WORKS</span></h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
              <p className="text-gray-400 max-w-xl mx-auto">
                Getting started is simple. We handle the heavy lifting so you can focus on running your business.
              </p>
            </div>

            <div className="space-y-8">
              {SMB_HOW_IT_WORKS.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start group"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center text-xl font-black font-mono group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-500">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Small Businesses Choose Us */}
        <section className="py-24 px-6" aria-label="Why small businesses choose PRIMETAN">
          <div className="container mx-auto max-w-4xl">
            <div className="glass-card rounded-[2rem] p-8 md:p-12 border-neon-cyan/10 text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase italic">Built for <span className="text-neon-cyan neon-glow-cyan">Small Business</span></h2>
              <div className="w-24 h-1 bg-neon-magenta mx-auto mb-8" aria-hidden="true" />
              <p className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
                We understand that small businesses don't have the budget for a full internal IT department — 
                but that doesn't mean you should compromise on quality. Our service is designed to give you 
                the technology backbone of a much larger organisation, at a fraction of the cost.
              </p>
              <div className="grid sm:grid-cols-3 gap-6 text-left">
                <div className="p-6 rounded-xl bg-white/5">
                  <div className="text-3xl font-black text-neon-cyan mb-2">No</div>
                  <div className="text-sm text-gray-400 font-bold">Minimum Contracts</div>
                  <p className="text-xs text-gray-600 mt-2">Flexible month-to-month. Stay because you want to, not because you have to.</p>
                </div>
                <div className="p-6 rounded-xl bg-white/5">
                  <div className="text-3xl font-black text-neon-cyan mb-2">UK</div>
                  <div className="text-sm text-gray-400 font-bold">Based Support</div>
                  <p className="text-xs text-gray-600 mt-2">Real people, real accountability. No offshore call centres or language barriers.</p>
                </div>
                <div className="p-6 rounded-xl bg-white/5">
                  <div className="text-3xl font-black text-neon-cyan mb-2">All</div>
                  <div className="text-sm text-gray-400 font-bold">In One Place</div>
                  <p className="text-xs text-gray-600 mt-2">IT support, web development, and creative services from a single trusted partner.</p>
                </div>
              </div>
              <div className="mt-10">
                <Link
                  to="/#contact"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 bg-neon-cyan text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all group"
                  aria-label="Start your IT support journey"
                >
                  START YOUR JOURNEY <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Photography & Videography page
  if (serviceId === "media") {
    return (
      <>
        <SEO
          title="Photography & Videography"
          description="Professional photography and videography for your website, social media, and brand. Commercial product shoots, corporate videos, social media content, and more."
          path="/services/media"
        />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-b from-neon-magenta/10 via-transparent to-transparent"></div>
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255, 0, 229, 0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>

          <div className="container mx-auto relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-neon-cyan transition-colors mb-12 text-sm" aria-label="Back to home page">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="p-4 rounded-2xl bg-white/5" aria-hidden="true">
                  <Camera className="w-8 h-8 text-neon-magenta" />
                </div>
                <span className="text-xs font-mono text-neon-magenta bg-neon-magenta/10 px-3 py-1 rounded-full">
                  VISUAL CONTENT
                </span>
              </div>

              <div className="text-xs font-mono text-neon-magenta mb-2 tracking-tighter font-bold uppercase">PHOTOGRAPHY & VIDEO</div>
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Visual Content That <span className="text-neon-magenta neon-glow-magenta">Elevates Your Brand</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl">
                Professional photography and videography for your website, social media, and marketing. 
                From product shots to brand films, we create visual assets that make your business stand out.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/#contact"
                  onClick={scrollToContact}
                  className="bg-neon-magenta text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
                  aria-label="Book a photography or videography shoot"
                >
                  BOOK A SHOOT <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  to="/#contact"
                  onClick={scrollToContact}
                  className="glass-card px-10 py-5 rounded-xl font-bold text-lg hover:border-white/30 transition-all flex items-center justify-center gap-2"
                  aria-label="View our portfolio"
                >
                  VIEW PORTFOLIO
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Offered */}
        <section className="py-24 px-6" aria-label="Photography and videography services">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">WHAT WE <span className="text-neon-magenta neon-glow-magenta">CREATE</span></h2>
              <div className="w-24 h-1 bg-neon-magenta mx-auto mb-6" aria-hidden="true" />
              <p className="text-gray-400 max-w-xl mx-auto">
                From product photography to full brand films — every asset is crafted to elevate your brand and connect with your audience.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MEDIA_SERVICES.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-6 border-white/5 hover:border-neon-magenta/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-neon-magenta/10 text-neon-magenta flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section className="py-24 bg-white/5 border-y border-white/5 px-6" aria-label="Content platforms">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">OPTIMISED FOR EVERY <span className="text-neon-magenta neon-glow-magenta">PLATFORM</span></h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
              <p className="text-gray-400 max-w-xl mx-auto">
                Every asset is delivered in the right format, resolution, and aspect ratio for your chosen platform. No extra work on your end.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {MEDIA_PLATFORMS.map((platform) => (
                <div key={platform.name} className="glass-card rounded-xl p-5 border-white/5 flex items-center gap-4 hover:border-neon-magenta/30 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-neon-magenta/10 text-neon-magenta flex items-center justify-center group-hover:scale-110 transition-transform" aria-hidden="true">
                    {platform.icon}
                  </div>
                  <span className="font-bold text-sm">{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 px-6" aria-label="Our creative process">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">OUR CREATIVE <span className="text-neon-magenta neon-glow-magenta">PROCESS</span></h2>
              <div className="w-24 h-1 bg-neon-magenta mx-auto mb-6" aria-hidden="true" />
              <p className="text-gray-400 max-w-xl mx-auto">
                From concept to delivery — a streamlined process that respects your time and delivers exceptional results.
              </p>
            </div>

            <div className="space-y-8">
              {MEDIA_PROCESS.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start group"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-neon-magenta/10 text-neon-magenta flex items-center justify-center text-xl font-black font-mono group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-500">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-white/5 border-y border-white/5 px-6" aria-label="Get started with visual content">
          <div className="container mx-auto max-w-4xl">
            <div className="glass-card rounded-[2rem] p-8 md:p-12 border-neon-magenta/10 text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase italic">Ready to <span className="text-neon-magenta neon-glow-magenta">Stand Out?</span></h2>
              <div className="w-24 h-1 bg-neon-cyan mx-auto mb-8" aria-hidden="true" />
              <p className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
                Whether you need product photography for your e-commerce store, a brand film for your website, 
                or a full library of social media content — we'll create visuals that capture attention and drive results.
              </p>
              <Link
                to="/#contact"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-neon-magenta text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all group"
                aria-label="Start your creative project"
              >
                START YOUR PROJECT <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Default service page for msp, websites, launchpad
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">SERVICE NOT FOUND</h1>
          <p className="text-gray-400 mb-8">The service you're looking for doesn't exist.</p>
          <Link to="/" className="bg-neon-cyan text-black px-8 py-4 rounded-xl font-bold inline-block">
            RETURN HOME
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={service.title}
        description={service.description}
        path={service.path}
      />
      <div className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-neon-cyan transition-colors mb-12 text-sm" aria-label="Back to home page">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-4 rounded-2xl bg-white/5" aria-hidden="true">
                {service.icon}
              </div>
            </div>

            <div className="text-xs font-mono text-neon-cyan mb-2 tracking-tighter font-bold uppercase">{service.tag}</div>
            <h1 className="text-5xl md:text-7xl font-black mb-6">{service.title}</h1>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl">{service.description}</p>

            <div className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5 mb-12">
              <h2 className="text-2xl font-bold mb-8">What's Included</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map(f => (
                  <div key={f} className="flex items-start gap-3 p-4 rounded-xl bg-white/5">
                    <CheckCircle className="w-5 h-5 text-neon-cyan flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-300">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/#contact"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-neon-cyan text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all group"
                aria-label={`Get started with ${service.title}`}
              >
                GET STARTED <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
