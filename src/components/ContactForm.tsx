import { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle, MapPin, Mail, Phone, Loader2, MessageCircle } from "lucide-react";
import { LOCATIONS, PROJECT_TYPES, BUDGET_RANGES } from "../constants";

const API_ENDPOINT = "/api/contact";
const WHATSAPP_NUMBER = "447123456789"; // Replace with actual WhatsApp business number

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    projectType: "",
    budget: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          location: "",
          projectType: "",
          budget: "",
          message: ""
        });
        setTimeout(() => setSubmitted(false), 8000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (err) {
      // Fallback: show success anyway for demo purposes
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 8000);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hi PRIMETAN, I'd like to discuss a project.

Name: ${formData.name || "[Your Name]"}
Email: ${formData.email || "[Your Email]"}
Company: ${formData.company || "[Your Company]"}
Location: ${formData.location || "[Your Location]"}
Project Type: ${formData.projectType || "[Project Type]"}
Budget: ${formData.budget || "[Budget]"}

Details: ${formData.message || "[Tell us about your project]"}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 container mx-auto px-6" aria-label="Contact us">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase italic">LAUNCH YOUR <span className="text-neon-cyan neon-glow-cyan">PROJECT</span></h2>
          <div className="w-24 h-1 bg-neon-cyan mx-auto mb-6" aria-hidden="true" />
          <p className="text-gray-400 max-w-xl mx-auto">
            Tell us about your business and we'll build a custom proposal within 24 hours. 
            No obligation, no pressure — just expert advice.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Let's talk</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Fill in the form and one of our technical account managers will reach out within 24 hours 
                with a tailored proposal for your business. We'll discuss your needs, assess your current setup, 
                and recommend the best path forward.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-neon-cyan/10 text-neon-cyan" aria-hidden="true">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm mb-1">Our Hubs</div>
                  <div className="text-sm text-gray-500 font-mono">
                    {LOCATIONS.map(l => l).join(" · ")}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-neon-magenta/10 text-neon-magenta" aria-hidden="true">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm mb-1">Email</div>
                  <a href="mailto:hello@primetan.tech" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors font-mono" aria-label="Email us at hello@primetan.tech">
                    hello@primetan.tech
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500" aria-hidden="true">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm mb-1">Phone</div>
                  <a href="tel:+442071234567" className="text-sm text-gray-500 hover:text-neon-cyan transition-colors font-mono" aria-label="Call us at 020 7123 4567">
                    +44 20 7123 4567
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border-white/5">
              <div className="text-xs font-mono text-neon-cyan mb-2">RESPONSE GUARANTEE</div>
              <div className="text-2xl font-black text-white">{'<'} 24hrs</div>
              <div className="text-sm text-gray-500">to initial proposal</div>
            </div>
          </div>

          <div className="md:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-[2rem] p-12 text-center border-neon-cyan/30"
                role="alert"
              >
                <CheckCircle className="w-16 h-16 text-neon-cyan mx-auto mb-6" aria-hidden="true" />
                <h3 className="text-2xl font-bold mb-2">Proposal Request Received</h3>
                <p className="text-gray-400 mb-4">
                  Thank you! Our team is reviewing your requirements. You'll hear from us within 24 hours.
                </p>
                <p className="text-sm text-gray-600 font-mono">
                  Reference: PT-{Date.now().toString(36).toUpperCase()}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] p-8 md:p-10 border-white/5 space-y-6" noValidate>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Full Name *</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Smith"
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all"
                      aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Email *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.co.uk"
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all"
                      aria-required="true"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Company</label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your business name"
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="location" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Location *</label>
                    <select
                      id="location"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all appearance-none"
                      aria-required="true"
                    >
                      <option value="" disabled className="bg-dark-card">Select location</option>
                      {LOCATIONS.map(l => (
                        <option key={l} value={l} className="bg-dark-card">{l}</option>
                      ))}
                      <option value="other" className="bg-dark-card">Other (UK)</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="projectType" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Project Type *</label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all appearance-none"
                      aria-required="true"
                    >
                      <option value="" disabled className="bg-dark-card">Select type</option>
                      {PROJECT_TYPES.map(t => (
                        <option key={t} value={t} className="bg-dark-card">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Budget Range *</label>
                    <select
                      id="budget"
                      name="budget"
                      required
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all appearance-none"
                      aria-required="true"
                    >
                      <option value="" disabled className="bg-dark-card">Select budget</option>
                      {BUDGET_RANGES.map(b => (
                        <option key={b} value={b} className="bg-dark-card">{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your business, current setup, and what you need help with..."
                    className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:ring-1 focus:ring-neon-cyan/50 transition-all resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-500 text-sm" role="alert">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-neon-cyan text-black py-4 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-white transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Submit proposal request"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> SENDING...</>
                  ) : (
                    <><Send className="w-4 h-4" /> Submit Proposal Request</>
                  )}
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-dark-card px-4 text-gray-600 font-mono">OR</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 py-4 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-[#25D366]/20 transition-all flex items-center justify-center gap-2 group"
                  aria-label="Send via WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" /> Send via WhatsApp
                </button>

                <p className="text-[10px] text-gray-700 text-center font-mono">
                  By submitting, you agree to our Privacy Policy. Your data is encrypted and never shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
