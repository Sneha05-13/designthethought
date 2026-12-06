import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import GuideCard from "@/components/ai-hub/GuideCard";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { guides } from "@/data/guides";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Guides & Practical Workflows",
  description: "Hands-on tutorials, prompt templates, and step-by-step AI workflows for study, work, and creativity.",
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
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] dark:bg-[#141412] text-[#252522] dark:text-[#F7F5F0] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1">
        <section className="pt-12 sm:pt-14 pb-10 border-b-2 border-[#252522] dark:border-[#3E3D37] bg-[#FFFFFF] dark:bg-[#1B1B18]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#5C5A52] dark:text-[#B9B5AA] mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#C87550] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/ai-hub" className="hover:text-[#C87550] transition-colors">AI Hub</Link>
              <span>/</span>
              <span className="text-[#252522] dark:text-[#F7F5F0] font-bold">Applications &amp; Guides</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.14em] text-[#C87550] font-bold block mb-2">
              Practical Workflows
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#252522] dark:text-[#F7F5F0] leading-[1.12] mb-3">
              Learn AI by Using It Well
            </h1>
            <p className="text-base sm:text-lg text-[#5C5A52] dark:text-[#B9B5AA] leading-[1.7] max-w-2xl">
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
              className="inline-flex px-5 py-2.5 border border-[#252522] dark:border-[#3E3D37] bg-[#FFFFFF] dark:bg-[#1B1B18] text-xs uppercase tracking-[0.08em] font-heading font-bold text-[#252522] dark:text-[#F7F5F0] hover:border-[#C87550] hover:text-[#C87550] transition-colors"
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
