import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../constants";
import Logo from "./Logo";
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (location.pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/95 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20' 
          : 'bg-dark-bg/80 backdrop-blur-sm'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" onClick={() => setMobileOpen(false)} aria-label="PRIMETAN Home">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            link.href.startsWith("/#") ? (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-gray-400 hover:text-neon-cyan transition-colors"
                onClick={(e) => {
                  if (window.location.pathname === "/") {
                    e.preventDefault();
                    const id = link.href.replace("/#", "");
                    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {link.name}
              </a>
            ) : (
              <Link 
                key={link.name} 
                to={link.href}
                className="text-sm font-medium text-gray-400 hover:text-neon-cyan transition-colors"
              >
                {link.name}
              </Link>
            )
          ))}
          <Link 
            to="/#contact" 
            className="neon-border-cyan px-6 py-2 rounded-full text-sm font-bold hover:bg-neon-cyan hover:text-black transition-all"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            aria-label="Start your project"
          >
            LAUNCH PROJECT
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-dark-bg/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 space-y-4">
              {NAV_LINKS.map(link => (
                link.href.startsWith("/#") ? (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="block text-lg font-medium text-gray-400 hover:text-neon-cyan transition-colors py-3"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="block text-lg font-medium text-gray-400 hover:text-neon-cyan transition-colors py-3"
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Link
                to="/#contact"
                onClick={() => handleNavClick("/#contact")}
                className="block text-center neon-border-cyan px-6 py-4 rounded-full text-sm font-bold hover:bg-neon-cyan hover:text-black transition-all mt-4"
              >
                LAUNCH PROJECT
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
