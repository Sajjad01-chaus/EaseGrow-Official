import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Section, SectionHeader, fadeUp } from "./ui/Section";
import { GlassCard } from "./ui/GlassCard";

interface Agent {
  name: string;
  role: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  glow: "violet" | "teal" | "gold" | "none";
  gradient: string;
  avatar: string;
}

const AGENTS: Agent[] = [
  {
    name: "Zara",
    role: "AI Receptionist",
    tagline: "Never miss a call",
    description:
      "An AI voice agent that answers calls, books appointments, and handles FAQs — sounding just like your best employee.",
    features: [
      "Answers 24/7, zero hold time",
      "Books appointments directly",
      "Handles FAQs & call routing",
      "Multilingual support",
    ],
    accent: "holo-lilac",
    glow: "violet",
    gradient: "from-holo-lilac/20 to-indigo/10",
    avatar: "/avatars/zara.svg",
  },
  {
    name: "Joe",
    role: "WhatsApp Support Agent",
    tagline: "Support at scale",
    description:
      "A WhatsApp-native AI that resolves customer queries, processes orders, and escalates complex issues to your team.",
    features: [
      "Instant WhatsApp responses",
      "Order tracking & status",
      "Smart escalation to humans",
      "Rich media & catalog sharing",
    ],
    accent: "plasma-teal",
    glow: "teal",
    gradient: "from-plasma-teal/20 to-indigo/10",
    avatar: "/avatars/joe.svg",
  },
  {
    name: "Ayna",
    role: "Voice AI",
    tagline: "Conversational intelligence",
    description:
      "Natural voice AI for phone systems, IVR replacement, and voice-driven workflows that feel effortless.",
    features: [
      "Human-quality voice synthesis",
      "Real-time speech recognition",
      "Custom voice cloning",
      "CRM & calendar integration",
    ],
    accent: "ion-gold",
    glow: "gold",
    gradient: "from-ion-gold/20 to-holo-lilac/10",
    avatar: "/avatars/ayna.svg",
  },
  {
    name: "Liza",
    role: "Custom AI Agent",
    tagline: "Built for your workflow",
    description:
      "Tailored AI agents that integrate with your tools, data, and processes — automating your unique business needs.",
    features: [
      "Custom training on your data",
      "API & tool integrations",
      "Multi-channel deployment",
      "Analytics & optimization",
    ],
    accent: "indigo",
    glow: "violet",
    gradient: "from-indigo/20 to-plasma-teal/10",
    avatar: "/avatars/liza.svg",
  },
];

export function AgentShowcase() {
  return (
    <Section id="agents">
      <SectionHeader
        eyebrow="Our AI Agents"
        title={
          <>
            Meet Your New <span className="gradient-text">AI Workforce</span>
          </>
        }
        subtitle="Each agent is purpose-built to handle a specific part of your business — so your team can focus on what matters."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {AGENTS.map((agent) => (
          <motion.div key={agent.name} variants={fadeUp}>
            <GlassCard glow={agent.glow} className="h-full group">
              {/* Avatar + Name */}
              <div className="flex items-start gap-4 mb-5">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${agent.gradient} blur-md opacity-60`}
                  />
                  <img
                    src={agent.avatar}
                    alt={agent.name}
                    className="relative w-16 h-16 rounded-full ring-2 ring-white/10"
                  />
                  {/* Online indicator */}
                  <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full bg-${agent.accent} border-2 border-void`} />
                </div>
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider text-${agent.accent} mb-1`}>
                    {agent.tagline}
                  </div>
                  <h3 className="text-2xl font-bold">{agent.name}</h3>
                  <p className="text-sm text-muted">{agent.role}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted mb-6 leading-relaxed">{agent.description}</p>

              {/* Features */}
              <ul className="space-y-2.5">
                {agent.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`shrink-0 w-5 h-5 rounded-full bg-${agent.accent}/15 flex items-center justify-center`}>
                      <Check className={`w-3 h-3 text-${agent.accent}`} />
                    </div>
                    <span className="text-sm text-text/90">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => document.getElementById("demos")?.scrollIntoView({ behavior: "smooth" })}
                className={`mt-6 text-sm font-medium text-${agent.accent} flex items-center gap-1 group/btn hover:gap-2 transition-all`}
              >
                Watch Demo
                <span className="transition-transform group-hover/btn:translate-x-1">→</span>
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}