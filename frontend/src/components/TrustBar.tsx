import { motion } from "framer-motion";

const LOGOS = [
  "TechFlow",
  "NexaCorp",
  "BrightPath",
  "QuantumLab",
  "VertexAI",
  "CloudPeak",
  "DataNova",
  "SynergyOps",
];

export function TrustBar() {
  return (
    <section className="relative py-12 border-y border-white/5">
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted mb-8"
        >
          Powering AI automation for forward-thinking companies
        </motion.p>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-void to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-void to-transparent z-10" />

          <div className="flex gap-12 animate-marquee">
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-2 shrink-0 opacity-50 hover:opacity-100 transition-opacity"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-muted">
                    {logo.charAt(0)}
                  </span>
                </div>
                <span className="text-lg font-semibold text-muted font-display whitespace-nowrap">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
