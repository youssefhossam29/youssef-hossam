"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  experienceData,
  educationData,
} from "@/data/about";
import TechMarquee from "@/components/common/TechMarquee";
import {
  Download,
  GraduationCap,
  Calendar,
  ArrowRight,
  ExternalLink,
  Server,
  Layout,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative">

      {/* ================= 1. BIO & INTRODUCTION ================= */}
      <section className="page-section">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-8">

            {/* Portrait Column */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6">
              <div className="relative w-[280px] sm:w-[320px] aspect-square rounded-3xl overflow-hidden glass-card p-4 shadow-2xl">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#0A0E17]">
                  <Image
                    src={siteConfig.logos.badgePrimary}
                    alt={siteConfig.brand.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 280px, 320px"
                    className="object-contain p-2 hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <span
                  style={{ padding: "8px 20px" }}
                  className="rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/25 hover:border-emerald-500/50 hover:shadow-[0_0_24px_rgba(16,185,129,0.35),inset_0_0_12px_rgba(16,185,129,0.2)]"
                >
                  Available for Opportunities
                </span>
                <span
                  style={{ padding: "8px 20px" }}
                  className="rounded-xl text-xs font-semibold bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] border border-[var(--color-border)] cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-surface-subtle-hover)] hover:border-[var(--color-border-hover)]"
                >
                  Alexandria, Egypt
                </span>
              </div>
            </div>

            {/* Bio Column */}
            <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left gap-6">
              <div
                style={{ padding: "8px 20px" }}
                className="self-center lg:self-start w-fit inline-flex items-center gap-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-primary)]/25 hover:border-white/50 hover:shadow-[0_0_24px_rgba(59,130,246,0.5),inset_0_0_12px_rgba(59,130,246,0.3)]"
              >
                <span>About Me</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--color-text)] tracking-tight leading-tight">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-accent)]">
                  Youssef Hossam
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
                I am a Software Engineer based in Alexandria, Egypt. I graduated from the Faculty of Science, Alexandria University with a degree in Computer Science and Statistics, achieving a GPA of <strong className="text-[var(--color-text)]">3.6 / 4.0 (Excellent with Honors)</strong>.
              </p>

              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                I specialize in delivering end-to-end digital solutions—ranging from scalable Laravel backend applications to high-converting WordPress platforms, including custom E-Commerce stores, interactive LMS portals, and multilingual corporate websites engineered to help businesses scale with confidence.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-2">
                <a
                  href={siteConfig.brand.cvPath}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-primary shadow-lg shadow-[var(--color-primary)]/25"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>

                <Link
                  href="/contact"
                  className="btn-base btn-outline"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="w-4 h-4 text-[var(--color-primary-light)]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. SKILLS ================= */}
      <section className="page-section">
        <div className="page-container">
          <div className="section-header">
            <span
              style={{ padding: "8px 20px" }}
              className="inline-block self-center rounded-xl text-xs font-bold uppercase tracking-wider bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent)]/25 hover:border-white/50 hover:shadow-[0_0_24px_rgba(245,158,11,0.5),inset_0_0_12px_rgba(245,158,11,0.3)]"
            >
              Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
              Technical & Professional Skillset
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              A comprehensive matrix of tools, architectural standards, and operational competencies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsData.map((category) => (
              <div
                key={category.title}
                style={{ padding: "20px" }}
                className="glass-card flex flex-col justify-start group hover:border-[var(--color-accent)] transition-all gap-5"
              >
                <div className="flex flex-col gap-3 min-h-[145px] sm:min-h-[155px]">
                  <span
                    style={{ padding: "8px" }}
                    className="self-start w-fit inline-block rounded-md text-[11px] font-bold uppercase tracking-wider bg-[var(--color-primary)]/12 dark:bg-[var(--color-primary)]/20 text-[var(--color-primary-light)]"
                  >
                    {category.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--color-text)]">{category.title}</h3>
                  <p className="text-xs text-[var(--color-text-dim)] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div style={{ padding: "10px 0" }} className="flex flex-col gap-3.5 border-t border-[var(--color-border)]">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2.5 text-xs text-[var(--color-text)]">
                      <span className="p-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. EXPERIENCE TIMELINE ================= */}
      <section className="page-section">
        <div className="page-container">
          <div className="section-header">
            <span
              style={{ padding: "8px 20px" }}
              className="inline-block self-center rounded-xl text-xs font-bold uppercase tracking-wider bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-primary)]/25 hover:border-white/50 hover:shadow-[0_0_24px_rgba(59,130,246,0.5),inset_0_0_12px_rgba(59,130,246,0.3)]"
            >
              Work Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
              Professional Engineering Timeline
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              Proven track record of delivering scalable Laravel backend architectures, RESTful APIs, and custom WordPress platforms in production environments.
            </p>
          </div>

          <div className="relative w-full mx-auto">
            {/* Timeline Line */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-accent)] to-transparent hidden sm:block" />

            <div className="space-y-12">
              {experienceData.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={item.id}
                    className={`relative flex flex-col sm:flex-row items-center ${isEven ? "sm:flex-row-reverse" : ""} w-full`}
                  >
                    {/* Node dot */}
                    <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[var(--color-primary)] border-4 border-[var(--color-bg)] shadow-lg shadow-[var(--color-primary)]/50 z-10" />

                    <div
                      style={{ padding: "0 20px" }}
                      className="w-full sm:w-1/2 sm:px-8 mx-auto"
                    >
                      <div
                        style={{ padding: "20px" }}
                        className="glass-card relative group hover:border-[var(--color-primary-light)] transition-all flex flex-col gap-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            style={{ padding: "8px" }}
                            className="rounded text-xs font-semibold bg-[var(--color-accent)]/15 dark:bg-[var(--color-accent)]/20 text-[var(--color-accent)]"
                          >
                            {item.type}
                          </span>
                          <span
                            style={{ padding: "8px" }}
                            className="text-xs text-[var(--color-text-dim)] flex items-center gap-1.5 rounded-lg bg-[var(--color-surface-subtle)] border border-[var(--color-border)]"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{item.period}</span>
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-[var(--color-text)]">{item.role}</h3>
                          <h4 className="text-sm font-semibold text-[var(--color-primary-light)]">
                            {item.company}
                          </h4>
                        </div>

                        <ul
                          style={{ paddingTop: "10px" }}
                          className="space-y-4 text-xs text-[var(--color-text-muted)] leading-relaxed border-t border-white/5"
                        >
                          {item.description.map((bullet, i) => (
                            <li key={i} style={{ paddingTop: "10px" }} className="flex items-start gap-2.5">
                              <span
                                style={{ marginTop: "7px" }}
                                className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-light)] shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div style={{ padding: "10px 0" }} className="flex flex-wrap gap-2.5 border-t border-[var(--color-border)]">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              style={{ padding: "8px" }}
                              className="rounded-md text-[10px] font-mono bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. EDUCATION ================= */}
      <section className="page-section">
        <div className="page-container">
          <div className="section-header">
            <span
              style={{ padding: "8px 20px" }}
              className="inline-block self-center rounded-xl text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/25 hover:border-emerald-500/50 hover:shadow-[0_0_24px_rgba(16,185,129,0.35),inset_0_0_12px_rgba(16,185,129,0.2)]"
            >
              Academic Background
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text)]">
              Education & Certifications
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-muted)]">
              Combining a strong academic foundation in Computer Science and Statistics with intensive hands-on software engineering training at ITI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full">
            {educationData.map((edu) => (
              <div
                key={edu.id}
                style={{ padding: "20px" }}
                className="glass-card relative group hover:border-[var(--color-primary-light)] transition-all flex flex-col gap-5 h-full"
              >
                <div className="flex flex-col gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30 p-3">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <span
                      style={{ padding: "8px" }}
                      className="self-start w-fit rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                    >
                      {edu.grade}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--color-text)]">{edu.degree}</h3>
                    <h4 className="text-sm font-semibold text-[var(--color-primary-light)]">
                      {edu.institution} • {edu.period}
                    </h4>
                  </div>
                </div>

                <ul style={{ padding: "10px 0" }} className="flex flex-col gap-4 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="p-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Marquee: Core Technologies & Development Tools */}
      <TechMarquee />

      {/* ================= 5. DUAL-STACK EXPERTISE TRACKS ================= */}
      <section className="page-section">
        <div className="page-container">
          <div className="section-header !mb-12">
            <span
              style={{ padding: "8px 20px" }}
              className="inline-block self-center rounded-xl text-xs font-bold uppercase tracking-wider bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/25 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent)]/25 hover:border-white/50 hover:shadow-[0_0_24px_rgba(245,158,11,0.5),inset_0_0_12px_rgba(245,158,11,0.3)]"
            >
              Core Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Dual-Stack Expertise for Modern Digital Products
            </h2>
            <p className="text-slate-300 text-base max-w-2xl mx-auto">
              Delivering scalable backend web applications alongside high-converting commercial platforms built to drive business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_1fr] gap-8 lg:gap-10">
            {/* Pillar 1: Backend Architecture (padding: 20px, reduced inner gap, ul padding: 20px) */}
            <div
              style={{ padding: "20px" }}
              className="glass-card relative overflow-hidden group md:row-span-2 md:grid md:grid-rows-subgrid flex flex-col justify-start gap-6 h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/20 text-[var(--color-primary-light)] flex items-center justify-center border border-[var(--color-primary)]/30 group-hover:scale-105 transition-transform p-3.5">
                  <Server className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Backend Development
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  Building scalable web applications and RESTful APIs using PHP &amp; Laravel. Focused on clean architectures and secure third-party integrations.
                </p>
              </div>
              <ul
                style={{ padding: "20px 0" }}
                className="flex flex-col gap-3.5 border-t border-white/8 text-sm text-slate-200"
              >
                {[
                  "Designing scalable, well-structured APIs documented via Swagger/OpenAPI.",
                  "Securing REST endpoints with token authentication and API rate limiting.",
                  "Implementing secure OAuth social login (Google, Microsoft, GitHub, X, Discord).",
                  "Designing relational MySQL schemas with a focus on query optimization.",
                  "Managing asynchronous background jobs, scheduled tasks, and queue workers for high-throughput operations.",
                  "Building real-time chat & notification using Laravel Reverb and WebSockets.",
                  "Integrating secure payment workflows and financial transactions.",
                  "Managing file uploads and cloud storage integrations using MinIO S3 object storage, and Spatie Media Library.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3.5 leading-relaxed">
                    <span className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0 border border-emerald-500/20 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pillar 2: Custom WordPress & WooCommerce (padding: 20px, reduced inner gap, ul padding: 20px 0) */}
            <div
              style={{ padding: "20px" }}
              className="glass-card relative overflow-hidden group md:row-span-2 md:grid md:grid-rows-subgrid flex flex-col justify-start gap-6 h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-accent)]/20 text-[var(--color-accent)] flex items-center justify-center border border-[var(--color-accent)]/30 group-hover:scale-105 transition-transform p-3.5">
                  <Layout className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  WordPress, E-Commerce &amp; LMS Platforms
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  Building responsive, high-performing, and multilingual WordPress solutions, including e-commerce stores, LMS platforms, and corporate websites, alongside custom plugin development.
                </p>
              </div>
              <ul
                style={{ padding: "20px 0" }}
                className="flex flex-col gap-3.5 border-t border-white/8 text-sm text-slate-200"
              >
                {[
                  "Developing custom WordPress plugins to extend core functionality.",
                  "Building E-Commerce stores using WooCommerce and FunnelKit Cart.",
                  "Integrating payment gateways and shipping providers including Stripe, Paymob, and Bosta.",
                  "Architecting interactive LMS and booking platforms using Tutor LMS, Moodle (Edwiser), Amelia, and Daily.co.",
                  "Designing dynamic content structures (Custom Post Types & Loops) powered by ACF and JetEngine.",
                  "Implementing seamless multilingual website architectures and localization using Polylang and Loco Translate.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3.5 leading-relaxed">
                    <span className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0 border border-emerald-500/20 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
