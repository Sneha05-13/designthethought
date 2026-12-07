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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        {/* Header */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-4xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-[#4C566E] dark:text-[#9BA6BE] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <span className="text-[#AEB8CB] dark:text-[#2B354C]">/</span>
              <span className="text-[#172033] dark:text-[#F5F6FA] font-semibold">Contact</span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-2 block">
              Editorial Communications
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-4 leading-[1.12]">
              Get in Touch with Our Desk
            </h1>
            <p className="text-base sm:text-lg text-[#3F4A61] dark:text-[#A9B3C9] max-w-2xl leading-[1.7]">
              We welcome thoughtful notes, guest pitches, constructive technical critique, tool
              suggestions, and reader correspondence.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto">
            <ContactForm contactEmail={siteConfig.contactEmail} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
