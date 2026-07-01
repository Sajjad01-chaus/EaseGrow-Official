import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Video } from "lucide-react";
import { Section, SectionHeader, fadeUp } from "./ui/Section";

interface Demo {
  id: string;
  agentName: string;
  title: string;
  description: string;
  accent: string;
  avatar: string;
  poster: string;
  videoUrl: string;
  duration: string;
}

const DEMOS: Demo[] = [
  {
    id: "receptionist",
    agentName: "Zara",
    title: "AI Receptionist in Action",
    description:
      "Watch Zara handle an inbound call, answer questions, and book an appointment — in real time.",
    accent: "#B9A7FF",
    avatar: "/avatars/zara.svg",
    poster: "",
    videoUrl: "",
    duration: "2:30",
  },
  {
    id: "whatsapp",
    agentName: "Joe",
    title: "WhatsApp Support Agent",
    description:
      "See how Joe resolves customer queries on WhatsApp, processes a refund request, and escalates to a human when needed.",
    accent: "#00F5D4",
    avatar: "/avatars/joe.svg",
    poster: "",
    videoUrl: "",
    duration: "3:15",
  },
  {
    id: "voice",
    agentName: "Ayna",
    title: "Voice AI Demo",
    description:
      "A natural conversation with Ayna — booking a table at a restaurant, answering menu questions, and confirming details.",
    accent: "#FFD66B",
    avatar: "/avatars/ayna.svg",
    poster: "",
    videoUrl: "",
    duration: "1:45",
  },
  {
    id: "custom",
    agentName: "Liza",
    title: "Custom AI Workflow",
    description:
      "Watch Liza automate a multi-step business workflow — from data extraction to CRM updates and follow-up emails.",
    accent: "#6366F1",
    avatar: "/avatars/liza.svg",
    poster: "",
    videoUrl: "",
    duration: "4:00",
  },
];

export function DemoVideos() {
  const [activeDemo, setActiveDemo] = useState<Demo | null>(null);

  return (
    <Section id="demos" className="relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo/5 to-transparent pointer-events-none" />

      <SectionHeader
        eyebrow="Live Demos"
        title={
          <>
            See Our AI Agents <span className="gradient-text">in Action</span>
          </>
        }
        subtitle="Don't just take our word for it — watch real recordings of our AI agents handling real business scenarios."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEMOS.map((demo) => (
          <motion.div key={demo.id} variants={fadeUp}>
            <button
              onClick={() => setActiveDemo(demo)}
              className="group relative w-full text-left gradient-border overflow-hidden rounded-2xl hover:-translate-y-1 transition-all duration-300"
              style={{ minHeight: "280px" }}
            >
              {/* Poster area with avatar */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${demo.accent}15, transparent 70%), linear-gradient(135deg, #101018, #16161F)`,
                }}
              >
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 grid-bg opacity-20" />

                {/* Agent avatar */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div
                    className="absolute inset-0 rounded-full blur-xl"
                    style={{ backgroundColor: `${demo.accent}30` }}
                  />
                  <img
                    src={demo.avatar}
                    alt={demo.agentName}
                    className="relative w-24 h-24 rounded-full ring-2 ring-white/10"
                  />
                </motion.div>
              </div>

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm border-2"
                  style={{ borderColor: demo.accent, backgroundColor: `${demo.accent}20` }}
                >
                  <Play className="w-7 h-7 ml-1" fill={demo.accent} style={{ color: demo.accent }} />
                </div>
              </div>

              {/* Duration badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-xs text-muted flex items-center gap-1.5">
                <Video className="w-3 h-3" />
                {demo.duration}
              </div>

              {/* Info */}
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-void via-void/90 to-transparent">
                <div
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: demo.accent }}
                >
                  <img src={demo.avatar} alt={demo.agentName} className="w-5 h-5 rounded-full" />
                  {demo.agentName}
                </div>
                <h3 className="text-xl font-bold mb-1">{demo.title}</h3>
                <p className="text-sm text-muted line-clamp-2">{demo.description}</p>
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Video lightbox modal */}
      <AnimatePresence>
        {activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDemo(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-void/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveDemo(null)}
                className="absolute -top-12 right-0 text-muted hover:text-text transition-colors flex items-center gap-2"
              >
                <span className="text-sm">Close</span>
                <X className="w-6 h-6" />
              </button>

              {/* Video container */}
              <div className="gradient-border p-2 rounded-2xl">
                <div
                  className="aspect-video rounded-xl flex items-center justify-center overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${activeDemo.accent}10, transparent 70%), linear-gradient(135deg, #101018, #16161F)`,
                  }}
                >
                  {activeDemo.videoUrl ? (
                    <video
                      src={activeDemo.videoUrl}
                      poster={activeDemo.poster}
                      controls
                      autoPlay
                      className="w-full h-full"
                    >
                      Your browser does not support video playback.
                    </video>
                  ) : (
                    <div className="text-center p-8">
                      <div className="inline-flex items-center gap-3 mb-6">
                        <div
                          className="absolute inset-0 rounded-full blur-lg"
                          style={{ backgroundColor: `${activeDemo.accent}20` }}
                        />
                        <img
                          src={activeDemo.avatar}
                          alt={activeDemo.agentName}
                          className="relative w-20 h-20 rounded-full ring-2 ring-white/10"
                        />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{activeDemo.agentName}</h3>
                      <p className="text-muted max-w-md mx-auto mb-2">
                        {activeDemo.description}
                      </p>
                      <p className="text-sm text-plasma-teal mt-4">
                        📹 Demo video coming soon — replace with your recording
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}