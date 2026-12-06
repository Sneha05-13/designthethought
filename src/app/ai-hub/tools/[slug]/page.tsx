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

  const articleSchema = buildArticleSchema({
    title: override ? override.title : `${tool.name} Review & Guide`,
    description: override ? override.description : tool.description,
    url: canonicalUrl,
    publishedAt: "2026-10-01",
    authorName: siteConfig.name,
    category: tool.category,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  });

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

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1">
        
        {/* Navigation & Breadcrumb */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <Link href="/ai-hub/tools" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#5E5B54] hover:text-[#C87550] dark:text-[#B5B1A8] transition-colors mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to AI Tools
          </Link>
          
          <nav className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#5E5B54] dark:text-[#B5B1A8] font-medium mb-8">
            <Link href="/" className="hover:text-[#C87550] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <Link href="/ai-hub" className="hover:text-[#C87550] transition-colors">
              AI Hub
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <Link href="/ai-hub/tools" className="hover:text-[#C87550] transition-colors">
              AI Tools
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <span className="text-[#252522] dark:text-[#F2EFE9] truncate font-semibold">{tool.name}</span>
          </nav>

          {/* Tool Header */}
          <div className="mb-12 border-b border-[#E7E3DB] dark:border-[#2B2924] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-[#E7E3DB] dark:border-[#2B2924] text-[#C87550] bg-[#EEEAE2] dark:bg-[#24221E]">
                  {tool.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] px-3 py-1 rounded-[3px]">
                  <Tag className="w-3 h-3" /> {tool.pricing}
                </span>
              </div>
              
              <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] mb-4">
                {tool.name}
              </h1>
              <p className="text-lg sm:text-xl text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68] max-w-2xl">
                {tool.description}
              </p>
            </div>
            
            <a 
              href={tool.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
            >
              Visit Website <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Tool Content Details */}
          <article className="pb-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-3 space-y-8">
              
              <section>
                <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C87550]" />
                  Why it is useful
                </h2>
                <div className="p-6 rounded-[4px] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-base sm:text-lg text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-[1.7]">
                  {tool.whyUseful}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-4">
                  Best for
                </h2>
                <div className="p-6 rounded-[4px] bg-[#EEEAE2]/70 dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-base sm:text-lg text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-[1.7]">
                  {tool.bestFor}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-4">
                  Getting started
                </h2>
                <div className="p-6 rounded-[4px] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7]">
                  {tool.gettingStarted}
                </div>
              </section>

            </div>
          </article>
        </div>

        {/* CTA */}
        <section className="py-16 bg-[#EEEAE2]/65 dark:bg-[#1B1A17] border-y border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
              Workflow Mastery
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-6">
              Want to Master AI Prompting?
            </h2>
            <Link
              href="/ai-hub/guides/prompt-engineering"
              className="inline-flex px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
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
