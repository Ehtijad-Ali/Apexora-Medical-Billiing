import { motion, AnimatePresence } from "motion/react";
import { X, FileText, CheckCircle2, AlertTriangle, Scale, RefreshCw } from "lucide-react";

interface TermsOfServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsOfService({ isOpen, onClose }: TermsOfServiceProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-secondary/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-secondary/5 flex items-center justify-between bg-secondary/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Scale size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-secondary">Terms of Service</h2>
                  <p className="text-xs text-secondary/40 font-medium uppercase tracking-widest">Last Updated: April 2026</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white hover:bg-secondary/5 rounded-full text-secondary shadow-sm transition-all border border-secondary/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10">
              <div className="prose prose-secondary max-w-none">

                <p className="text-secondary/60 leading-relaxed mb-8">
                  Welcome to Apexora Medical Billing Company. By accessing or using our services, you agree to be bound by these Terms of Service. Please read them carefully before engaging our services.
                </p>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-primary" />
                    1. Acceptance of Terms
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    By accessing and using the services provided by Apexora Medical Billing Company ("Apexora," "we," "us," or "our"), you accept and agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our services.
                  </p>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-primary" />
                    2. Services Provided
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    Apexora provides medical billing, revenue cycle management, credentialing, accounts receivable management, and related healthcare administrative services. Our services include but are not limited to:
                  </p>
                  <ul className="list-disc pl-6 text-secondary/60 space-y-2">
                    <li>Medical billing and coding (ICD-10, CPT, HCPCS)</li>
                    <li>Claims submission, follow-up, and denial management</li>
                    <li>Provider credentialing and payer enrollment</li>
                    <li>Insurance eligibility verification</li>
                    <li>Prior and retroactive authorization management</li>
                    <li>Out-of-network negotiation and financial analytics</li>
                  </ul>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <Scale size={20} className="text-primary" />
                    3. Client Responsibilities
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    As a client of Apexora, you agree to:
                  </p>
                  <ul className="list-disc pl-6 text-secondary/60 space-y-2">
                    <li>Provide accurate and complete patient and insurance information in a timely manner.</li>
                    <li>Notify us promptly of any changes to your practice, providers, or payer contracts.</li>
                    <li>Maintain all required licenses and certifications for your healthcare practice.</li>
                    <li>Comply with all applicable federal, state, and local healthcare laws and regulations, including HIPAA.</li>
                    <li>Review and approve all billing activities as required by law.</li>
                  </ul>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <AlertTriangle size={20} className="text-primary" />
                    4. Limitation of Liability
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    Apexora shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services. Our total liability for any claim arising under these terms shall not exceed the total fees paid by you to Apexora in the three (3) months preceding the claim.
                  </p>
                  <p className="text-secondary/60 leading-relaxed">
                    We do not guarantee specific revenue outcomes. Results depend on factors including payer policies, claim accuracy, and timely provision of information by the client.
                  </p>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-primary" />
                    5. Confidentiality & HIPAA
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    Both parties agree to maintain the confidentiality of all Protected Health Information (PHI) in accordance with the Health Insurance Portability and Accountability Act (HIPAA) and all applicable regulations. Apexora maintains a Business Associate Agreement (BAA) with all clients as required by HIPAA.
                  </p>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                    <RefreshCw size={20} className="text-primary" />
                    6. Termination
                  </h3>
                  <p className="text-secondary/60 leading-relaxed mb-4">
                    Either party may terminate the service agreement with thirty (30) days written notice. Upon termination, Apexora will provide all client data and records in a standard format within fifteen (15) business days. All outstanding fees for services rendered prior to termination remain due and payable.
                  </p>
                </section>

                <section className="mb-6">
                  <h3 className="text-xl font-bold text-secondary mb-4">7. Contact Us</h3>
                  <p className="text-secondary/60 leading-relaxed">
                    If you have any questions about these Terms of Service, please contact us at:
                    <br />
                    <strong>Email:</strong> info@apexoramedicalbilling.com
                    <br />
                    <strong>Address:</strong> Zulfiqarabad, Gilgit-Baltistan, Pakistan
                  </p>
                </section>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-secondary/5 bg-secondary/5 flex justify-end">
              <button
                onClick={onClose}
                className="bg-secondary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary/90 transition-all"
              >
                I Understand
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
