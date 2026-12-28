import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import AIToolGrid from "@/components/ai-hub/AIToolGrid";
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full">
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-3xl">
              <nav
                className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-5"
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-[#527D9D] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/ai-hub" className="hover:text-[#527D9D] transition-colors">
                  AI Hub
                </Link>
                <span>/</span>
                <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                  AI Tools
                </span>
              </nav>

              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                Directory &amp; Reviews
              </span>
              <h1 className="font-heading text-4xl sm:text-[48px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.1] mb-4">
                AI Tools Worth Trying
              </h1>
              <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] max-w-2xl">
                Honest editorial reviews, practical strengths, limitations, and pricing tiers across
                writing, coding, research, and design tools.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
            <h2 className="sr-only">Browse Reviewed AI Tools Directory</h2>
            <AIToolGrid />

            {/* Editorial Selection Framework */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-8 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <div className="p-6 sm:p-7 rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
                <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                  Choosing the Right Tool by Workflow
                </h2>
                <ul className="space-y-2.5 text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed list-disc pl-5">
                  <li>
                    <strong>Long-document writing &amp; nuance:</strong> Start with{" "}
                    <Link href="/ai-hub/tools/claude" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Claude
                    </Link>{" "}
                    or{" "}
                    <Link href="/ai-hub/tools/chatgpt" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      ChatGPT
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Cited live web lookups:</strong> Check sources with{" "}
                    <Link href="/ai-hub/tools/perplexity" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Perplexity
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Software engineering inside repositories:</strong> Compare{" "}
                    <Link href="/ai-hub/tools/cursor" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Cursor
                    </Link>{" "}
                    workflows.
                  </li>
                  <li>
                    <strong>Slides, marketing visuals &amp; image generation:</strong> Compare{" "}
                    <Link href="/ai-hub/tools/canva" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Canva
                    </Link>
                    ,{" "}
                    <Link href="/ai-hub/tools/gamma" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Gamma
                    </Link>
                    , and{" "}
                    <Link href="/ai-hub/tools/leonardo-ai" className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2">
                      Leonardo AI
                    </Link>
                    .
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-7 rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
                <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                  Documentation &amp; Pricing Transparency
                </h2>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-3">
                  Every overview in this directory summarizes core features, practical trade-offs,
                  privacy settings, and beginner getting-started steps based on documented
                  capabilities rather than sponsored rankings.
                </p>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.7]">
                  Because subscription limits, free credits, and model versions update regularly,
                  always confirm current pricing directly on each vendor&apos;s official billing page.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/ai-hub"
                className="inline-flex px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs uppercase tracking-[0.08em] font-heading font-bold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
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
