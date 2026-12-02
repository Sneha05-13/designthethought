import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import GuideCard from "@/components/ai-hub/GuideCard";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import { guides } from "@/data/guides";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Guides & Practical Workflows",
  description: "Hands-on tutorials, prompt templates, and step-by-step AI workflows for study, work, and creativity.",
  alternates: { canonical: `${siteConfig.url}/ai-hub/guides` },
  openGraph: {
    title: `AI Guides & Workflows | ${siteConfig.name}`,
    description: "Hands-on tutorials, prompt templates, and step-by-step AI workflows.",
    url: `${siteConfig.url}/ai-hub/guides`,
    siteName: siteConfig.name,
    type: "website",
  },
};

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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1">
        <section className="pt-12 sm:pt-14 pb-10 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#252522] dark:hover:text-[#F2EFE9]">Home</Link>
              <span>/</span>
              <Link href="/ai-hub" className="hover:text-[#252522] dark:hover:text-[#F2EFE9]">AI Hub</Link>
              <span>/</span>
              <span className="text-[#252522] dark:text-[#F2EFE9] font-medium">Applications &amp; Guides</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-medium block mb-2">
              Practical Workflows
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.15] mb-3">
              Learn AI by Using It Well
            </h1>
            <p className="text-base sm:text-lg text-[#77746D] dark:text-[#A6A299] max-w-2xl">
              Step-by-step tutorials on prompting frameworks, writing assistance, study methods, and practical everyday AI workflows.
            </p>
          </div>
        </section>

        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <GuideCard key={guide.slug} {...guide} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/ai-hub"
              className="inline-flex px-5 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-xs font-heading font-medium text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
            >
              &larr; Back to AI Hub
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
