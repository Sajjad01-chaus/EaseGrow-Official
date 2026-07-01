import { motion, type Variants } from "framer-motion";
import { Sparkles, Play, ArrowRight, Zap, Bot, MessageSquare } from "lucide-react";
import { Button } from "./ui/Button";

const floatBadge: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.6 + i * 0.15, type: "spring", stiffness: 120 },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-60" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-holo-lilac/20 blur-[100px]"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full bg-plasma-teal/15 blur-[120px]"
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-indigo/15 blur-[110px]"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-plasma-teal opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-plasma-teal" />
          </span>
          <span className="text-sm text-muted">
            Trusted by 50+ growing businesses
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          Grow on <span className="gradient-text">Autopilot</span>
          <br />
          with AI Agents
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We build AI receptionists, WhatsApp support agents, and voice AI that
          handle calls, chats, and customer support 24/7 — so you scale without
          the hiring headache.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Button variant="primary" size="lg" onClick={() => document.getElementById("book-demo")?.scrollIntoView({ behavior: "smooth" })}>
            <Sparkles className="w-5 h-5" />
            Book a Demo
          </Button>
          <Button variant="secondary" size="lg" onClick={() => document.getElementById("agents")?.scrollIntoView({ behavior: "smooth" })}>
            <Play className="w-5 h-5" />
            Explore AI Agents
          </Button>
        </motion.div>

        {/* Floating stat badges */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            custom={0}
            variants={floatBadge}
            initial="hidden"
            animate="visible"
            className="absolute -left-4 top-0 hidden md:block"
          >
            <div className="glass-card p-4 flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-lg bg-plasma-teal/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-plasma-teal" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-xs text-muted">Always On</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            variants={floatBadge}
            initial="hidden"
            animate="visible"
            className="absolute -right-4 top-8 hidden md:block"
          >
            <div className="glass-card p-4 flex items-center gap-3 animate-float-slow">
              <div className="w-10 h-10 rounded-lg bg-holo-lilac/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-holo-lilac" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">10k+</div>
                <div className="text-xs text-muted">Conversations</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={2}
            variants={floatBadge}
            initial="hidden"
            animate="visible"
            className="absolute left-1/4 -bottom-4 hidden md:block"
          >
            <div className="glass-card p-4 flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-lg bg-ion-gold/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-ion-gold" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold">99.2%</div>
                <div className="text-xs text-muted">Accuracy</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-1 text-muted"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowRight className="w-4 h-4 rotate-90" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
