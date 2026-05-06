import { motion, AnimatePresence } from "motion/react";
import { X, GraduationCap, ExternalLink } from "lucide-react";

const ENROLLMENT_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScEcsELZfCxnyRFu_47OWPSX3Mz94khMiWHbOfWE4TdI3UqDw/viewform";

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnrollmentModal({ isOpen, onClose }: EnrollmentModalProps) {
  const handleOpen = () => {
    window.open(ENROLLMENT_FORM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-secondary/80 backdrop-blur-md"
          />

          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-surface">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-secondary leading-none">Course Enrollment</h2>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-[0.18em] mt-1">
                    Join our 2-Month Intensive Program
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 bg-white hover:bg-surface rounded-full flex items-center justify-center text-muted border border-border shadow-sm transition-colors duration-200"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="px-8 py-10 flex flex-col items-center text-center">
              {/* Icon circle */}
              <div className="w-20 h-20 bg-primary/8 rounded-full flex items-center justify-center mb-6">
                <GraduationCap size={38} className="text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-secondary mb-3">Ready to Enroll?</h3>
              <p className="text-muted leading-relaxed mb-8 max-w-xs">
                Click the button below to access our enrollment form. You'll be redirected to Google Forms to complete your application.
              </p>

              <button
                onClick={handleOpen}
                className="btn-primary w-full justify-center text-base py-4"
              >
                <ExternalLink size={18} />
                Open Enrollment Form
              </button>

              <p className="mt-4 text-xs text-muted">
                You'll be redirected to Google Forms in a new tab
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
