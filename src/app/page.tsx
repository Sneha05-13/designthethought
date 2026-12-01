import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/store/ProductCard";
import SubjectCard from "@/components/learn/SubjectCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import { siteConfig } from "@/lib/siteConfig";
import { getPrimarySubjects, allSubjects } from "@/data/learn";
import { getFeaturedProducts } from "@/data/products";
import { aiTools } from "@/data/aiTools";

export const metadata: Metadata = {
  title: "Design The Thought — AI Discovery, Practical Learning & Digital Products",
  description: "A modern digital platform for exploring frontier artificial intelligence, mastering web development and digital skills, and purchasing publication-grade digital toolkits.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Design The Thought — AI Discovery, Practical Learning & Digital Products",
    description: "A modern digital platform for exploring frontier artificial intelligence, mastering web development and digital skills, and purchasing publication-grade digital toolkits.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Design The Thought — AI Discovery, Practical Learning & Digital Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design The Thought — AI Discovery, Practical Learning & Digital Products",
    description: "A modern digital platform for exploring frontier artificial intelligence, mastering web development and digital skills, and purchasing publication-grade digital toolkits.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function Home() {
  const primarySubjects = getPrimarySubjects();
  const featuredProducts = getFeaturedProducts().slice(0, 3);
  const topAiTools = aiTools.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <Navbar />

      <main className="flex-1">

        {/* Section 1: Editorial Platform Masthead Hero */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 block mb-3">
                  Platform Vol. 2026 • AI Discovery • Learning Library • Digital Products
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
                  Discover AI. Master Modern Skills. Build Digital Independence.
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  A curated knowledge platform exploring frontier artificial intelligence, practical learning tracks for builders and engineers, and publication-grade digital products for founders.
                </p>
              </div>

              {/* Three Pillar Jump Access Pills */}
              <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                <Link
                  href="/ai-hub"
                  className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-800 dark:text-neutral-200 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
                  <span>AI Hub &rarr;</span>
                </Link>
                <Link
                  href="/learn"
                  className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-800 dark:text-neutral-200 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>Learn &rarr;</span>
                </Link>
                <Link
                  href="/store"
                  className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-xs font-mono uppercase tracking-wider font-semibold text-white dark:text-neutral-950 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 dark:bg-amber-600" />
                  <span>Store &rarr;</span>
                </Link>
              </div>
            </div>

            {/* Section 2: Three Core Pillars Spread */}
            <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

              {/* Pillar 1: AI Hub */}
              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6 sm:p-7 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                <div>
                  <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold mb-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-purple-600 dark:bg-purple-400" />
                      Pillar 01 • AI Hub
                    </span>
                    <span className="font-mono text-neutral-400">Discovery</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 dark:text-white mb-3">
                    Discover AI &amp; Emerging Tech
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-5">
                    Structured reviews of Claude, ChatGPT, Cursor, and Gemini. Educational explainers covering LLMs, neural networks, and real engineering workflows.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  <Link
                    href="/ai-hub"
                    className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Browse AI Directory</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Pillar 2: Learn */}
              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6 sm:p-7 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                <div>
                  <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
                      Pillar 02 • Learn Library
                    </span>
                    <span className="font-mono text-neutral-400">Practical Skills</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 dark:text-white mb-3">
                    Build Practical Skills
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-5">
                    5 structured learning tracks: Web Development, Tech Careers, Build Projects, Digital Skills, and Online Earning. Self-paced and beginner-friendly.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  <Link
                    href="/learn"
                    className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Explore Learning Tracks</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Pillar 3: Digital Store */}
              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6 sm:p-7 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                <div>
                  <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold mb-3">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                      Pillar 03 • Digital Store
                    </span>
                    <span className="font-mono text-neutral-400">Toolkits</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 dark:text-white mb-3">
                    Curated Digital Products
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-5">
                    Notion founder operating systems, publication-grade creator media kits, Pinterest growth kits, and frontier LLM prompt architecture packs.
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  <Link
                    href="/store"
                    className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Shop Digital Toolkits</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Learn Library Feature Desk */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                Technical Knowledge Library • 18 Subjects
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Computer Science, AI &amp; Web Systems
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                Multi-chapter technical curricula covering Cloud Architecture, Machine Learning, Web Development, and Systems Engineering.
              </p>
            </div>
            <Link
              href="/learn"
              className="mt-4 sm:mt-0 text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
            >
              <span>Explore All {allSubjects.length} Subjects</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {primarySubjects.map((subject) => (
              <SubjectCard key={subject.slug} subject={subject} featured={true} />
            ))}
          </div>

          {/* Quick Domain Jump Links */}
          <div className="mt-12 pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <Link
              href="/learn#cs-systems"
              className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 hover:border-neutral-400 transition-colors"
            >
              <span className="text-blue-600 dark:text-blue-400 font-bold block mb-0.5">TRACK 01</span>
              <span className="font-semibold text-neutral-900 dark:text-white">CS &amp; Systems &rarr;</span>
            </Link>
            <Link
              href="/learn#ai-data"
              className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 hover:border-neutral-400 transition-colors"
            >
              <span className="text-purple-600 dark:text-purple-400 font-bold block mb-0.5">TRACK 02</span>
              <span className="font-semibold text-neutral-900 dark:text-white">AI &amp; Data &rarr;</span>
            </Link>
            <Link
              href="/learn#software-dev"
              className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 hover:border-neutral-400 transition-colors"
            >
              <span className="text-emerald-600 dark:text-emerald-400 font-bold block mb-0.5">TRACK 03</span>
              <span className="font-semibold text-neutral-900 dark:text-white">Web &amp; Software &rarr;</span>
            </Link>
            <Link
              href="/learn#applied-careers"
              className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 hover:border-neutral-400 transition-colors"
            >
              <span className="text-amber-600 dark:text-amber-400 font-bold block mb-0.5">TRACK 04</span>
              <span className="font-semibold text-neutral-900 dark:text-white">Careers &amp; Projects &rarr;</span>
            </Link>
          </div>
        </section>

        {/* Section 4: AI Hub Feature Desk */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-1">
                  AI Discovery &amp; Evaluations
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Frontier AI Tools &amp; Educational Hub
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                  Independent reviews of Claude, ChatGPT, Cursor, and Gemini, plus structured educational guides to generative AI.
                </p>
              </div>
              <Link
                href="/ai-hub"
                className="mt-4 sm:mt-0 text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-1.5"
              >
                <span>Open AI Hub Directory</span>
                <span>&rarr;</span>
              </Link>
            </div>

            {/* AI Tools Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topAiTools.map((tool) => (
                <article
                  key={tool.slug}
                  className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6 flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                      <span className="text-purple-600 dark:text-purple-400 font-bold">{tool.category}</span>
                      <span>Review</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-neutral-950 dark:text-white mb-2">
                      <Link href={`/ai-hub/tools/${tool.slug}`}>
                        {tool.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-4 line-clamp-2">
                      {tool.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-neutral-400">
                      {tool.pricing}
                    </span>
                    <Link
                      href={`/ai-hub/tools/${tool.slug}`}
                      className="text-2xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    >
                      Review &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* AI Hub Fast Nav Strip */}
            <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <Link
                href="/ai-hub/basics"
                className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/20 hover:border-neutral-400 transition-colors"
              >
                <span className="text-purple-600 dark:text-purple-400 font-bold block mb-1">01 / BASICS</span>
                <span className="font-semibold text-neutral-900 dark:text-white block">What Is Artificial Intelligence?</span>
                <span className="text-neutral-500 text-[11px]">Foundational principles &amp; neural networks &rarr;</span>
              </Link>
              <Link
                href="/ai-hub/guides"
                className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/20 hover:border-neutral-400 transition-colors"
              >
                <span className="text-purple-600 dark:text-purple-400 font-bold block mb-1">02 / PROMPTING</span>
                <span className="font-semibold text-neutral-900 dark:text-white block">Prompt Engineering Playbook</span>
                <span className="text-neutral-500 text-[11px]">Few-shot architectures &amp; reasoning chains &rarr;</span>
              </Link>
              <Link
                href="/ai-hub/experiences"
                className="p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black/20 hover:border-neutral-400 transition-colors"
              >
                <span className="text-purple-600 dark:text-purple-400 font-bold block mb-1">03 / EXPERIMENTS</span>
                <span className="font-semibold text-neutral-900 dark:text-white block">Real AI Workflows</span>
                <span className="text-neutral-500 text-[11px]">Firsthand building logs and lessons &rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 5: Digital Store Feature Desk */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Digital Products Store
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Curated Systems for Founders &amp; Creators
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                Production-grade Notion workspaces, sponsorship pitch decks, visual pin templates, and LLM prompt packs.
              </p>
            </div>
            <Link
              href="/store"
              className="mt-4 sm:mt-0 text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              <span>View All Products</span>
              <span>&rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} variant="standard" />
            ))}
          </div>
        </section>

        {/* Section 6: Editorial Platform Standards */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 block mb-1">
                The Design The Thought Standard
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Platform Principles
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white block mb-2">
                  01 / PRACTITIONER-LED
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Tested in Production
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  Every guide, prompt, and system is derived from firsthand engineering, startup roadmaps, and creative operations.
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white block mb-2">
                  02 / OPEN KNOWLEDGE
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Free Learning Library
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  All learning roadmaps, web dev tutorials, and career guides are accessible to anyone without subscription walls.
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white block mb-2">
                  03 / ZERO SUBSCRIPTIONS
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  One-Time Ownership
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  Digital store toolkits are one-time purchases with lifetime minor revisions and complete commercial rights.
                </p>
              </div>

              <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6">
                <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white block mb-2">
                  04 / MINIMAL &amp; FAST
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                  Editorial Craft
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  Clean typographic hierarchy, instant page transitions, dark and light mode, and zero bloated advertising scripts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Curated Weekly Dispatch */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0B0D13] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
