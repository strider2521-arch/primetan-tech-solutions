import { Monitor, Globe, Rocket, Shield, Code, Users, Zap, Headphones, Smartphone, Palette, Search, BarChart, Clock, Lock, Award, TrendingUp } from "lucide-react";

export const NAV_LINKS = [
  { name: "Services", href: "/#services" },
  { name: "AI Advisor", href: "/#advisor" },
  { name: "Contact", href: "/#contact" },
];

export const LOCATIONS = ["London", "Birmingham", "Manchester"];

export const PROJECT_TYPES = [
  "Managed IT Support",
  "IT Support (Small Business)",
  "Web Development",
  "Photography & Videography",
  "Cybersecurity Audit",
  "Digital Marketing",
  "Venture Launchpad",
  "Full IT + Web Package",
  "Other"
];

export const BUDGET_RANGES = [
  "£500 – £1,000/mo",
  "£1,000 – £2,500/mo",
  "£2,500 – £5,000/mo",
  "£5,000 – £10,000/mo",
  "£10,000+ /mo",
  "One-off project",
  "Not sure yet"
];

export const SERVICES = [
  {
    id: "msp",
    tag: "MANAGED IT",
    title: "Managed IT Services",
    description: "Stop fighting with IT problems and focus on growth. We handle your entire infrastructure — 24/7 monitoring, on-site support, cybersecurity, and cloud management — so you can focus on what matters most.",
    icon: <Monitor className="w-8 h-8" />,
    path: "/services/msp",
    features: [
      "24/7 Network Monitoring & Management",
      "UK-Based Engineers (LDN, BHX, MAN)",
      "Microsoft 365 & Google Workspace Admin",
      "Backup & Disaster Recovery",
      "Hardware Procurement & Setup",
      "Employee Onboarding/Offboarding",
      "Quarterly Business Reviews",
      "Proactive Issue Resolution"
    ]
  },
  {
    id: "websites",
    tag: "WEB & DIGITAL",
    title: "Web Development & Design",
    description: "Your website is your most powerful sales tool. We build high-performance, conversion-optimised websites and web applications that drive real business results — not just pretty pages.",
    icon: <Globe className="w-8 h-8" />,
    path: "/services/websites",
    features: [
      "Custom Web Development (React, Next.js)",
      "E-Commerce (Shopify, WooCommerce)",
      "UI/UX Design & Brand Identity",
      "SEO Optimisation & Analytics",
      "Professional Photography Available",
      "Hosting & Domain Management",
      "Ongoing Maintenance Plans",
      "2-4 Week Typical Launch Timeline"
    ]
  },
  {
    id: "launchpad",
    tag: "VENTURE LAUNCHPAD",
    title: "Venture Launchpad Protocol",
    description: "From zero to fully operational in 7 days. Domain, email, website, security, and IT infrastructure — everything a new venture needs to hit the ground running and start generating revenue immediately.",
    icon: <Rocket className="w-8 h-8" />,
    path: "/services/launchpad",
    features: [
      "Domain Registration & Configuration",
      "Professional Email Setup (M365/Google)",
      "5-Page Responsive Website",
      "Basic Cybersecurity Hardening",
      "Cloud Storage Setup",
      "CRM Integration (HubSpot/Zoho)",
      "1 Month Post-Launch Support",
      "7-Day Turnaround Guarantee"
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Enterprise-Grade Infrastructure",
    description: "Redundant systems, proactive monitoring, and robust security measures keep your business running smoothly. We build resilience into everything we do."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Rapid Issue Resolution",
    description: "When something goes wrong, we're on it. Our UK-based engineers prioritise urgent issues and work to get you back up and running."
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: "UK-Based Engineers",
    description: "No offshore call centres. Our team is based in the UK, speaks your language, and understands the British business landscape. Real people, real accountability."
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Full-Stack Capability",
    description: "We bridge IT support and web development. One partner for your infrastructure, cybersecurity, websites, and digital growth. No more juggling multiple vendors."
  }
];

export const TESTIMONIALS = [
  {
    author: "Sarah Mitchell",
    role: "CEO, Mitchell & Co Solicitors",
    location: "London",
    quote: "PRIMETAN transformed our entire IT infrastructure. We went from constant downtime to 99.9% uptime in under two weeks. Their team is exceptional — responsive, knowledgeable, and genuinely invested in our success."
  },
  {
    author: "James Harrington",
    role: "Founder, Harrington Retail Group",
    location: "Birmingham",
    quote: "The Venture Launchpad got our new retail brand online in just 6 days. Website, email, CRM — everything. We were taking orders before our competitors had even registered a domain. Absolutely phenomenal service."
  },
  {
    author: "Dr. Priya Sharma",
    role: "Director, Sharma Healthcare",
    location: "Manchester",
    quote: "We needed GDPR-compliant IT systems and a new website. PRIMETAN handled both seamlessly. Their understanding of healthcare compliance is outstanding, and the website has already increased our patient enquiries by 40%."
  }
];

export const FAQS = [
  {
    q: "What areas do you serve?",
    a: "We have physical hubs in London, Birmingham, and Manchester with on-site engineers available in all three cities. Remote support is available nationwide across the entire UK."
  },
  {
    q: "How quickly can you respond to critical issues?",
    a: "When your systems go down, every minute counts. Our UK-based engineers prioritise urgent issues and work to get you back up and running as quickly as possible. We understand the impact downtime has on your business."
  },
  {
    q: "Do you offer both IT support and web development?",
    a: "Yes — and this is what sets us apart. PRIMETAN is uniquely positioned as both an MSP (Managed Service Provider) and a digital agency. We handle everything from server infrastructure to website design, providing a single point of contact for all your technology needs. No more juggling multiple vendors."
  },
  {
    q: "What's the Venture Launchpad Protocol?",
    a: "It's our accelerated onboarding programme for new businesses. We set up your entire digital infrastructure — domain, email, website, security, cloud storage, and CRM — in just 7 days. Perfect for startups, new ventures, and businesses launching new brands or divisions."
  },
  {
    q: "Is there a minimum contract term?",
    a: "All our plans include a 14-day free trial with no obligation. After that, we offer flexible month-to-month and annual billing options. There are no long-term lock-in contracts. We earn your business every month by delivering exceptional service."
  },
  {
    q: "Do you work with businesses outside London, Birmingham, and Manchester?",
    a: "Absolutely. While our physical hubs are in these three cities, we provide remote IT support to businesses across the entire UK. On-site visits can be arranged for an additional travel fee. Our remote monitoring and management tools mean we can support you from anywhere."
  },
  {
    q: "How do you handle cybersecurity?",
    a: "Cybersecurity is built into everything we do. From endpoint protection and threat detection to employee training and compliance audits, we take a layered approach to security. Our Business Pro and Enterprise plans include comprehensive cybersecurity suites with SOC monitoring."
  },
  {
    q: "What's included in a Free IT Audit?",
    a: "Our Free IT Audit is a comprehensive assessment of your current technology infrastructure. We review your network, security posture, backup systems, hardware lifecycle, and software licensing. You'll receive a detailed report with findings and recommendations — no obligation to proceed."
  }
];

export const SOCIAL_PROOF = [
  { number: "200+", label: "Businesses Supported" },
  { number: "4.9/5", label: "Client Satisfaction" },
  { number: "14-Day", label: "Free Trial Available" },
  { number: "UK-Wide", label: "Coverage" },
];

export const INDUSTRIES = [
  { name: "Legal & Professional Services", icon: <Award className="w-6 h-6" /> },
  { name: "Healthcare & Medical", icon: <Shield className="w-6 h-6" /> },
  { name: "Retail & E-Commerce", icon: <TrendingUp className="w-6 h-6" /> },
  { name: "Financial Services", icon: <Lock className="w-6 h-6" /> },
  { name: "Technology & SaaS", icon: <Code className="w-6 h-6" /> },
  { name: "Manufacturing & Logistics", icon: <BarChart className="w-6 h-6" /> },
];
