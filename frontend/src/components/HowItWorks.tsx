import { motion } from "framer-motion";
import { Plug, Brain, Rocket } from "lucide-react";
import { Section, SectionHeader, fadeUp } from "./ui/Section";

const STEPS = [
  {
    num: "01",
    icon: Plug,
    title: "Connect",
    description:
      "We integrate our AI agents with your existing tools — phone system, WhatsApp Business, CRM, calendar, and knowledge base. No infrastructure changes needed.",
    color: "#B9A7FF",
  },
  {
    num: "02",
    icon: Brain,
    title: "Train",
    description:
      "Our team trains the AI on your business data, FAQs, scripts, and workflows. We refine it until it sounds exactly like your brand and handles edge cases.",
    color: "#00F5D4",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Deploy",
    description:
      "We launch your AI agents into production with monitoring, analytics, and continuous optimization. Scale up or down anytime — pay only for what you use.",
    color: "#FFD66B",
  },
];

export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHeader
        eyebrow="How It Works"
        title={
          <>
            From Setup to Scale in <span className="gradient-text">3 Steps</span>
          </>
        }
        subtitle="A simple, proven process that gets your AI agents live and handling real conversations — fast."
      />

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-24 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-holo-lilac via-plasma-teal to-ion-gold opacity-30" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {STEPS.map((step) => (
            <motion.div key={step.num} variants={fadeUp} className="relative">
              {/* Step number */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div
                    className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center relative z-10"
                    style={{ borderColor: `${step.color}30` }}
                  >
                    <step.icon className="w-9 h-9" style={{ color: step.color }} />
                  </div>
                  {/* Glow */}
                  <div
                    className="absolute inset-0 rounded-2xl blur-xl opacity-40"
                    style={{ backgroundColor: `${step.color}30` }}
                  />
                  {/* Number badge */}
                  <div
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-20"
                    style={{ backgroundColor: step.color, color: "#07070A" }}
                  >
                    {step.num}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
