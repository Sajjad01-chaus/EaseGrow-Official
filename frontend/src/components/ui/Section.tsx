import { type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <motion.section
      id={id}
      className={`relative py-24 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
    >
      <div className="section-container">{children}</div>
    </motion.section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-16">
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider glass text-plasma-teal mb-4"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="text-lg text-muted max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export { fadeUp };
