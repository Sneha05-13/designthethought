import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LearnCategoryCard from "@/components/learn/LearnCategoryCard";
import LearnGuideCard from "@/components/learn/LearnGuideCard";
import LearnPathCard from "@/components/learn/LearnPathCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  learnCategories,
  beginnerLearningPaths,
  getFeaturedGuides,
  learnGuides
} from "@/data/learnData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Learn Library — Practical Web Development, Tech Careers & Digital Skills",
  description: "A disciplined, practical learning library for modern builders: master web development, navigate technical engineering careers, build real software projects, and launch online businesses.",
  alternates: {
    canonical: `${siteConfig.url}/learn`,
  },
  openGraph: {
    title: `Learn Library | ${siteConfig.name}`,
    description: "A disciplined, practical learning library for modern builders: master web development, navigate technical engineering careers, build real software projects, and launch online businesses.",
    url: `${siteConfig.url}/learn`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Design The Thought Learn Library",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Learn Library | ${siteConfig.name}`,
    description: "A disciplined, practical learning library for modern builders: master web development, navigate technical engineering careers, build real software projects, and launch online businesses.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function LearnPage() {
  const featuredGuides = getFeaturedGuides();

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Learn", url: "/learn" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Section 1: Editorial Hero Section */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400">
                    Practical Learning Library • Knowledge Base
                  </span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
                  Learn to Build Things Online
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  Step-by-step engineering tutorials, career roadmaps, portfolio project blueprints, and monetization frameworks. Zero bloated fluff, fake certifications, or subscription gates.
                </p>
              </div>

              {/* Category Quick Jump Pills */}
              <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                {learnCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-800 dark:text-neutral-200 transition-colors"
                  >
                    {cat.shortTitle} &darr;
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Summary Highlights Strip */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Philosophy</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Learn by Building Real Software</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Core Curriculum</span>
                <span className="font-semibold text-neutral-900 dark:text-white">5 Structured Categories</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Pace</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Self-Paced • Free Open Access</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">AI Integration</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Modern LLM-Assisted Workflows</span>
              </div>
            </div>

          </div>
        </section>

        {/* Section 2: Five Core Categories Grid */}
        <section id="categories" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                Five Curated Learning Tracks
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Explore the Learning Library
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              Select a category to view full syllabus
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {learnCategories.map((category, index) => (
              <LearnCategoryCard key={category.slug} category={category} index={index} />
            ))}
          </div>
        </section>

        {/* Section 3: Beginner-Friendly Learning Paths */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                End-to-End Milestones
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Structured Learning Roadmaps
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                Don&apos;t know what to study next? Follow our tested, sequential roadmaps designed to take you from foundational basics to independent production.
              </p>
            </div>

            <div className="space-y-8">
              {beginnerLearningPaths.map((path) => (
                <LearnPathCard key={path.slug} path={path} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Featured Tutorials & Deep Dives */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                Curated Reading
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Featured Guides &amp; Tutorials
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {learnGuides.length} In-Depth Guides Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredGuides.map((guide) => (
              <LearnGuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>

        {/* Section 5: Where to Start as a Complete Beginner */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Beginner Orientation
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Where Should You Start?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 block mb-2">
                  STAGE 01
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Pick One Track
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Avoid shiny object syndrome. Decide whether your immediate goal is engineering software (Web Dev) or packaging digital services (Digital Skills &amp; Earning).
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 block mb-2">
                  STAGE 02
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Code Every Day
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Spend at least 45 minutes daily typing out code by hand. Solving syntax bugs and reading error traces is the only real path to muscle memory.
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 block mb-2">
                  STAGE 03
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Ship to GitHub
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Never leave projects idle on localhost. Push your commits to GitHub and deploy live preview links via Vercel or Netlify.
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 block mb-2">
                  STAGE 04
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Leverage AI Tools
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Use tools like Cursor, Claude, and Gemini as personalized technical tutors. Ask them to explain complex concepts and critique your architecture.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Cross-Connections to AI Hub & Store */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* AI Hub Card */}
            <div className="p-8 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#11141E] flex flex-col justify-between">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-2">
                  Connected Discovery
                </span>
                <h3 className="font-serif text-2xl font-bold text-neutral-950 dark:text-white mb-3">
                  AI Hub Tool Directory
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 font-normal">
                  Explore structured evaluations of Cursor, Claude, ChatGPT, and Gemini. Learn how modern engineers use frontier AI to accelerate development cycles.
                </p>
              </div>
              <Link
                href="/ai-hub"
                className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1.5 transition-colors"
              >
                <span>Browse AI Directory</span>
                <span>&rarr;</span>
              </Link>
            </div>

            {/* Digital Store Card */}
            <div className="p-8 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#11141E] flex flex-col justify-between">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-2">
                  Production Assets
                </span>
                <h3 className="font-serif text-2xl font-bold text-neutral-950 dark:text-white mb-3">
                  Digital Products Store
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 font-normal">
                  Download production-tested Notion founder workspaces, pitch decks, vertical Pinterest kits, and LLM prompt architectures to accelerate your workflow.
                </p>
              </div>
              <Link
                href="/store"
                className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 flex items-center gap-1.5 transition-colors"
              >
                <span>Visit Digital Store</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 7: Newsletter Section */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
