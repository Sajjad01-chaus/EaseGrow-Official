import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Section, SectionHeader } from "./ui/Section";

export function BookDemo() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // The Cal.com embed URL — set via env, falls back to a placeholder.
  // User will replace VITE_CALCOM_EMBED_URL with their real Cal.com event link.
  const calcomUrl =
    import.meta.env.VITE_CALCOM_EMBED_URL ||
    "https://cal.com/easegrow/demo";

  useEffect(() => {
    // Give the iframe a moment; if it doesn't load, show the fallback.
    const timer = setTimeout(() => {
      if (!loaded) setError(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [loaded]);

  return (
    <Section id="book-demo" className="relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-indigo/10 blur-[120px] pointer-events-none" />

      <SectionHeader
        eyebrow="Book a Demo"
        title={
          <>
            See EaseGrow <span className="gradient-text">Live</span>
          </>
        }
        subtitle="Pick a time that works for you. We'll show you our AI agents in action and discuss how they fit your business — no pressure, no commitment."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <div className="gradient-border rounded-3xl overflow-hidden">
          {/* Header strip */}
          <div className="glass px-6 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-holo-lilac to-plasma-teal flex items-center justify-center">
              <Calendar className="w-5 h-5 text-void" />
            </div>
            <div>
              <div className="font-semibold">Book Your Demo Call</div>
              <div className="text-sm text-muted flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                30 minutes · Video call
              </div>
            </div>
          </div>

          {/* Cal.com embed */}
          <div ref={containerRef} className="bg-surface relative" style={{ minHeight: "560px" }}>
            {!error ? (
              <iframe
                src={calcomUrl}
                title="Book a demo with EaseGrow"
                className="w-full border-0"
                style={{ minHeight: "560px", height: "100%" }}
                onLoad={() => setLoaded(true)}
                loading="lazy"
              />
            ) : (
              /* Fallback — Cal.com link not configured yet */
              <FallbackCalcom calcomUrl={calcomUrl} />
            )}
          </div>
        </div>

        {/* Trust badges under the widget */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { icon: CheckCircle2, text: "No commitment required" },
            { icon: CheckCircle2, text: "100% free consultation" },
            { icon: CheckCircle2, text: "Custom AI roadmap included" },
          ].map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 text-sm text-muted justify-center text-center"
            >
              <badge.icon className="w-4 h-4 text-plasma-teal shrink-0" />
              <span className="hidden sm:inline">{badge.text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

/** Shown when Cal.com iframe fails to load — the embed URL hasn't been configured yet */
function FallbackCalcom({ calcomUrl }: { calcomUrl: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12" style={{ minHeight: "560px" }}>
      <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6">
        <Calendar className="w-10 h-10 text-holo-lilac" />
      </div>
      <h3 className="text-2xl font-bold mb-3">Ready to Book?</h3>
      <p className="text-muted max-w-md mb-2">
        Our scheduling widget is being configured. In the meantime, you can book directly:
      </p>
      <a
        href={calcomUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-holo-lilac via-indigo to-plasma-teal text-void font-semibold hover:scale-[1.02] transition-transform"
      >
        <Calendar className="w-5 h-5" />
        Open Booking Page
      </a>
      <p className="text-xs text-muted mt-6 flex items-center gap-1.5">
        <AlertCircle className="w-3.5 h-3.5" />
        Admin: set VITE_CALCOM_EMBED_URL to enable inline booking
      </p>
    </div>
  );
}
