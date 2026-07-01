import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Section, SectionHeader, fadeUp } from "./ui/Section";
import { Button } from "./ui/Button";

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  cta: string;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$499",
    period: "/mo",
    description: "Perfect for small businesses getting started with AI automation.",
    features: [
      "1 AI Agent (choose one)",
      "Up to 500 conversations/mo",
      "Basic integrations (email + calendar)",
      "Standard training on your data",
      "Email support",
      "Monthly performance report",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "$1,499",
    period: "/mo",
    description: "For growing teams that need multiple agents and deeper automation.",
    features: [
      "Up to 3 AI Agents",
      "Up to 5,000 conversations/mo",
      "Premium integrations (CRM + WhatsApp + Phone)",
      "Advanced custom training",
      "Priority support (24h response)",
      "Weekly performance reports",
      "A/B testing & optimization",
    ],
    popular: true,
    cta: "Start Growing",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for organizations with custom AI requirements.",
    features: [
      "Unlimited AI Agents",
      "Unlimited conversations",
      "Custom integrations & APIs",
      "Dedicated AI training team",
      "24/7 dedicated support",
      "Real-time analytics dashboard",
      "SLA guarantees & compliance",
      "On-premise deployment option",
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

export function Pricing() {
  const scrollToBooking = () =>
    document.getElementById("book-demo")?.scrollIntoView({ behavior: "smooth" });

  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow="Pricing"
        title={
          <>
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </>
        }
        subtitle="Pick a plan that scales with you. No hidden fees, cancel anytime. All plans include a 14-day free trial."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PLANS.map((plan) => (
          <motion.div
            key={plan.name}
            variants={fadeUp}
            className={`relative ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-holo-lilac via-indigo to-plasma-teal text-void text-xs font-bold flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5" />
                  MOST POPULAR
                </div>
              </div>
            )}

            <div
              className={`gradient-border h-full p-8 rounded-2xl flex flex-col ${
                plan.popular
                  ? "border-plasma-teal/30 glow-teal"
                  : ""
              }`}
              style={
                plan.popular
                  ? { boxShadow: "0 0 50px rgba(0, 245, 212, 0.15)" }
                  : undefined
              }
            >
              {/* Plan name */}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-muted mb-6 min-h-[40px]">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-muted ml-1">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div
                      className={`shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? "bg-plasma-teal/20" : "bg-white/5"
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          plan.popular ? "text-plasma-teal" : "text-holo-lilac"
                        }`}
                      />
                    </div>
                    <span className="text-sm text-text/90">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.popular ? "primary" : "secondary"}
                size="md"
                onClick={scrollToBooking}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
