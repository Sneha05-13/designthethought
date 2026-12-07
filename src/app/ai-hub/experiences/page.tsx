import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import AIExperienceCard from "@/components/ai-hub/AIExperienceCard";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiExperiences } from "@/data/aiExperiences";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Experiments & Build Logs",
  description:
    "Honest experiments, real AI coding workflows, and practical lessons learned from building with AI.",
  path: "/ai-hub/experiences",
});

export default function AIExperiencesPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "Experiments", url: "/ai-hub/experiences" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-4xl">
            <nav
              className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#9BA6BE] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/ai-hub" className="hover:text-[#2B4EFF] transition-colors">
                AI Hub
              </Link>
              <span>/</span>
              <span className="text-[#172033] dark:text-[#F5F6FA] font-bold">
                Experiments
              </span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#6D4AFF] dark:text-[#957BFF] font-bold block mb-2">
              Real Logs
            </span>
            <h1 className="font-heading text-4xl sm:text-[48px] lg:text-[52px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] leading-[1.1] mb-4">
              Hands-On AI Experiments
            </h1>
            <p className="text-base sm:text-[17px] text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.7] max-w-2xl">
              Practical build notes showing what actually worked, what failed, and how real AI
              workflows hold up outside marketing demos.
            </p>
          </div>
        </section>

        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiExperiences.map((experience) => (
              <AIExperienceCard key={experience.slug} {...experience} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/ai-hub"
              className="inline-flex px-5 py-2.5 rounded-full border border-[#C5CFE0] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#171F30] text-xs uppercase tracking-[0.08em] font-heading font-bold text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] transition-colors"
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
