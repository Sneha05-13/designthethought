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
  description: "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: `Contact Editorial Desk | ${siteConfig.name}`,
    description: "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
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
    description: "Get in touch with Design The Thought. Submit technical article pitches, editorial corrections, AI tool suggestions, or general reader inquiries.",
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
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-12 pb-10 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100">Contact</span>
            </nav>

            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-2 block">
              Editorial Communications
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-4">
              Get in Touch with Our Desk
            </h1>
            <p className="font-serif italic text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
              We welcome thoughtful notes, guest pitches, constructive technical critique, tool suggestions, and reader correspondence.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm contactEmail={siteConfig.contactEmail} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
