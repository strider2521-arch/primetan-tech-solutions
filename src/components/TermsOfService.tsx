import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, FileText } from "lucide-react";
import SEO from "./SEO";

export default function TermsOfService() {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="PRIMETAN TECH SOLUTIONS terms of service. Understand the terms and conditions governing the use of our managed IT, web development, and creative services."
        path="/terms"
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
                <FileText className="w-8 h-8 text-neon-cyan" />
              </div>
              <span className="text-xs font-mono text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full">
                LAST UPDATED: 28 APRIL 2026
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6">
              Terms of <span className="text-neon-cyan neon-glow-cyan">Service</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl">
              These Terms of Service ("Terms") govern your use of the services provided by 
              PRIMETAN TECH SOLUTIONS ("we", "our", "us"). By engaging our services, you agree to be bound by these Terms.
            </p>

            <div className="space-y-12">
              {/* 1. Introduction */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">1. Introduction</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  These Terms constitute a legally binding agreement between you ("Client", "you") and PRIMETAN TECH SOLUTIONS 
                  governing the provision of managed IT services, web development, digital marketing, creative media, 
                  and related consultancy services.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  By using our website, submitting an enquiry, or entering into a service agreement with us, 
                  you confirm that you have read, understood, and agree to be bound by these Terms.
                </p>
              </section>

              {/* 2. Services */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">2. Services</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  PRIMETAN TECH SOLUTIONS provides the following categories of services:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Managed IT Support:</strong> Remote and on-site IT support, help desk services, network management, cybersecurity, cloud services, and IT consultancy.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Web Development & Digital:</strong> Website design and development, e-commerce solutions, SEO, and digital marketing services.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Creative Media:</strong> Photography, videography, content creation, and brand asset production.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span><strong>Venture Launchpad:</strong> Startup support including MVP development, technical co-founding, and digital infrastructure setup.</span>
                  </li>
                </ul>
                <p className="text-gray-400 leading-relaxed mt-4">
                  The specific scope, deliverables, timelines, and fees for each engagement will be defined in a separate 
                  Service Agreement or Statement of Work (SOW) agreed upon by both parties.
                </p>
              </section>

              {/* 3. Client Obligations */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">3. Client Obligations</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  As a Client, you agree to:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Provide accurate and complete information necessary for the delivery of services.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Grant reasonable access to systems, premises, and personnel as required for service delivery.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Ensure you have the legal authority to enter into this agreement on behalf of your organisation.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Pay all fees in accordance with the agreed payment schedule.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Not use our services for any unlawful or prohibited purpose.</span>
                  </li>
                </ul>
              </section>

              {/* 4. Fees & Payment */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">4. Fees & Payment</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Fees for services are as set out in the applicable Service Agreement or SOW.
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Invoices are due within 30 days of the invoice date unless otherwise agreed.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Late payments may incur interest at 4% above the Bank of England base rate.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>All fees are exclusive of VAT, which will be charged at the applicable rate.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>We reserve the right to suspend services if accounts become overdue by more than 30 days.</span>
                  </li>
                </ul>
              </section>

              {/* 5. Intellectual Property */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">5. Intellectual Property</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  <strong>Client IP:</strong> Any intellectual property owned by the Client prior to the engagement remains the property of the Client.
                </p>
                <p className="text-gray-400 leading-relaxed mb-4">
                  <strong>Deliverables:</strong> Upon full payment, we assign to the Client all intellectual property rights in the custom deliverables 
                  created specifically for the Client (e.g., website code, designs, photographs, videos).
                </p>
                <p className="text-gray-400 leading-relaxed mb-4">
                  <strong>Our IP:</strong> We retain all rights to our proprietary tools, frameworks, methodologies, and pre-existing intellectual property 
                  used in the delivery of services. We grant the Client a perpetual, non-exclusive license to use any such IP incorporated into deliverables.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  <strong>Portfolio:</strong> We reserve the right to include completed projects in our portfolio and marketing materials unless 
                  expressly prohibited in writing by the Client.
                </p>
              </section>

              {/* 6. Confidentiality */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">6. Confidentiality</h2>
                <p className="text-gray-400 leading-relaxed">
                  Both parties agree to maintain the confidentiality of all proprietary information disclosed during the course of the engagement. 
                  This includes business strategies, technical data, financial information, and any other information designated as confidential. 
                  This obligation survives the termination of the service agreement for a period of 5 years.
                </p>
              </section>

              {/* 7. Limitation of Liability */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">7. Limitation of Liability</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  To the maximum extent permitted by law:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Our total liability to the Client shall not exceed the total fees paid for the specific service giving rise to the claim.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>We shall not be liable for any indirect, consequential, or incidental damages, including loss of profits, data, or business opportunity.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot be excluded by law.</span>
                  </li>
                </ul>
              </section>

              {/* 8. Service Level & Support */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">8. Service Level & Support</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  For managed IT support services, our standard service hours are Monday to Friday, 9:00 AM to 6:00 PM GMT/BST, 
                  excluding UK public holidays.
                </p>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Response times are based on the severity of the issue and are defined in the applicable Service Agreement. 
                  Emergency support outside of standard hours may be available at additional cost.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  We aim to achieve 99.9% uptime for hosted services, subject to scheduled maintenance and circumstances beyond our reasonable control.
                </p>
              </section>

              {/* 9. Termination */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">9. Termination</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Either party may terminate a service agreement:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>For monthly services: By providing 30 days' written notice.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>For fixed-term projects: Upon completion of the project scope and final payment.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Immediately: If either party commits a material breach that remains unremedied for 14 days after written notice.</span>
                  </li>
                </ul>
                <p className="text-gray-400 leading-relaxed mt-4">
                  Upon termination, the Client shall pay all fees due up to the date of termination. 
                  We will provide reasonable assistance to transition services to the Client or a designated third party.
                </p>
              </section>

              {/* 10. Website Use */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">10. Website Use</h2>
                <p className="text-gray-400 leading-relaxed mb-4">
                  By using our website, you agree not to:
                </p>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Use the website in any way that violates applicable laws or regulations.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Attempt to gain unauthorised access to our systems or networks.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Transmit any malicious code, viruses, or harmful content.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan flex-shrink-0 mt-2" aria-hidden="true" />
                    <span>Scrape, reproduce, or commercially exploit our website content without written permission.</span>
                  </li>
                </ul>
              </section>

              {/* 11. Governing Law */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">11. Governing Law</h2>
                <p className="text-gray-400 leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of England and Wales. 
                  Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </section>

              {/* 12. Contact */}
              <section className="glass-card rounded-[2rem] p-8 md:p-12 border-white/5">
                <h2 className="text-2xl font-bold mb-4 text-neon-cyan">12. Contact Us</h2>
                <p className="text-gray-400 leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <p className="text-gray-400 leading-relaxed mt-4">
                  <strong>Email:</strong> hello@primetan.tech<br />
                  <strong>Post:</strong> PRIMETAN TECH SOLUTIONS, London, United Kingdom
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
