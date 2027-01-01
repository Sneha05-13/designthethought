import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  getServiceBySlug,
  serviceCategories,
} from "@/data/servicesData";
import { ServiceCategoryVisual } from "@/components/services/ServiceVisuals";
import ServiceQuoteComposer from "@/components/services/ServiceQuoteComposer";

export async function generateStaticParams() {
  return serviceCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: service.href,
    type: "website",
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const canonicalUrl = siteConfig.getCanonicalUrl(service.href);
  const relatedServices = serviceCategories.filter((cat) => cat.slug !== service.slug);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" },
      { name: service.title, url: service.href },
    ],
    siteConfig.url
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: canonicalUrl,
    serviceType: service.included.join(", "),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: "Remote / Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: canonicalUrl,
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <JsonLd data={[breadcrumbsSchema, serviceSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. Hero & Clear Service Introduction */}
        <section className="w-full dtt-hero-glow transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <nav
              className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-slate-600 dark:text-slate-400 mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2563EB] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-[#2563EB] transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-slate-900 dark:text-slate-100 font-semibold">
                {service.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#2563EB] dark:text-blue-400 mb-3">
                  {service.code} · Remote Collaboration
                </span>
                <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-slate-100 leading-[1.1] mb-5">
                  {service.h1}
                </h1>
                <div className="space-y-3.5 text-base sm:text-[17px] text-slate-600 dark:text-slate-400 leading-[1.72] max-w-2xl mb-7">
                  {service.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#get-a-quote"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#1D4ED8] transition-colors"
                  >
                    <span>Request a Project Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-blue-200 dark:border-blue-800/70 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors"
                  >
                    <span>All Services</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-xs">
                  <ServiceCategoryVisual type={service.id} />
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400 font-bold block mb-2">
                      Core Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.included.map((item) => (
                        <span
                          key={item}
                          className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Optional Intent Distinction (Canva Custom Service vs Pre-Made Packs) */}
        {service.intentCallout && (
          <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
              <div className="rounded-2xl border border-blue-200 dark:border-blue-800/70 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col lg:flex-row gap-6 items-start">
                <div className="w-10 h-10 rounded-2xl bg-blue-100/80 dark:bg-blue-950/70 text-slate-900 dark:text-slate-100 flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-3">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {service.intentCallout.title}
                  </h2>
                  {service.intentCallout.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-[1.7]"
                    >
                      {p}
                    </p>
                  ))}
                  <p className="text-xs font-mono text-[#2563EB] dark:text-blue-400 pt-1">
                    {service.intentCallout.futureCategoriesNote}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 2. What Is Included + Who It Is Suitable For */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-2">
                Deliverables
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-slate-900 dark:text-slate-100 mb-5">
                What Is Included
              </h2>
              <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                {service.deliverablesDetail.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-2">
                Audience Fit
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-6">
                Who This Service Fits Best
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.suitableFor.map((fit) => (
                  <div
                    key={fit.title}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  >
                    <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      {fit.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65]">
                      {fit.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Types of Projects Offered */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1.5">
                Project Scope
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                Types of Projects Offered
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.projectTypes.map((project) => (
                <div
                  key={project.title}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                >
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-[1.68]">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Working Process */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1.5">
                Step-by-Step Workflow
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                How This Project Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-100/80 dark:bg-blue-950/70 font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mb-4">
                    {step.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Examples & Helpful Reading / Tools */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 space-y-12">
            <div>
              <div className="max-w-2xl mb-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1.5">
                  Transparent Portfolio Context
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                  Relevant Personal Builds &amp; Concepts
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.examples.map((ex) => (
                  <article
                    key={ex.title}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block font-mono text-[10px] uppercase tracking-[0.09em] font-bold px-2.5 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950/70 text-slate-900 dark:text-slate-100 mb-3.5">
                        {ex.badge}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                        {ex.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.68] mb-5">
                        {ex.summary}
                      </p>
                    </div>
                    {ex.href && ex.linkLabel && (
                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                        <Link
                          href={ex.href}
                          className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-[#2563EB] dark:text-blue-400 hover:text-slate-900 dark:hover:text-white"
                        >
                          <span>{ex.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Related Guides & Free Tools */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-5">
                Helpful Reading &amp; Free Design Tools
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.relatedGuides.map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 editorial-card block"
                  >
                    <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {guide.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQs */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1.5">
              Common Questions
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950"
                >
                  <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-[1.7]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Pre-Selected Inquiry Flow */}
        <ServiceQuoteComposer
          selectedServiceValue={service.inquiryTopic}
          heading={`Start a ${service.title} Inquiry`}
        />

        {/* 8. Related Services */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                Explore Related Services
              </h2>
              <Link
                href="/services"
                className="text-xs font-heading font-bold uppercase tracking-[0.08em] text-[#2563EB] dark:text-blue-400 hover:underline"
              >
                All Services Overview &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.href}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 editorial-card flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.09em] font-bold text-[#2563EB] dark:text-blue-400 block mb-2">
                      {rel.code}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {rel.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#2563EB] dark:text-blue-400">
                    <span>Explore {rel.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
