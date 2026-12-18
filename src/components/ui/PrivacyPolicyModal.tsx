import { motion, AnimatePresence } from "motion/react";
import { X, ShieldCheck, Lock, Phone, MapPin } from "lucide-react";

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  const resetConsent = () => {
    localStorage.removeItem("crunch_cookie_consent");
    onClose();
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/85 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-2xl w-full kit-card bg-card/95 border-2 border-primary/40 rounded-[var(--radius-card)] p-6 md:p-8 shadow-[0_0_50px_rgba(0,0,0,0.95)] max-h-[85vh] flex flex-col text-foreground backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border/60">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-primary/20 text-accent border border-primary/30 shrink-0 shadow-inner">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-primary uppercase leading-none tracking-wide">
                    Privacy Policy & Cookies / Datenschutzerklärung
                  </h2>
                  <p className="font-serif text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider mt-1">
                    Crunch House Grafenwöhr • GDPR / DSGVO Compliance
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-accent transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto py-6 space-y-6 font-sans text-[length:var(--text-body)] text-foreground/90 pr-2">
              <section className="space-y-2">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  1. Responsible Party / Verantwortlicher
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  Crunch House Fried Chicken<br />
                  <span className="inline-flex items-center gap-1.5 mt-1.5 text-foreground font-medium">
                    <MapPin className="w-4 h-4 text-accent shrink-0" /> Alte Amberger Straße 21, 92655 Grafenwöhr, Germany
                  </span><br />
                  <span className="inline-flex items-center gap-1.5 mt-1 text-foreground font-medium">
                    <Phone className="w-4 h-4 text-accent shrink-0" /> Phone: <a href="tel:+4915259469524" className="text-primary underline hover:text-accent transition-colors font-bold">+49 152 59469524</a>
                  </span>
                </p>
              </section>

              <section className="space-y-2 border-t border-border/50 pt-4">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase">
                  2. Cookies & Local Storage / Cookie-Richtlinie
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  We use essential local storage cookies to remember your language preference and website consent status. Essential technical cookies are stored to allow seamless site navigation and interactive menu features without tracking your personal data across third-party networks.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  Wir verwenden essenzielle Speicher-Cookies, um Ihre Spracheinstellung und Cookie-Einwilligung zu speichern. Diese technisch notwendigen Cookies garantieren eine einwandfreie Funktion der Website ohne Tracking durch Dritte.
                </p>
              </section>

              <section className="space-y-2 border-t border-border/50 pt-4">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase">
                  3. Your Rights / Ihre Rechte (DSGVO / GDPR)
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  Under the EU General Data Protection Regulation (GDPR), you have full rights to information, correction, deletion, and restriction of your stored preferences. You can update or reset your cookie consent choices at any time below.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                  Gemäß DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten. Sie können Ihre Cookie-Einstellungen jederzeit zurücksetzen.
                </p>
              </section>
            </div>

            {/* Footer / Actions */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetConsent}
                className="btn-secondary min-h-0 text-xs py-2.5 px-5 font-bold uppercase rounded-full cursor-pointer hover:scale-105 transition-transform"
              >
                Reset Cookie Preferences / Cookies zurücksetzen
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary min-h-0 text-xs py-2.5 px-6 font-bold uppercase rounded-full cursor-pointer hover:scale-105 transition-transform"
              >
                Close / Schließen
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
