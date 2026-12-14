import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Editorial Desk — Story Pitches, Inquiries & Correspondence",
  description:
    "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: `Contact Editorial Desk | ${siteConfig.name}`,
    description:
      "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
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
      "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Header */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#2B354C]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-semibold">Contact</span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2 block">
              Editorial Communications
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-4 leading-[1.12]">
              Get in Touch with Our Desk
            </h1>
            <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] max-w-2xl leading-[1.7]">
              We welcome thoughtful notes, guest pitches, constructive technical critique, tool
              suggestions, and reader correspondence.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto">
            <ContactForm contactEmail={siteConfig.contactEmail} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
