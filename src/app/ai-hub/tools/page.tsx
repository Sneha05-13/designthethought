import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import AIToolGrid from "@/components/ai-hub/AIToolGrid";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tools Directory",
  description: "Honest assessments, feature breakdowns, pricing tiers, and workflows for modern AI tools.",
  alternates: { canonical: `${siteConfig.url}/ai-hub/tools` },
  openGraph: {
    title: `AI Tools Directory | ${siteConfig.name}`,
    description: "Honest assessments, feature breakdowns, pricing tiers, and workflows for modern AI tools.",
    url: `${siteConfig.url}/ai-hub/tools`,
    siteName: siteConfig.name,
    type: "website",
  },
};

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
              <span className="text-[#252522] dark:text-[#F2EFE9] font-medium">AI Tools</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-medium block mb-2">
              Directory &amp; Reviews
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.15] mb-3">
              AI Tools Worth Trying
            </h1>
            <p className="text-base sm:text-lg text-[#77746D] dark:text-[#A6A299] max-w-2xl">
              Honest editorial reviews, practical strengths, limitations, and pricing tiers across writing, coding, research, and design tools.
            </p>
          </div>
        </section>

        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AIToolGrid />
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
