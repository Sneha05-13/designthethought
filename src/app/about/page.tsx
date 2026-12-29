import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "About Design The Thought — Author Identity & Editorial Standards",
  description:
    "About Design The Thought — an independent creative technology publication and Medium writer (@learnwithme24) covering artificial intelligence, web development, startup strategy, and real builder logs.",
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

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Design The Thought",
    description:
      "About Design The Thought — editorial philosophy, author learning background, Medium publication (@learnwithme24), and accuracy standards.",
    url: siteConfig.getCanonicalUrl("/about"),
    inLanguage: "en",
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, aboutSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto">
            <nav
              className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-medium">About</span>
            </nav>

            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-bold mb-2 block">
              About the Publication
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] mb-4">
              Think. Build. Stay Curious.
            </h1>
            <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] max-w-2xl">
              Design The Thought is an independent creative technology publication focused on
              artificial intelligence, startup and design writing, builder journals, and practical
              browser developer tools.
            </p>
          </div>
        </section>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
              Our Approach to Technical Writing
            </h2>
            <p className="text-[#283D50]/90 dark:text-[#EAF2F8]/90 text-base sm:text-[17px] leading-[1.75]">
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
                desc: "Practical tool overviews, plain-English LLM basics, workflow guides, and build notes.",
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
                desc: "Honest logs documenting how Design The Thought was structured, AI workflow experiments, and lessons learned.",
              },
              {
                label: "04 · AI Explained",
                title: "Plain-English AI Primers",
                href: "/ai-hub/basics",
                desc: "Foundational explainers covering Artificial Intelligence, Generative AI, LLMs, RAG, Prompt Engineering, and AI Agents.",
              },
              {
                label: "05 · Developer Toolkit",
                title: "31 Browser-Based Utilities",
                href: "/developer-tools",
                desc: "Free client-side JSON, CSS, SQL, Git, Cron, Regex, Hash, and code boilerplate tools with zero server uploads.",
              },
              {
                label: "06 · Services",
                title: "Digital Design & Web Builds",
                href: "/services",
                desc: "Remote website development, focused landing pages, editable Canva template kits, and responsive UI concepts.",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] editorial-card"
              >
                <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-bold block mb-1.5">
                  {item.label}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-bold block">
              Author Identity &amp; Background
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
              Who Writes Design The Thought
            </h2>
            <p className="text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.72]">
              Design The Thought is created and written by an independent builder and learner documenting real progress across artificial intelligence, front-end and full-stack web development (HTML, CSS, JavaScript, React.js, Next.js), C programming, mobile app exploration, Git workflows, and product design.
            </p>
            <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.72]">
              Alongside technical articles and practical explainers hosted on this domain, weekly beginner-friendly coding notes and personal reflections are published natively on Medium at{" "}
              <a
                href={siteConfig.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#527D9D] dark:text-[#7DAAC9] font-semibold underline underline-offset-2"
              >
                medium.com/@learnwithme24
              </a>{" "}
              and surfaced with live editorial attribution across the site.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] space-y-4">
            <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-bold block">
              Editorial Standards &amp; Transparency
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
              How Content Is Researched &amp; Maintained
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.7] list-disc pl-5">
              <li>
                <strong>Documentation-grounded writing:</strong> Explanations draw on official
                engineering documentation, public specifications, and clear practical examples
                rather than recycled hype.
              </li>
              <li>
                <strong>Transparent tool overviews &amp; build notes:</strong> AI Hub entries
                highlight realistic strengths, trade-offs, and pricing boundaries, while My Journey
                shares honest personal build notes without fabricated lab benchmarks or
                credentials.
              </li>
              <li>
                <strong>Ongoing accuracy &amp; independence:</strong> Guides are updated as software
                tools evolve, and reader trust comes first—see our{" "}
                <Link
                  href="/disclosure"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Editorial &amp; Advertising Disclosure
                </Link>
                .
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                Questions or feedback?
              </h3>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2]">
                Readers, developers, and learners are always welcome to reach out.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-[#283D50] dark:bg-[#EAF2F8] text-white dark:text-[#283D50] font-heading text-xs font-semibold hover:bg-[#527D9D] dark:hover:bg-[#527D9D] dark:hover:text-white transition-colors shrink-0"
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
