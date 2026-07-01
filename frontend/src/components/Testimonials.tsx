import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeader } from "./ui/Section";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  gradient: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "EaseGrow's AI receptionist replaced our front desk after hours. We went from missing 40% of calls to answering every single one — and booking 30% more appointments.",
    name: "Sarah Chen",
    role: "Operations Director",
    company: "BrightPath Dental",
    initials: "SC",
    gradient: "from-holo-lilac to-indigo",
  },
  {
    quote:
      "The WhatsApp support agent handles 80% of our customer queries automatically. Our team only steps in for complex issues now. ROI was visible in the first month.",
    name: "Marcus Rodriguez",
    role: "Head of Customer Success",
    company: "NexaCorp",
    initials: "MR",
    gradient: "from-plasma-teal to-indigo",
  },
  {
    quote:
      "We deployed a custom AI agent for our lead qualification process. It's like having 5 SDRs working 24/7 — except it never gets tired and never misses a follow-up.",
    name: "Priya Sharma",
    role: "VP of Sales",
    company: "QuantumLab",
    initials: "PS",
    gradient: "from-ion-gold to-holo-lilac",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const active = TESTIMONIALS[index];

  return (
    <Section id="testimonials">
      <SectionHeader
        eyebrow="Testimonials"
        title={
          <>
            Loved by <span className="gradient-text">Forward-Thinkers</span>
          </>
        }
        subtitle="Real results from businesses that put their operations on autopilot with EaseGrow."
      />

      <div className="max-w-3xl mx-auto">
        <div className="gradient-border rounded-3xl p-10 md:p-12 relative overflow-hidden">
          {/* Decorative quote */}
          <Quote className="absolute top-6 right-6 w-20 h-20 text-white/5" />

          {/* Stars */}
          <div className="flex gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-ion-gold text-ion-gold" />
            ))}
          </div>

          {/* Quote */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-lg md:text-xl leading-relaxed mb-8 text-text/95">
                "{active.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${active.gradient} flex items-center justify-center text-void font-bold`}
                >
                  {active.initials}
                </div>
                <div>
                  <div className="font-semibold">{active.name}</div>
                  <div className="text-sm text-muted">
                    {active.role}, {active.company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-gradient-to-r from-holo-lilac to-plasma-teal"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}
