import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import AIToolGrid from "@/components/ai-hub/AIToolGrid";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Tools Directory — Curated Tools, Reviews & Use Cases",
  description:
    "Honest assessments, feature breakdowns, pricing tiers, and workflows for modern AI tools.",
  path: "/ai-hub/tools",
});

export default function AIToolsPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "AI Tools", url: "/ai-hub/tools" },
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
            { label: "AI Tools" },
          ]}
          badge="AI Tool Directory & Reviews"
          title="AI tools worth"
          titleAccent="understanding."
          subtitle="Honest editorial reviews, practical strengths, limitations, and pricing tiers across writing, coding, research, and design tools."
        />

        <section className="w-full bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
            <h2 className="sr-only">Browse Reviewed AI Tools Directory</h2>
            <AIToolGrid />

            {/* Editorial Selection Framework */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800">
              <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-3">
                  Choosing the Right Tool by Workflow
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>Long-document writing &amp; nuance:</strong> Start with{" "}
                    <Link href="/ai-hub/tools/claude" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Claude
                    </Link>{" "}
                    or{" "}
                    <Link href="/ai-hub/tools/chatgpt" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      ChatGPT
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Cited live web lookups:</strong> Check sources with{" "}
                    <Link href="/ai-hub/tools/perplexity" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Perplexity
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Software engineering inside repositories:</strong> Compare{" "}
                    <Link href="/ai-hub/tools/cursor" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Cursor
                    </Link>{" "}
                    workflows.
                  </li>
                  <li>
                    <strong>Slides, marketing visuals &amp; image generation:</strong> Compare{" "}
                    <Link href="/ai-hub/tools/canva" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Canva
                    </Link>
                    ,{" "}
                    <Link href="/ai-hub/tools/gamma" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Gamma
                    </Link>
                    , and{" "}
                    <Link href="/ai-hub/tools/leonardo-ai" className="text-[#2563EB] dark:text-blue-400 font-medium underline underline-offset-2">
                      Leonardo AI
                    </Link>
                    .
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25">
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-3">
                  Documentation &amp; Pricing Transparency
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.7] mb-3">
                  Every overview in this directory summarizes core features, practical trade-offs,
                  privacy settings, and beginner getting-started steps based on documented
                  capabilities rather than sponsored rankings.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.7]">
                  Because subscription limits, free credits, and model versions update regularly,
                  always confirm current pricing directly on each vendor&apos;s official billing page.
                </p>
              </div>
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
