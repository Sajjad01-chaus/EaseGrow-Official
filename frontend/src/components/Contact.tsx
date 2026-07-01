import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  User,
  Building2,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Section, SectionHeader } from "./ui/Section";
import { Button } from "./ui/Button";

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

type Status = "idle" | "submitting" | "success" | "error";

const INITIAL: FormState = { name: "", email: "", company: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email";
    }
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api";
      const response = await fetch(`${apiUrl}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || `Server error (${response.status})`);
      }

      setStatus("success");
      setForm(INITIAL);
      // Reset success message after 5s
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Get in Touch"
        title={
          <>
            Let's Build Your <span className="gradient-text">AI Workforce</span>
          </>
        }
        subtitle="Have a question or a custom AI project in mind? Drop us a message — we'll get back within 24 hours."
      />

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-border rounded-3xl p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Name */}
            <Field
              label="Name"
              icon={User}
              error={errors.name}
            >
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="form-input"
              />
            </Field>

            {/* Email */}
            <Field label="Email" icon={Mail} error={errors.email}>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="form-input"
              />
            </Field>

            {/* Company */}
            <Field label="Company (optional)" icon={Building2}>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                className="form-input"
              />
            </Field>

            {/* Message */}
            <Field label="Message" icon={MessageSquare} error={errors.message}>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your project or which AI agent you're interested in..."
                rows={4}
                className="form-input resize-none"
              />
            </Field>

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "submitting"}
              className="w-full"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </Button>

            {/* Status messages */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-plasma-teal text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                Message sent! We'll be in touch within 24 hours.
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm"
              >
                <AlertCircle className="w-5 h-5" />
                Something went wrong. Please try again or email us directly.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </Section>
  );
}

/** Reusable form field wrapper */
function Field({
  label,
  icon: Icon,
  error,
  children,
}: {
  label: string;
  icon: typeof Mail;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-2">{label}</label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon className="w-5 h-5 text-muted" />
        </div>
        <div className="[&_.form-input]:w-full [&_.form-input]:bg-void/50 [&_.form-input]:border [&_.form-input]:rounded-xl [&_.form-input]:pl-12 [&_.form-input]:pr-4 [&_.form-input]:py-3 [&_.form-input]:text-text [&_.form-input]:placeholder:text-muted/50 [&_.form-input]:focus:outline-none [&_.form-input]:focus:border-holo-lilac/50 [&_.form-input]:transition-colors [&_.form-input]:border-white/10">
          {children}
        </div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}
