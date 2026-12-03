"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Copy,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/common/Icons";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.brand.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or reach out directly.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <section className="page-section">
        <div className="page-container">

          {/* Page Header (Full Width, Centered, Gap: 24px) */}
          <div className="w-full mx-auto flex flex-col items-center justify-center text-center gap-6 mb-16 pt-8">
            <div
              style={{ padding: "8px 20px" }}
              className="self-center w-fit inline-flex items-center gap-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-primary)]/25 hover:border-white/50 hover:shadow-[0_0_24px_rgba(59,130,246,0.5),inset_0_0_12px_rgba(59,130,246,0.3)]"
            >
              <span>GET IN TOUCH</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--color-text)] tracking-tight">
              Let&apos;s Talk For Your Next Projects
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-3xl mx-auto">
              Whether you&apos;re hiring a Backend Engineer, need a custom web application, or want to build an E-Commerce or LMS platform—I&apos;m ready to help you scale with confidence.
            </p>
          </div>

          {/* Two-Column Layout */}
          <div
            style={{ paddingTop: "30px" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start w-full"
          >

            {/* Left: Contact Info (Padding: 20px, Gap: 20px) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div style={{ padding: "20px" }} className="glass-card flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-bold text-[var(--color-text)] mb-1">Contact Information</h2>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    Feel free to reach out via email or phone. I prioritize fast responses, typically replying within a few hours.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Location */}
                  <div
                    style={{ padding: "10px" }}
                    className="flex items-start gap-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                  >
                    <div className="text-[var(--color-primary-light)] shrink-0 bg-transparent border-0 p-1">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-[var(--color-text-dim)] mb-1">
                        Location
                      </h4>
                      <p className="text-sm font-semibold text-[var(--color-text)]">
                        {siteConfig.brand.location}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div
                    style={{ padding: "10px" }}
                    className="flex items-start justify-between gap-3 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-[var(--color-accent)] shrink-0 bg-transparent border-0 p-1">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs uppercase font-bold tracking-wider text-[var(--color-text-dim)] mb-1">
                          Email Address
                        </h4>
                        <a
                          href={`mailto:${siteConfig.brand.email}`}
                          className="text-sm font-semibold text-[var(--color-text)] hover:text-[var(--color-primary-light)] transition-colors break-all"
                        >
                          {siteConfig.brand.email}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      style={{ backgroundColor: "transparent", border: "none" }}
                      className="p-2.5 rounded-xl bg-transparent hover:bg-[var(--color-surface-subtle-hover)] text-[var(--color-text)] transition-colors shrink-0 border-0"
                      title="Copy email"
                      aria-label="Copy email"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-[var(--color-text-muted)]" />
                      )}
                    </button>
                  </div>

                  {/* WhatsApp */}
                  <div
                    style={{ padding: "10px" }}
                    className="flex items-start gap-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                  >
                    <div className="text-emerald-600 dark:text-emerald-400 shrink-0 bg-transparent border-0 p-1">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold tracking-wider text-[var(--color-text-dim)] mb-1">
                        WhatsApp
                      </h4>
                      <a
                        href={siteConfig.brand.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[var(--color-text)] hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        {siteConfig.brand.whatsappHandle}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Links (20px gap, padded icons with rounded-xl, 0 border) */}
                <div className="pt-2 border-0 flex flex-col gap-3">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[var(--color-text-dim)]">
                    Follow My Engineering Work
                  </h4>
                  <div className="flex items-center gap-5">
                    <a
                      href={siteConfig.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-surface-subtle-hover)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-all hover:-translate-y-0.5 shadow-sm"
                      aria-label="GitHub Profile"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-surface-subtle-hover)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-all hover:-translate-y-0.5 shadow-sm"
                      aria-label="LinkedIn Profile"
                    >
                      <LinkedinIcon className="w-5 h-5" />
                    </a>
                    <a
                      href={siteConfig.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-surface-subtle-hover)] text-emerald-600 dark:text-emerald-400 border border-[var(--color-border)] hover:border-emerald-500 transition-all hover:-translate-y-0.5 shadow-sm"
                      aria-label="WhatsApp"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form (Padding: 20px, Gap: 20px) */}
            <div className="lg:col-span-7">
              <div style={{ padding: "20px" }} className="glass-card border border-[var(--color-border)] shadow-2xl flex flex-col gap-5">
                {isSubmitted ? (
                  <div className="py-16 text-center flex flex-col items-center justify-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--color-text)]">Message Sent Successfully!</h3>
                    <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto">
                      Thank you for reaching out, {formData.fullName}. I have received your message and will review it promptly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          subject: "",
                          message: "",
                        });
                        setErrorMessage(null);
                      }}
                      className="btn-base btn-outline mt-4"
                    >
                      <span>Send Another Message</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <h3 className="text-xl font-bold text-white">Send a Message</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                          Full Name <span className="text-[var(--color-primary-light)]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          placeholder="e.g. John Doe"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          style={{ padding: "10px 16px", borderRadius: "14px" }}
                          className="w-full rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                          Email Address <span className="text-[var(--color-primary-light)]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={{ padding: "10px 16px", borderRadius: "14px" }}
                          className="w-full rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          style={{ padding: "10px 16px", borderRadius: "14px" }}
                          className="w-full rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm"
                        />
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                          Subject <span className="text-[var(--color-primary-light)]">*</span>
                        </label>
                        <input
                          id="subject"
                          type="text"
                          required
                          placeholder="e.g. Backend Architecture Consultation"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          style={{ padding: "10px 16px", borderRadius: "14px" }}
                          className="w-full rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                        Project Details <span className="text-[var(--color-primary-light)]">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        placeholder="Tell me about your project, timeline, tech stack, and goals..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{ padding: "10px 16px", borderRadius: "14px" }}
                        className="w-full rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm resize-none"
                      />
                    </div>

                    {/* Message */}
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Tell me briefly about your project goals, timeline, or role details..."
                      aria-label="Project details"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{ padding: "12px 18px", borderRadius: "14px" }}
                      className="w-full rounded-xl bg-white/5 border border-white/10 text-white placeholder-[var(--color-text-dim)] focus:outline-none focus:border-[var(--color-primary-light)] focus:ring-1 focus:ring-[var(--color-primary-light)] transition-all text-sm resize-none"
                    />

                    {/* Error Feedback Message */}
                    {errorMessage && (
                      <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Submit - Unified Button Standards */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-base btn-primary shadow-lg shadow-[var(--color-primary)]/25 w-full disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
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
    </div>
  );
}
