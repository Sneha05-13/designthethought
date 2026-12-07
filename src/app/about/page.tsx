import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Design The Thought — an independent creative technology publication covering artificial intelligence, software engineering, study guides, and real building notes.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "About", url: "/about" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-4xl mx-auto">
            <nav
              className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#9BA6BE] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#172033] dark:text-[#F5F6FA] font-medium">About</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold mb-2 block">
              About the Publication
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] leading-[1.15] mb-4">
              Think. Build. Stay Curious.
            </h1>
            <p className="text-base sm:text-lg text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.7] max-w-2xl">
              Design The Thought is an independent creative technology publication focused on
              artificial intelligence, startup and design writing, builder journals, and open
              computer science study guides.
            </p>
          </div>
        </section>

        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#161822] dark:text-[#F5F6FA] mb-4">
              Our Approach to Technical Writing
            </h2>
            <p className="text-[#161822]/90 dark:text-[#F5F6FA]/90 text-base sm:text-[17px] leading-[1.75]">
              Most technology coverage swings between breathless hype and dry textbooks. Design The
              Thought takes a calmer path: explaining artificial intelligence, software
              architecture, entrepreneurship, and scientific curiosity in clear human language so
              builders and thinkers can learn deeply without feeling lost.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                label: "01 · AI Hub",
                title: "Artificial Intelligence",
                href: "/ai-hub",
                desc: "Practical tool reviews, plain-English LLM basics, workflows, and real test logs.",
              },
              {
                label: "02 · Tech Articles",
                title: "AI, Startups & Design",
                href: "/tech-articles",
                desc: "Editorial articles spanning AI & Tech, Startups & Biz, and Design & Growth.",
              },
              {
                label: "03 · My Journey",
                title: "Journal & Notes",
                href: "/my-journey",
                desc: "Authentic logs about building Design The Thought, AI workflows, and lessons learned.",
              },
              {
                label: "04 · Study Library",
                title: "Open Engineering Reference",
                href: "/learn",
                desc: "Multi-chapter reference curriculum across Cloud, AI, Systems, Databases, and Web Engineering.",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] editorial-card"
              >
                <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1.5">
                  {item.label}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#161822] dark:text-[#F5F6FA] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block">
              Editorial Standards &amp; Transparency
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA]">
              How Content Is Researched &amp; Maintained
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7] list-disc pl-5">
              <li>
                <strong>Clear, source-backed writing:</strong> Explanations reference official
                engineering documentation, peer-reviewed specifications, and hands-on testing rather
                than recycled summaries.
              </li>
              <li>
                <strong>Real testing in AI Hub &amp; My Journey:</strong> Tool reviews and build
                logs state practical strengths, real limitations, and honest trade-offs without
                fabricated claims.
              </li>
              <li>
                <strong>Ongoing accuracy &amp; independence:</strong> Guides are updated as software
                tools evolve, and reader trust comes first—see our{" "}
                <Link
                  href="/disclosure"
                  className="text-[#2B4EFF] dark:text-[#5D7BFF] font-medium underline underline-offset-2"
                >
                  Editorial &amp; Affiliate Disclosure
                </Link>
                .
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#161822] dark:text-[#F5F6FA] mb-1">
                Questions or feedback?
              </h3>
              <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4]">
                Readers, developers, and learners are always welcome to reach out.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-[#161822] dark:bg-[#F5F6FA] text-white dark:text-[#161822] font-heading text-xs font-semibold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors shrink-0"
            >
              Contact Desk &rarr;
            </Link>
          </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
