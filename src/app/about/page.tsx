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
    "About Design The Thought — an independent editorial knowledge and technology publication covering artificial intelligence, software engineering, and real building notes.",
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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        <section className="pt-12 pb-10 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#252522] dark:hover:text-[#F2EFE9]">Home</Link>
              <span>/</span>
              <span className="text-[#252522] dark:text-[#F2EFE9] font-medium">About</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-semibold mb-2 block">
              About the Publication
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.15] mb-4">
              Stay Curious. Discover More.
            </h1>
            <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] max-w-2xl">
              Design The Thought is an independent editorial technology publication focused on artificial intelligence, computer science fundamentals, and honest lessons from building real software.
            </p>
          </div>
        </section>

        <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#252522] dark:text-[#F2EFE9] mb-4">
              Our Approach to Technical Writing
            </h2>
            <p className="text-[#252522]/90 dark:text-[#F2EFE9]/90 text-base sm:text-[17px] leading-[1.75]">
              Most technology coverage swings between breathless hype and dry textbooks. Design The Thought takes a calmer path: explaining artificial intelligence, software architecture, and programming fundamentals in clear, human language so curious builders can learn deeply without feeling lost.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { label: "01 · AI Hub", title: "Artificial Intelligence", href: "/ai-hub", desc: "Practical tool reviews, plain-English LLM basics, workflows, and real test logs." },
              { label: "02 · Tech Articles", title: "Systems & Engineering", href: "/tech-articles", desc: "Guides covering Web Dev, Cloud, Machine Learning, Cybersecurity, DBMS, and Networks." },
              { label: "03 · My Journey", title: "Journal & Notes", href: "/my-journey", desc: "Authentic logs about building Design The Thought, AI workflows, and lessons learned." },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
              >
                <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1.5">
                  {item.label}
                </span>
                <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>

          <div className="p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block">
              Editorial Standards &amp; Transparency
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              How Content Is Researched &amp; Maintained
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-[1.7] list-disc pl-5">
              <li>
                <strong>Clear, source-backed writing:</strong> Explanations reference official engineering documentation, peer-reviewed specifications, and hands-on testing rather than recycled summaries.
              </li>
              <li>
                <strong>Real testing in AI Hub &amp; My Journey:</strong> Tool reviews and build logs state practical strengths, real limitations, and honest trade-offs without fabricated claims.
              </li>
              <li>
                <strong>Ongoing accuracy &amp; independence:</strong> Guides are updated as software tools evolve, and reader trust comes first—see our{" "}
                <Link href="/disclosure" className="text-[#C87550] font-medium underline underline-offset-2">
                  Editorial &amp; Affiliate Disclosure
                </Link>.
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] mb-1">
                Questions or feedback?
              </h3>
              <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8]">
                Readers, developers, and learners are always welcome to reach out.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors shrink-0"
            >
              Contact Desk &rarr;
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
