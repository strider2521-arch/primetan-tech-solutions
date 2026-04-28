import { Link } from "react-router-dom";
import { Twitter, Linkedin, Mail, ArrowUpRight, Shield } from "lucide-react";
import { LOCATIONS } from "../constants";
import Logo from "./Logo";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-20 border-t border-white/5 relative z-10" role="contentinfo">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="mb-6 block" onClick={scrollToTop} aria-label="PRIMETAN Home">
              <Logo size="md" />
            </Link>
            <p className="text-gray-500 max-w-sm mb-8">
              Premium managed IT services, web development, and digital marketing for ambitious UK businesses. 
              Serving London, Birmingham, and Manchester with enterprise-grade solutions since 2024.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com/primetan_tech" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-neon-cyan hover:text-black transition-all" aria-label="Follow us on Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/company/primetan-tech" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-neon-cyan hover:text-black transition-all" aria-label="Follow us on LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:hello@primetan.tech" className="p-3 rounded-xl bg-white/5 hover:bg-white hover:text-black transition-all" aria-label="Email us">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">Services</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link to="/services/msp" className="hover:text-neon-cyan transition-colors flex items-center gap-1 group">Managed IT <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" /></Link></li>
              <li><Link to="/services/websites" className="hover:text-neon-cyan transition-colors flex items-center gap-1 group">Web & Digital <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" /></Link></li>
              <li><Link to="/services/launchpad" className="hover:text-neon-cyan transition-colors flex items-center gap-1 group">Venture Launchpad <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" /></Link></li>
              <li><a href="/#pricing" className="hover:text-neon-cyan transition-colors">Pricing</a></li>
              <li><a href="/#advisor" className="hover:text-neon-cyan transition-colors">AI Advisor</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-gray-400">Hubs</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-mono">
              {LOCATIONS.map(loc => (
                <li key={loc} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-neon-cyan" aria-hidden="true" />
                  {loc.toUpperCase()}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-gray-400">Quick Links</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li><Link to="/" className="hover:text-neon-cyan transition-colors">Home</Link></li>
                <li><a href="/#contact" className="hover:text-neon-cyan transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <div className="text-xs text-gray-500">
            © {new Date().getFullYear()} PRIMETAN TECH SOLUTIONS. ALL SYSTEMS SECURE.
          </div>
          <div className="flex items-center gap-6 text-[10px] font-mono text-gray-700">
            <Link to="/privacy" className="hover:text-gray-500 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-500 transition-colors">Terms of Service</Link>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className="sr-only">System status: </span>
              GLOBAL_NETWORK_ACTIVE
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
