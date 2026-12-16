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
                  Applications &amp; Guides
                </span>
              </nav>

              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                Practical Workflows
              </span>
              <h1 className="font-heading text-4xl sm:text-[48px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.1] mb-4">
                Learn AI by Using It Well
              </h1>
              <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] max-w-2xl">
                Step-by-step tutorials on prompting frameworks, writing assistance, study methods, and
                practical everyday AI workflows.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <h2 className="sr-only">Practical AI Workflow Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <GuideCard key={guide.slug} {...guide} />
              ))}
            </div>

            <div className="mt-12 text-center">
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
