import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { XIcon, LinkedinIcon, GithubIcon, YoutubeIcon } from "./icons/SocialIcons";

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "#top" },
    { label: "AI Agents", href: "#agents" },
    { label: "Pricing", href: "#pricing" },
    { label: "Book a Demo", href: "#book-demo" },
  ],
  Solutions: [
    { label: "Zara — AI Receptionist", href: "#agents" },
    { label: "Joe — WhatsApp Support", href: "#agents" },
    { label: "Ayna — Voice AI", href: "#agents" },
    { label: "Liza — Custom AI", href: "#agents" },
  ],
  Resources: [
    { label: "Live Demos", href: "#demos" },
    { label: "How It Works", href: "#how" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

const SOCIALS = [
  { icon: XIcon, href: "#", label: "Twitter / X" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: GithubIcon, href: "#", label: "GitHub" },
  { icon: YoutubeIcon, href: "#", label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative border-t border-white/10 pt-20 pb-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-indigo/5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Newsletter + CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-border rounded-3xl p-10 mb-16 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-3">
            Stay in the <span className="gradient-text">Loop</span>
          </h3>
          <p className="text-muted max-w-md mx-auto mb-8">
            Get the latest on AI automation, new agent launches, and growth tips — straight to your inbox.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 bg-void/50 border border-white/10 rounded-full px-5 py-3 text-text placeholder:text-muted/50 focus:outline-none focus:border-holo-lilac/50 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-holo-lilac via-indigo to-plasma-teal text-void font-semibold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              {subscribed ? (
                "Subscribed! ✓"
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-holo-lilac via-indigo to-plasma-teal flex items-center justify-center">
                <span className="text-void font-bold text-lg font-display">E</span>
              </div>
              <span className="text-xl font-bold font-display">
                Ease<span className="gradient-text">Grow</span>
              </span>
            </div>
            <p className="text-muted text-sm max-w-xs mb-6 leading-relaxed">
              We build AI agents that handle calls, chats, and customer support —
              so you can scale without the hiring headache.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted hover:text-text hover:bg-white/10 transition-all"
                >
                  <social.icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold mb-4">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-text transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} EaseGrow. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#top" className="hover:text-text transition-colors">Privacy Policy</a>
            <a href="#top" className="hover:text-text transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
