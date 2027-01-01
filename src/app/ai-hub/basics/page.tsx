import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import AIBasicCard from "@/components/ai-hub/AIBasicCard";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiBasics } from "@/data/aiBasics";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Explained — Core Artificial Intelligence Basics",
  description:
    "Clear, practical explanations of Artificial Intelligence, Generative AI, LLMs, Prompt Engineering, RAG, and Computer Vision.",
  path: "/ai-hub/basics",
});

export default function AIBasicsPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "AI Explained", url: "/ai-hub/basics" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "AI Hub", href: "/ai-hub" },
            { label: "AI Explained" },
          ]}
          badge="Foundations &amp; Core Concepts"
          title="Understand AI"
          titleAccent="without the jargon."
          subtitle="Clear explanations of how AI models learn, generate text and images, retrieve documents (RAG), and power intelligent tools."
        />

        <section className="w-full bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
            <h2 className="sr-only">Core Artificial Intelligence Concepts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiBasics.map((topic) => (
                <AIBasicCard key={topic.slug} {...topic} />
              ))}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Suggested Reading Path for New Learners
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-[1.7] max-w-3xl mb-4">
                If technical AI jargon feels overwhelming, read these primers in order: start with
                fundamental pattern learning in Artificial Intelligence and Generative AI, learn how
                text prediction and context windows work inside Large Language Models, move into
                Prompt Engineering, and finish with Retrieval-Augmented Generation (RAG) and AI Agents
                to see how real software grounds answers in live documents.
              </p>
              <Link
                href="/ai-hub/guides"
                className="inline-flex text-xs font-heading font-semibold text-[#2563EB] dark:text-blue-400 hover:underline"
              >
                Next: Apply Concepts in Practical AI Guides &rarr;
              </Link>
            </div>

            <div className="text-center">
              <Link
                href="/ai-hub"
                className="inline-flex px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-heading font-semibold text-slate-900 dark:text-white hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
              >
                &larr; Back to AI Hub
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
