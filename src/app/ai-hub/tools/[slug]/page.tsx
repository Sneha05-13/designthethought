import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { ChevronRight, ChevronLeft, ExternalLink, Tag, CheckCircle2 } from "lucide-react";
import { aiTools } from "@/data/aiTools";
import { Metadata } from "next";
import ChatGPTReviewPage from "@/components/ai-hub/ChatGPTReviewPage";
import ClaudeReviewPage from "@/components/ai-hub/ClaudeReviewPage";
import GeminiReviewPage from "@/components/ai-hub/GeminiReviewPage";
import PerplexityReviewPage from "@/components/ai-hub/PerplexityReviewPage";
import CanvaReviewPage from "@/components/ai-hub/CanvaReviewPage";
import CursorReviewPage from "@/components/ai-hub/CursorReviewPage";
import GammaReviewPage from "@/components/ai-hub/GammaReviewPage";
import LeonardoReviewPage from "@/components/ai-hub/LeonardoReviewPage";

export async function generateStaticParams() {
  return aiTools.map((tool) => ({
    slug: tool.slug,
  }));
}

const TOOL_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  chatgpt: {
    title: "ChatGPT Review & Guide: Features, Uses, Pros & Cons",
    description: "Explore ChatGPT's features, real-world use cases, pros and cons, pricing, Projects, Deep Research, coding, writing, research, and beginner tips.",
  },
  claude: {
    title: "Claude Review & Guide: Features, Uses, Pros & Cons",
    description: "Explore Claude's features, writing, coding, research, document analysis, Projects, Artifacts, pros, cons, pricing and beginner tips.",
  },
  gemini: {
    title: "Gemini Review & Guide: Features, Uses, Pros & Cons",
    description: "Explore Google Gemini's features, multimodal capabilities, research, Google integrations, Canvas, Gems, pros, cons and beginner tips.",
  },
  perplexity: {
    title: "Perplexity Review & Guide: AI Search, Research, Features & Pros",
    description: "Learn how Perplexity works, how its AI search and citations work, Deep Research, Pro Search, file analysis, Projects, pricing, use cases, pros and cons.",
  },
  canva: {
    title: "Canva AI Review & Guide: Features, Magic Studio, Uses & Pros",
    description: "Explore Canva AI, Magic Studio, AI design, image generation, Magic Write, Canva Code, social media workflows, pricing, pros, cons and beginner tips.",
  },
  cursor: {
    title: "Cursor AI Review: Features, Agent Mode, Coding & Beginner Guide",
    description: "Explore Cursor AI, Agent mode, agentic coding, codebase understanding, debugging, Cloud Agents, real use cases, pros, cons and beginner tips.",
  },
  gamma: {
    title: "Gamma AI Review: Presentations, Websites, Documents & Features",
    description: "Explore Gamma AI for presentations, documents, websites, social content and visual storytelling. Learn its features, AI Agent, pricing, use cases, pros, cons and beginner tips.",
  },
  "leonardo-ai": {
    title: "Leonardo AI Review & Guide: Features, Models, Canvas & Pricing",
    description: "Explore Leonardo AI's Phoenix model, Elements style controls, Realtime Canvas, Motion video, API, strengths, limitations, and Free-to-Ultimate pricing tiers.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = aiTools.find(t => t.slug === slug);
  if (!tool) return {};

  const override = TOOL_META_OVERRIDES[slug];
  return buildPageMetadata({
    title: override ? override.title : `${tool.name} Review & Guide`,
    description: override ? override.description : tool.description,
    path: `/ai-hub/tools/${tool.slug}`,
    type: "article",
    publishedTime: "2026-10-01",
    authors: [siteConfig.name],
  });
}

export default async function AIToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = aiTools.find(t => t.slug === slug);
  
  if (!tool) {
    notFound();
  }

  const override = TOOL_META_OVERRIDES[slug];
  const canonicalUrl = `${siteConfig.url}/ai-hub/tools/${tool.slug}`;

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "AI Tools", url: "/ai-hub/tools" },
      { name: tool.name, url: `/ai-hub/tools/${tool.slug}` },
    ],
    siteConfig.url
  );

  const articleSchema = {
    ...buildArticleSchema({
      title: override ? override.title : `${tool.name} Review & Guide`,
      description: override ? override.description : tool.description,
      url: canonicalUrl,
      publishedAt: "2026-10-01",
      authorName: siteConfig.name,
      category: tool.category,
      siteName: siteConfig.name,
      siteUrl: siteConfig.url,
    }),
    about: {
      "@type": "SoftwareApplication",
      name: tool.name,
      applicationCategory: tool.category,
      operatingSystem: "Web",
      url: tool.website,
    },
  };

  if (slug === 'chatgpt') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <ChatGPTReviewPage />
      </>
    );
  }

  if (slug === 'claude') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <ClaudeReviewPage />
      </>
    );
  }

  if (slug === 'gemini') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <GeminiReviewPage />
      </>
    );
  }

  if (slug === 'perplexity') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <PerplexityReviewPage />
      </>
    );
  }

  if (slug === 'canva') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <CanvaReviewPage />
      </>
    );
  }

  if (slug === 'cursor') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <CursorReviewPage />
      </>
    );
  }

  if (slug === 'gamma') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <GammaReviewPage />
      </>
    );
  }

  if (slug === 'leonardo-ai') {
    return (
      <>
        <JsonLd data={[breadcrumbsSchema, articleSchema]} />
        <LeonardoReviewPage />
      </>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1 w-full">
        
        {/* Tool Header Band */}
        <section className="w-full dtt-hero-glow border-b border-slate-200/80 dark:border-slate-800 py-12 sm:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/ai-hub/tools" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-slate-500 hover:text-[#2563EB] dark:text-slate-400 transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to AI Tools
            </Link>
            
            <nav className="flex flex-wrap items-center text-xs text-slate-500 dark:text-slate-400 font-medium mb-8">
              <Link href="/" className="hover:text-[#2563EB] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-slate-300 dark:text-slate-600" />
              <Link href="/ai-hub" className="hover:text-[#2563EB] transition-colors">
                AI Hub
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-slate-300 dark:text-slate-600" />
              <Link href="/ai-hub/tools" className="hover:text-[#2563EB] transition-colors">
                AI Tools
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-slate-300 dark:text-slate-600" />
              <span className="text-slate-900 dark:text-white truncate font-semibold">{tool.name}</span>
            </nav>

            {/* Tool Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-heading text-xs font-semibold border border-blue-200/80 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60">
                    {tool.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-full">
                    <Tag className="w-3 h-3 text-[#2563EB]" /> {tool.pricing}
                  </span>
                </div>
                
                <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
                  {tool.name}
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-[1.68] max-w-2xl">
                  {tool.description}
                </p>
              </div>
              
              <a 
                href={tool.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Tool Content Details */}
        <article className="w-full bg-white dark:bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
              
              <section>
                <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                  Why it is useful
                </h2>
                <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-[1.7]">
                  {tool.whyUseful}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Best for
                </h2>
                <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-950/25 border border-blue-200/80 dark:border-blue-900/60 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-[1.7]">
                  {tool.bestFor}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Getting started
                </h2>
                <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-[1.7]">
                  {tool.gettingStarted}
                </div>
              </section>

            </div>
        </article>

        {/* CTA */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 py-14 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-xs font-semibold text-[#2563EB] dark:text-blue-300 mb-3">
              Workflow Mastery
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Want to Master AI Prompting?
            </h2>
            <Link
              href="/articles/how-to-write-better-ai-prompts"
              className="inline-flex px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all"
            >
              Read Prompting Guide &rarr;
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
