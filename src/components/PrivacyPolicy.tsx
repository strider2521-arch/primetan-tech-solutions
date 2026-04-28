import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Shield } from "lucide-react";
import SEO from "./SEO";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="PRIMETAN TECH SOLUTIONS privacy policy. Learn how we collect, use, and protect your personal data in compliance with UK GDPR and data protection regulations."
        path="/privacy"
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
                <Shield className="w-8 h-8 text-neon-cyan" />
              </div>
              <span className="text-xs font-mono text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full">
                LAST UPDATED: 28 APRIL 2026
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6">
              Privacy <span className="text-neon-cyan neon-glow-cyan">Policy</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl">
              PRIMETAN TECH SOLUTIONS ("we", "our", "us") is committed to protecting your privacy. 
              This policy explains how we collect, use, and safeguard your personal data when you use our website and services.
            </p>

            <div className="space-y-12">
              {/* 1. Who We Are */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">1. Who We Are</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  PRIMETAN TECH SOLUTIONS is a UK-based technology services company providing managed IT support, 
                  web development, digital marketing, and creative media services to businesses across the United Kingdom.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  <strong>Registered Address:</strong> London, United Kingdom<br />
                  <strong>Email:</strong> hello@primetan.tech<br />
                  <strong>Website:</strong> primetan.tech
                </p>
              </section>

              {/* 2. Information We Collect */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">2. Information We Collect</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We may collect the following types of information when you use our website or services:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Identity Data:</strong> Name, job title, company name, and contact information (email address, phone number, billing address).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Technical Data:</strong> IP address, browser type, device information, operating system, and browsing behaviour on our website.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Communication Data:</strong> Records of correspondence when you contact us via email, phone, or our contact forms.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Service Data:</strong> Information necessary to deliver our managed IT, web development, and creative services, including system configurations and project requirements.</span>
                  </li>
                </ul>
              </section>

              {/* 3. How We Use Your Information */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">3. How We Use Your Information</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We use your personal data for the following purposes:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>To provide and manage our IT support, web development, and creative services.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>To respond to enquiries, consultation requests, and support tickets.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>To send service-related communications, including invoices, updates, and maintenance notices.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>To improve our website, services, and customer experience through analytics.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>To comply with legal obligations and regulatory requirements.</span>
                  </li>
                </ul>
              </section>

              {/* 4. Legal Basis for Processing */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">4. Legal Basis for Processing</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Under UK GDPR, we process your personal data on the following legal bases:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Contractual Necessity:</strong> To fulfil our obligations under a service agreement with you.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Legitimate Interests:</strong> To operate and improve our business, provided our interests do not override your privacy rights.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Consent:</strong> Where you have explicitly consented to receive marketing communications.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Legal Obligation:</strong> To comply with applicable laws and regulations.</span>
                  </li>
                </ul>
              </section>

              {/* 5. Data Sharing */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">5. Data Sharing & Third Parties</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We do not sell your personal data to third parties. We may share your data with trusted service providers who help us deliver our services, including:
                </p>
                <ul className="space-y-3 text-gray-400 mb-4">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Cloud hosting and infrastructure providers (e.g., Microsoft Azure, AWS, Cloudflare).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Payment processing services for billing purposes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Professional advisors including accountants and legal counsel.</span>
                  </li>
                </ul>
                <p className="text-gray-400 leading-relaxed">
                  All third-party providers are contractually obligated to protect your data and comply with UK GDPR requirements.
                </p>
              </section>

              {/* 6. Data Retention */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">6. Data Retention</h2>
                <p className="text-gray-400 leading-relaxed">
                  We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, 
                  including any legal, accounting, or reporting requirements. Typically, this means:
                </p>
                <ul className="space-y-3 text-gray-400 mt-4">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Client data: Retained for the duration of our service agreement plus 6 years for legal and tax purposes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Enquiry data: Retained for 2 years after initial contact unless a service agreement is established.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Marketing data: Retained until you opt out or unsubscribe.</span>
                  </li>
                </ul>
              </section>

              {/* 7. Your Rights */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">7. Your Rights</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Under UK data protection law, you have the following rights regarding your personal data:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Access:</strong> Request a copy of the personal data we hold about you.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Erasure:</strong> Request deletion of your personal data where there is no compelling reason for its continued processing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Restrict Processing:</strong> Request restriction of how we use your data.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Data Portability:</strong> Request transfer of your data to another service provider.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Right to Object:</strong> Object to processing based on legitimate interests or direct marketing.</span>
                  </li>
                </ul>
                <p className="text-gray-400 leading-relaxed mt-4">
                  To exercise any of these rights, please contact us at <strong>hello@primetan.tech</strong>. 
                  We will respond to your request within 30 days.
                </p>
              </section>

              {/* 8. Cookies */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">8. Cookies</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Our website uses cookies and similar tracking technologies to enhance your browsing experience, 
                  analyse site traffic, and understand where our visitors come from.
                </p>
                <p className="text-gray-400 leading-relaxed mb-4">
                  We use the following types of cookies:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Essential Cookies:</strong> Required for the website to function properly. These cannot be disabled.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website (e.g., page views, navigation patterns).</span>
                  </li>
                </ul>
                <p className="text-gray-400 leading-relaxed mt-4">
                  You can control cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.
                </p>
              </section>

              {/* 9. Security */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">9. Data Security</h2>
                <p className="text-gray-400 leading-relaxed">
                  We implement appropriate technical and organisational measures to protect your personal data against 
                  unauthorised access, alteration, disclosure, or destruction. These include:
                </p>
                <ul className="space-y-3 text-gray-400 mt-4">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Encryption of data in transit (TLS/SSL) and at rest.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Secure access controls and multi-factor authentication.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Regular security audits and vulnerability assessments.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Staff training on data protection and information security.</span>
                  </li>
                </ul>
              </section>

              {/* 10. Contact */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">10. Contact Us</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or wish to exercise your data protection rights, please contact us:
                </p>
                <p className="text-gray-400 leading-relaxed">
                  <strong>Email:</strong> hello@primetan.tech<br />
                  <strong>Post:</strong> PRIMETAN TECH SOLUTIONS, London, United Kingdom
                </p>
                <p className="text-gray-400 leading-relaxed mt-4">
                  You also have the right to lodge a complaint with the <strong>Information Commissioner's Office (ICO)</strong>, 
                  the UK supervisory authority for data protection issues.
                </p>
              </section>

              {/* 11. Changes */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">11. Changes to This Policy</h2>
                <p className="text-gray-400 leading-relaxed">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated 
                  "Last Updated" date. We encourage you to review this policy periodically.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
