import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "violet" | "teal" | "gold" | "none";
}

const glowClasses = {
  violet: "hover:glow-violet",
  teal: "hover:glow-teal",
  gold: "hover:glow-gold",
  none: "",
};

export function GlassCard({
  children,
  className = "",
  hover = true,
  glow = "violet",
}: GlassCardProps) {
  return (
    <div
      className={`gradient-border p-6 transition-all duration-300 ${
        hover ? `hover:-translate-y-1 ${glowClasses[glow]}` : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
