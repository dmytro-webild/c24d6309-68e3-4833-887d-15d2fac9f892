import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, ShieldCheck, X } from "lucide-react";

interface CookieConsentProps {
  onOpenPrivacy: () => void;
}

export default function CookieConsent({ onOpenPrivacy }: CookieConsentProps) {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("crunch_cookie_consent");
    if (!consent) {
      // Small delay for smooth entrance
      const timer = setTimeout(() => setShowBanner(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (type: "all" | "essential") => {
    localStorage.setItem("crunch_cookie_consent", type);
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-[9999] max-w-lg w-full kit-card bg-card/95 border-2 border-accent/40 rounded-[var(--radius-card)] p-5 md:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.95)] backdrop-blur-md text-foreground"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-accent/15 text-accent border border-accent/30 shrink-0 shadow-inner">
              <Cookie className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent uppercase tracking-wide leading-tight">
                  Cookie Privacy Notice / Datenschutz
                </h3>
                <button
                  type="button"
                  onClick={() => handleAccept("essential")}
                  aria-label="Close cookie banner"
                  className="text-muted-foreground hover:text-accent transition-colors p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="font-sans text-[length:var(--text-small)] text-muted-foreground mt-2 leading-relaxed">
                We use essential cookies and storage to ensure website functionality and protect your privacy in compliance with GDPR. / Wir nutzen essenzielle Cookies zum Schutz Ihrer Privatsphäre nach DSGVO.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 mt-4">
                <button
                  type="button"
                  onClick={() => handleAccept("all")}
                  className="btn-primary min-h-0 text-xs py-2 px-4 flex items-center gap-1.5 font-bold cursor-pointer rounded-full"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Accept All / Alle Akzeptieren</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAccept("essential")}
                  className="btn-secondary min-h-0 text-xs py-2 px-4 cursor-pointer rounded-full"
                >
                  <span>Essential Only / Nur Essenzielle</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-xs font-serif uppercase tracking-wider text-accent underline hover:text-accent/80 transition-colors ml-auto py-1 px-2 cursor-pointer"
                >
                  Privacy Policy / Datenschutz
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
