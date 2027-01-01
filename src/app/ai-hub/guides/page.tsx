import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import GuideCard from "@/components/ai-hub/GuideCard";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { guides } from "@/data/guides";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Guides & Practical Workflows",
  description:
    "Hands-on tutorials, prompt templates, and step-by-step AI workflows for study, work, and creativity.",
  path: "/ai-hub/guides",
});

export default function AIGuidesPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "Guides & Applications", url: "/ai-hub/guides" },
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
            { label: "Applications & Guides" },
          ]}
          badge="Practical AI Workflows"
          title="Learn AI by"
          titleAccent="using it well."
          subtitle="Step-by-step tutorials on prompting frameworks, writing assistance, study methods, and practical everyday AI workflows."
        />

        <section className="w-full bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
            <h2 className="sr-only">Practical AI Workflow Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <GuideCard key={guide.slug} {...guide} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800">
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900">
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                  How These Guides Differ From Tutorials
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.7]">
                  Each workflow guide pairs copyable prompt structures with clear guardrails—when
                  manual checking matters, where hallucinations commonly sneak in, and which
                  tasks still belong cleanly in deterministic scripts rather than AI chats.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25">
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2.5">
                  Related Reading &amp; Project Logs
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.7] mb-3">
                  Looking for long-form technical essays or real build lessons from creating Design
                  The Thought? Explore our editorial archive and field notes:
                </p>
                <div className="flex flex-wrap gap-4 text-xs font-heading font-semibold">
                  <Link href="/tech-articles" className="text-[#2563EB] dark:text-blue-400 hover:underline">
                    Tech Articles &rarr;
                  </Link>
                  <Link href="/my-journey" className="text-[#2563EB] dark:text-blue-400 hover:underline">
                    My Journey Build Logs &rarr;
                  </Link>
                </div>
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
