import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Editorial Desk — Story Pitches, Inquiries & Correspondence",
  description:
    "Get in touch with Design The Thought. Send article questions, editorial corrections, AI tool suggestions, or general reader inquiries by email.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: `Contact Editorial Desk | ${siteConfig.name}`,
    description:
      "Get in touch with Design The Thought. Send article questions, editorial corrections, AI tool suggestions, or general reader inquiries by email.",
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `Contact Design The Thought Editorial Desk`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Editorial Desk | ${siteConfig.name}`,
    description:
      "Get in touch with Design The Thought. Send article questions, editorial corrections, AI tool suggestions, or general reader inquiries by email.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function ContactPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Contact", url: "/contact" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Header */}
        <section className="w-full dtt-hero-glow px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-slate-600 dark:text-slate-400 mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] transition-colors">
                Home
              </Link>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <span className="text-slate-900 dark:text-slate-100 font-semibold">Contact</span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#2563EB] dark:text-blue-400 mb-2 block">
              Editorial Communications
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-slate-900 dark:text-slate-100 mb-4 leading-[1.12]">
              Get in Touch
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-[1.7]">
              Have a question about an article, a technical correction to suggest, or a topic idea
              you would like us to cover? We would love to hear from you.
            </p>
          </div>
        </section>

        {/* Minimal Email Contact Section */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-7 p-6 sm:p-8 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[#2563EB] dark:text-blue-400 mb-5">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>

              <span className="text-[11px] font-heading uppercase tracking-[0.12em] font-bold text-[#2563EB] dark:text-blue-400 block mb-2">
                Direct Email
              </span>
              <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                Write to Our Editorial Desk
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-[1.7] mb-6">
                Reach out anytime for reader feedback, technical clarifications, collaboration
                notes, or tool suggestions. Clicking the address below will open Gmail in a new tab
                ready to write.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${siteConfig.contactEmail}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] text-white font-heading text-sm font-semibold hover:bg-[#1D4ED8] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contactEmail}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-200 text-xs font-heading uppercase tracking-[0.08em] font-bold text-slate-900 dark:text-slate-100 transition-colors"
                >
                  Open Email App
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Looking to discuss a website, landing page, or Canva template project? Use the
                structured brief on{" "}
                <Link
                  href="/services#get-a-quote"
                  className="text-[#2563EB] dark:text-blue-400 font-semibold underline underline-offset-2"
                >
                  our Services page
                </Link>
                .
              </p>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-slate-600 dark:text-slate-400 mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
                  What to Reach Out About
                </h3>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#2563EB] font-bold mt-0.5">—</span>
                    <span>
                      <strong>Reader Questions:</strong> Clarifications on AI concepts, study
                      guides, or engineering essays.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#2563EB] font-bold mt-0.5">—</span>
                    <span>
                      <strong>Technical Corrections &amp; Tool Bugs:</strong> Verifiable fixes to
                      code examples or edge cases in Developer Toolkit utilities.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#2563EB] font-bold mt-0.5">—</span>
                    <span>
                      <strong>Remote Service Inquiries:</strong> Questions about website builds,
                      landing pages, UI concepts, or custom Canva kits.
                    </span>
                  </li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed px-1">
                <strong>Note on Independence:</strong> Design The Thought operates remotely without
                a physical storefront office and does not accept paid backlink placements, undisclosed
                sponsored posts, or automated PR blasts.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
