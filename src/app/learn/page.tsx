import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SubjectCard from "@/components/learn/SubjectCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  getPrimarySubjects,
  getSubjectsByDomain
} from "@/data/learn";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Learn Library — Computer Science, AI & Web Development Reference",
  description: "A comprehensive educational knowledge library covering Cloud Computing, Machine Learning, Web Development, DBMS, Operating Systems, Computer Networks, and Software Engineering.",
  alternates: {
    canonical: `${siteConfig.url}/learn`,
  },
  openGraph: {
    title: `Learn Library | ${siteConfig.name}`,
    description: "A comprehensive educational knowledge library covering Cloud Computing, Machine Learning, Web Development, DBMS, Operating Systems, Computer Networks, and Software Engineering.",
    url: `${siteConfig.url}/learn`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Design The Thought Educational Knowledge Library",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Learn Library | ${siteConfig.name}`,
    description: "A comprehensive educational knowledge library covering Cloud Computing, Machine Learning, Web Development, DBMS, Operating Systems, Computer Networks, and Software Engineering.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function LearnPage() {
  const primarySubjects = getPrimarySubjects();
  const csSubjects = getSubjectsByDomain("Computer Science & Systems");
  const aiSubjects = getSubjectsByDomain("Artificial Intelligence & Data");
  const devSubjects = getSubjectsByDomain("Software & Web Development");
  const careerSubjects = getSubjectsByDomain("Applied Engineering & Careers");

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Learn", url: "/learn" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">

        {/* Section 1: Editorial Platform Hero */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-[#2B4EFF]" />
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF]">
                    Open Study Library · Clear &amp; Practical Guides
                  </span>
                </div>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] leading-[1.12] mb-5">
                  Learn Technology Without the Jargon
                </h1>
                <p className="text-base sm:text-lg text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] font-normal max-w-2xl">
                  Step-by-step study guides covering Computer Science, Cloud Computing, Machine Learning, Web Development, and Digital Skills. Written in plain English with everyday examples so beginners and self-learners can follow comfortably.
                </p>
              </div>

              {/* Fast Subject Access Pills */}
              <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                <a
                  href="#primary-guides"
                  className="px-3 py-2 border border-[#DFE3EE] dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono uppercase tracking-wider font-semibold text-[#161822] dark:text-[#F5F6FA] transition-colors"
                >
                  Featured Tracks &darr;
                </a>
                <a
                  href="#cs-systems"
                  className="px-3 py-2 border border-[#DFE3EE] dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono uppercase tracking-wider font-semibold text-[#161822] dark:text-[#F5F6FA] transition-colors"
                >
                  CS &amp; Systems &darr;
                </a>
                <a
                  href="#ai-data"
                  className="px-3 py-2 border border-[#DFE3EE] dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono uppercase tracking-wider font-semibold text-[#161822] dark:text-[#F5F6FA] transition-colors"
                >
                  AI &amp; Data &darr;
                </a>
                <a
                  href="#software-dev"
                  className="px-3 py-2 border border-[#DFE3EE] dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono uppercase tracking-wider font-semibold text-[#161822] dark:text-[#F5F6FA] transition-colors"
                >
                  Web &amp; Software &darr;
                </a>
                <a
                  href="#applied-careers"
                  className="px-3 py-2 border border-[#DFE3EE] dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono uppercase tracking-wider font-semibold text-[#161822] dark:text-[#F5F6FA] transition-colors"
                >
                  Projects &amp; Careers &darr;
                </a>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/50 dark:bg-[#1D2130]/30">
                <span className="text-neutral-400 block mb-0.5">Library Catalog</span>
                <span className="font-semibold text-[#161822] dark:text-white">18 Clear Subjects</span>
              </div>
              <div className="p-3 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/50 dark:bg-[#1D2130]/30">
                <span className="text-neutral-400 block mb-0.5">Writing Style</span>
                <span className="font-semibold text-[#161822] dark:text-white">Plain-English Lessons</span>
              </div>
              <div className="p-3 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/50 dark:bg-[#1D2130]/30">
                <span className="text-neutral-400 block mb-0.5">Code &amp; Exercises</span>
                <span className="font-semibold text-[#161822] dark:text-white">Practice &amp; Diagrams</span>
              </div>
              <div className="p-3 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/50 dark:bg-[#1D2130]/30">
                <span className="text-neutral-400 block mb-0.5">Access</span>
                <span className="font-semibold text-[#161822] dark:text-white">100% Free to Read</span>
              </div>
            </div>

          </div>
        </section>

        {/* Section 2: Premier Flagship Study Guides */}
        <section id="primary-guides" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Featured Flagship Curricula
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                Premier Study Guides
              </h2>
              <p className="text-xs sm:text-sm text-[#7C8191] dark:text-[#9BA1B4] mt-1 max-w-xl font-normal">
                Complete multi-chapter guides built from the ground up with real-world examples, visual diagrams, code samples, and practice exercises.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              3 Primary Guides Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {primarySubjects.map((subject) => (
              <SubjectCard key={subject.slug} subject={subject} featured={true} />
            ))}
          </div>
        </section>

        {/* Section 3: Domain Track 1 - Computer Science & Systems */}
        <section id="cs-systems" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Core Foundations
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                  Computer Science &amp; Systems
                </h2>
                <p className="text-xs sm:text-sm text-[#7C8191] dark:text-[#9BA1B4] mt-1 max-w-xl font-normal">
                  Cloud computing, operating systems kernels, networking protocols, database management, and algorithmic complexity.
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
                {csSubjects.length} Subjects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {csSubjects.map((subject) => (
                <SubjectCard key={subject.slug} subject={subject} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Domain Track 2 - Artificial Intelligence & Data */}
        <section id="ai-data" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-1">
                Intelligent Systems
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                Artificial Intelligence &amp; Data
              </h2>
              <p className="text-xs sm:text-sm text-[#7C8191] dark:text-[#9BA1B4] mt-1 max-w-xl font-normal">
                Machine learning engineering, deep neural networks, transformer foundations, and statistical inference.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {aiSubjects.length} Subjects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiSubjects.map((subject) => (
              <SubjectCard key={subject.slug} subject={subject} />
            ))}
          </div>
        </section>

        {/* Section 5: Domain Track 3 - Software & Web Development */}
        <section id="software-dev" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                  Production Engineering
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                  Software &amp; Web Development
                </h2>
                <p className="text-xs sm:text-sm text-[#7C8191] dark:text-[#9BA1B4] mt-1 max-w-xl font-normal">
                  Full-stack architecture, clean design patterns, language compilation, and browser rendering engines.
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
                {devSubjects.length} Subjects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {devSubjects.map((subject) => (
                <SubjectCard key={subject.slug} subject={subject} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Domain Track 4 - Applied Engineering & Careers */}
        <section id="applied-careers" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Practical Execution
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                Applied Engineering, Projects &amp; Careers
              </h2>
              <p className="text-xs sm:text-sm text-[#7C8191] dark:text-[#9BA1B4] mt-1 max-w-xl font-normal">
                Self-taught developer career roadmaps, portfolio project tutorials, IoT edge systems, and digital leverage.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {careerSubjects.length} Subjects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerSubjects.map((subject) => (
              <SubjectCard key={subject.slug} subject={subject} />
            ))}
          </div>
        </section>

        {/* Section 7: Connected Discovery Cards */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* AI Hub */}
              <div className="p-8 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-[#ECEFF5]/50 dark:bg-[#151822] flex flex-col justify-between">
                <div>
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-2">
                    Frontier Tooling
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#161822] dark:text-white mb-3">
                    AI Hub Directory &amp; Evaluator
                  </h3>
                  <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed font-normal mb-6">
                    Structured reviews and engineering evaluations of Claude, ChatGPT, Cursor, and Gemini. Discover how modern software engineers integrate AI into coding workflows.
                  </p>
                </div>
                <Link
                  href="/ai-hub"
                  className="text-xs font-mono uppercase tracking-wider font-bold text-[#161822] dark:text-white hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore AI Directory</span>
                  <span>&rarr;</span>
                </Link>
              </div>

              {/* My Journey & Tech Articles Cross-Link */}
              <div className="p-8 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] flex flex-col justify-between">
                <div>
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#2B4EFF] block mb-2">
                    Notes &amp; Experiments
                  </span>
                  <h3 className="font-heading text-2xl font-medium text-[#161822] dark:text-[#F5F6FA] mb-3">
                    My Journey &amp; Build Notes
                  </h3>
                  <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed font-normal mb-6">
                    Read authentic developer reflections, AI workflow tests, and real lessons from building this platform in public.
                  </p>
                </div>
                <div className="flex flex-wrap gap-5">
                  <Link
                    href="/my-journey"
                    className="text-xs font-heading font-medium text-[#161822] dark:text-[#F5F6FA] hover:text-[#2B4EFF] flex items-center gap-1.5 transition-colors"
                  >
                    <span>Read My Journey</span>
                    <span>&rarr;</span>
                  </Link>
                  <Link
                    href="/tech-articles"
                    className="text-xs font-heading font-medium text-[#5E6270] hover:text-[#2B4EFF] flex items-center gap-1.5 transition-colors"
                  >
                    <span>Browse Tech Articles</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 8: Newsletter Section */}
        <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
}
