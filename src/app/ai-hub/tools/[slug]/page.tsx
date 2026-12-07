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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        
        {/* Rounded Blue-Grey Tool Header */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-4xl mx-auto">
            <Link href="/ai-hub/tools" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#4C566E] hover:text-[#2B4EFF] dark:text-[#9BA6BE] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to AI Tools
            </Link>
            
            <nav className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#9BA6BE] font-medium mb-8">
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <Link href="/ai-hub" className="hover:text-[#2B4EFF] transition-colors">
                AI Hub
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <Link href="/ai-hub/tools" className="hover:text-[#2B4EFF] transition-colors">
                AI Tools
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <span className="text-[#172033] dark:text-[#F5F6FA] truncate font-semibold">{tool.name}</span>
            </nav>

            {/* Tool Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-white/80 dark:border-[#2E3952] text-[#2B4EFF] dark:text-[#5D7BFF] bg-white/60 dark:bg-[#1D2538]">
                    {tool.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-[#4C566E] dark:text-[#9BA6BE] bg-white/60 dark:bg-[#171F30] border border-white/80 dark:border-[#2E3952] px-3 py-1 rounded-full">
                    <Tag className="w-3 h-3" /> {tool.pricing}
                  </span>
                </div>
                
                <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-4">
                  {tool.name}
                </h1>
                <p className="text-lg sm:text-xl text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.68] max-w-2xl">
                  {tool.description}
                </p>
              </div>
              
              <a 
                href={tool.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#2B4EFF] text-[#172033] dark:text-white font-heading text-sm font-semibold hover:bg-[#172033] hover:text-white dark:hover:bg-[#5D7BFF] transition-colors shadow-xs"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Tool Content Details */}
        <article className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto space-y-8">
              
              <section>
                <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" />
                  Why it is useful
                </h2>
                <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] text-base sm:text-lg text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7]">
                  {tool.whyUseful}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-4">
                  Best for
                </h2>
                <div className="p-6 rounded-2xl bg-[#ECEFF5]/70 dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] text-base sm:text-lg text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7]">
                  {tool.bestFor}
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-4">
                  Getting started
                </h2>
                <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] text-base sm:text-lg text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7]">
                  {tool.gettingStarted}
                </div>
              </section>

            </div>
        </article>

        {/* CTA */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] py-12 px-6 text-center shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-2">
              Workflow Mastery
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172033] dark:text-[#F5F6FA] mb-6">
              Want to Master AI Prompting?
            </h2>
            <Link
              href="/ai-hub/guides/prompt-engineering"
              className="inline-flex px-6 py-3 rounded-full bg-[#172033] dark:bg-[#F5F6FA] text-white dark:text-[#172033] font-heading text-sm font-semibold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors"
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
