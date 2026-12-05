"use client";

import { useRef, useState } from "react";
import {
  Send,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";
import { socialLinks } from "@/data/socialLinks";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { contact } = siteConfig;

  useGSAP(
    () => {
      gsap.from(".contact-anim-panel", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });
    },
    { scope: containerRef }
  );

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errors.message = "Message cannot be empty.";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Please provide at least 10 characters.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setFormErrors({});
      } else {
        setSubmitStatus(data.error || "Submission failed. Please try again.");
      }
    } catch {
      setSubmitStatus("Network error occurred. Please try contacting directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="py-24 md:py-36 px-6 sm:px-8 max-w-7xl mx-auto border-t border-border"
    >
      <SectionHeading
        number="05"
        label="Start a Conversation"
        title="HAVE AN IDEA? LET'S BUILD IT."
        description={contact.subtext}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Inquiries & Socials */}
        <div className="contact-anim-panel lg:col-span-5 space-y-8">
          {/* Email Quick Action Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border">
            <span className="font-mono text-xs uppercase tracking-widest text-muted block mb-2">
              Direct Contact
            </span>
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-lg sm:text-xl font-bold text-primary hover:text-accent transition-colors break-all"
              >
                {contact.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-surface-elevated border border-border text-secondary hover:text-accent hover:border-accent transition-colors focus-visible:outline-accent"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <Check size={16} className="text-accent" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>
            {copiedEmail && (
              <span className="font-mono text-[11px] text-accent mt-2 block animate-in fade-in">
                ✓ Copied to clipboard!
              </span>
            )}
          </div>

          {/* Social Profiles Grid */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border">
            <span className="font-mono text-xs uppercase tracking-widest text-muted block mb-4">
              Digital Coordinates
            </span>
            <div className="space-y-3">
              {socialLinks
                .filter((link) => link.url !== null)
                .map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-surface-elevated/70 border border-border/80 hover:border-accent/60 group transition-all"
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-primary group-hover:text-accent transition-colors">
                      {link.name}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-secondary group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="contact-anim-panel lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-10 rounded-2xl bg-surface border border-border space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-border/80">
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-primary">
                Send a Transmission
              </h3>
              <MessageSquare size={18} className="text-accent" />
            </div>

            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
              >
                Your Name *
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g. Alex Mercer"
                className={`w-full px-4 py-3.5 rounded-xl bg-surface-elevated border text-primary text-sm focus:outline-none transition-colors ${
                  formErrors.name
                    ? "border-red-500 focus:border-red-500"
                    : "border-border focus:border-accent"
                }`}
              />
              {formErrors.name && (
                <span className="font-mono text-xs text-red-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {formErrors.name}
                </span>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
              >
                Your Email *
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="e.g. alex@company.com"
                className={`w-full px-4 py-3.5 rounded-xl bg-surface-elevated border text-primary text-sm focus:outline-none transition-colors ${
                  formErrors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-border focus:border-accent"
                }`}
              />
              {formErrors.email && (
                <span className="font-mono text-xs text-red-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {formErrors.email}
                </span>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block font-mono text-xs uppercase tracking-wider text-secondary mb-2"
              >
                Project Details or Inquiry *
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about your product vision, timeline, or requirements..."
                className={`w-full px-4 py-3.5 rounded-xl bg-surface-elevated border text-primary text-sm focus:outline-none transition-colors resize-none ${
                  formErrors.message
                    ? "border-red-500 focus:border-red-500"
                    : "border-border focus:border-accent"
                }`}
              />
              {formErrors.message && (
                <span className="font-mono text-xs text-red-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {formErrors.message}
                </span>
              )}
            </div>

            {/* Submission Status Feedback Alert */}
            {submitStatus === "success" && (
              <div className="p-4 rounded-xl bg-accent/15 border border-accent text-accent font-mono text-xs flex items-center gap-2">
                <Check size={16} />
                <span>Message sent successfully! I will respond within 24 hours.</span>
              </div>
            )}

            {submitStatus && submitStatus !== "success" && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                <span>{submitStatus}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-mono text-xs sm:text-sm font-bold uppercase tracking-wider bg-accent text-background hover:bg-accent-hover transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md active:scale-[0.99] focus-visible:outline-accent"
            >
              {isSubmitting ? (
                <span>Transmitting Data...</span>
              ) : (
                <>
                  <span>Dispatch Message</span>
                  <Send size={15} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
