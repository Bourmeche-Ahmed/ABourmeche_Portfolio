import { useState, useEffect } from "react";
import {
  Send,
  Github,
  Linkedin,
  Mail,
  CheckCircle,
  AlertCircle,
  Download,
  Copy,
  Check,
} from "lucide-react";
import emailjs from "emailjs-com";
import { SectionHeader } from "./SectionHeader";
import { ASSET_PATHS, triggerResumeDownload } from "@/lib/paths";
import { copyToClipboard } from "@/lib/utils";

const TARGET_EMAIL = "ahmed.bourmeche@insat.ucar.tn";

const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "CttQF4TAsxgsNuuOg";
const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_l6rmlzb";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_2364qte";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (EMAILJS_PUBLIC_KEY) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }
  }, []);

  const handleCopyEmail = async () => {
    await copyToClipboard(TARGET_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const emailSubject = encodeURIComponent(`PFE / Portfolio Inquiry from ${form.name}`);
    const emailBody = encodeURIComponent(
      `From: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    if (EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            to_email: TARGET_EMAIL,
            email_to: TARGET_EMAIL,
            recipient: TARGET_EMAIL,
            user_email: TARGET_EMAIL,
            to_name: "Ahmed Bourmeche",
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            reply_to: form.email,
          },
          EMAILJS_PUBLIC_KEY
        );

        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } catch (err: any) {
        const errDetail = err?.text || err?.message || "";
        setError(
          `Email service unavailable${errDetail ? ` (${errDetail})` : ""}. Opening your email client for ${TARGET_EMAIL}...`
        );
        window.location.href = `mailto:${TARGET_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
      } finally {
        setLoading(false);
      }
    } else {
      window.location.href = `mailto:${TARGET_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const socials = [
    {
      icon: Mail,
      label: TARGET_EMAIL,
      href: `mailto:${TARGET_EMAIL}`,
      title: "Email",
    },
    {
      icon: Linkedin,
      label: "linkedin.com/in/ahmed-bourmeche",
      href: "https://www.linkedin.com/in/ahmed-bourmeche/",
      title: "LinkedIn",
    },
    {
      icon: Github,
      label: "github.com/Bourmeche-Ahmed",
      href: "https://github.com/Bourmeche-Ahmed",
      title: "GitHub",
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20 bg-bg-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Discuss Your Next Embedded Project"
          subtitle="Available for a 6-month final-year engineering internship (PFE) in Europe starting February 2027."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-card space-y-4">
              <h3 className="font-heading font-semibold text-lg text-text">
                Recruiting or R&amp;D Collaboration
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Reach out directly for PFE internship opportunities in embedded systems, firmware development, electronics / PCB design, robotics, or industrial IoT.
              </p>

              <div className="pt-1 flex flex-col gap-2.5">
                <a
                  href={ASSET_PATHS.cv()}
                  download="Ahmed_Bourmeche_RESUME.pdf"
                  onClick={triggerResumeDownload}
                  className="btn-primary w-full"
                >
                  <Download className="w-4 h-4" />
                  <span>Download My CV (PDF)</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="btn-secondary w-full text-xs"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      <span>Copied: {TARGET_EMAIL}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface p-6 shadow-card space-y-3.5">
              <h3 className="font-heading font-semibold text-base text-text">
                Direct Channels
              </h3>
              <div className="space-y-3">
                {socials.map((s) => (
                  <a
                    key={s.title}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 p-2 -mx-2 rounded-md hover:bg-bg-alt transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-md bg-accent-soft border border-accent/20 flex items-center justify-center text-accent shrink-0">
                      <s.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        {s.title}
                      </p>
                      <p className="text-sm text-text font-medium truncate group-hover:text-accent transition-colors">
                        {s.label}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-card">
              <div className="pb-4 mb-5 border-b border-border">
                <h3 className="font-heading font-semibold text-lg text-text">
                  Send a Message
                </h3>
                <p className="text-xs text-text-muted mt-0.5">
                  Delivered directly to <span className="text-text font-medium">{TARGET_EMAIL}</span>
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-md border border-accent/30 bg-accent-soft flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <div>
                    <p className="font-semibold text-sm text-text">Message sent</p>
                    <p className="text-xs text-text-muted mt-0.5">
                      Thank you for reaching out. I will respond promptly.
                    </p>
                  </div>
                </div>
              ) : error ? (
                <div className="p-4 rounded-md border border-border bg-bg-alt mb-4 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-text">{error}</p>
                    <button
                      onClick={() => setError(null)}
                      className="text-xs text-accent underline mt-1"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name or company"
                      className="w-full px-3.5 py-2.5 rounded-md bg-bg border border-border text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-md bg-bg border border-border text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Share details about the internship role, team, or project..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-bg border border-border text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-2.5"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
