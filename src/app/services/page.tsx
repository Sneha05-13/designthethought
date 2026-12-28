import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderPlus, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  selectedWorkItems,
  serviceCategories,
  serviceProcessSteps,
} from "@/data/servicesData";
import { SketchToDesignHeroVisual } from "@/components/services/ServiceVisuals";
import ServicesShowcaseClient from "@/components/services/ServicesShowcaseClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development & Digital Design Services",
  description:
    "Remote website design, custom Next.js development, landing pages, Canva templates, and responsive UI concepts crafted by Design The Thought.",
  path: "/services",
  type: "website",
});

export default function ServicesPage() {
  const canonicalUrl = siteConfig.getCanonicalUrl("/services");

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" },
    ],
    siteConfig.url
  );

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Digital Design & Web Development Services",
    description:
      "Website design and development, landing pages, editable Canva templates, and responsive UI design services from Design The Thought.",
    url: canonicalUrl,
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: serviceCategories.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: siteConfig.getCanonicalUrl(cat.href),
        item: {
          "@type": "Service",
          name: cat.title,
          description: cat.description,
          url: siteConfig.getCanonicalUrl(cat.href),
          areaServed: "Remote / Worldwide",
          provider: {
            "@id": `${siteConfig.url}/#organization`,
          },
          serviceType: cat.included.join(", "),
        },
      })),
    },
  };

  const middleSections = (
    <>
      {/* 3. How It Works (4-Step Process) */}
      <section
        id="how-it-works"
        className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="max-w-2xl mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
              Workflow
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
              How Working Together Works
            </h2>
            <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mt-2">
              A straightforward four-step collaboration from first message to finished handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceProcessSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-[#D3E8F7] dark:bg-[#1E3346] font-mono text-xs font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Portfolio / Selected Work */}
      <section
        id="selected-work"
        className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#DCE8F1] dark:border-[#24384A]">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                Selected Work &amp; Concepts
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
                Builds &amp; Design Directions
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] max-w-md leading-[1.65]">
              Every item below is labeled transparently to distinguish live personal builds from
              design concepts and upcoming client work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {selectedWorkItems.map((work) => (
              <article
                key={work.id}
                className="rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.09em] font-bold px-2.5 py-1 rounded-[4px] bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8] mb-4">
                    {work.badge}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
                    {work.title}
                  </h3>
                  <p className="text-xs font-mono text-[#527D9D] dark:text-[#7DAAC9] mb-3">
                    {work.subtitle}
                  </p>
                  <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] mb-5">
                    {work.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {work.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] text-[#687A89] dark:text-[#9BB0C2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {work.href && work.linkLabel && (
                  <div className="pt-4 border-t border-[#DCE8F1] dark:border-[#24384A]">
                    <Link
                      href={work.href}
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors"
                    >
                      <span>{work.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            ))}

            {/* Honest Collaboration Scope & Direct Availability */}
            <div className="rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.09em] font-bold px-2.5 py-1 rounded-[4px] bg-[#EAF3FA] dark:bg-[#13222F] text-[#527D9D] dark:text-[#7DAAC9]">
                    Remote Collaborations
                  </span>
                  <FolderPlus
                    className="w-4 h-4 text-[#527D9D] dark:text-[#7DAAC9]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                  Custom Client Builds &amp; Inquiries
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] mb-4">
                  Client testimonials or third-party logos are not displayed without explicit permission. Every engagement starts with a transparent scope review over email before any design or build work begins.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs text-[#687A89] dark:text-[#9BB0C2]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <Layers className="w-3.5 h-3.5 text-[#527D9D]" aria-hidden="true" />
                  <span>Direct scope review</span>
                </span>
                <a
                  href="#get-a-quote"
                  className="font-heading font-bold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors"
                >
                  Start a Project &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, servicesSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. Hero Section: Rough Idea -> Finished Digital Reality */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
            <nav
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[#687A89] dark:text-[#9BB0C2] mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-semibold">Services</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-3.5">
                  Digital Design &amp; Development · Design The Thought
                </span>
                <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                  Have an idea? Let&rsquo;s turn it into something real.
                </h1>
                <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-8">
                  From websites and landing pages to creative business designs, explore digital
                  solutions designed to bring your ideas to life.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#services-list"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#get-a-quote"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] text-[#283D50] dark:text-[#EAF2F8] font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors"
                  >
                    <span>Get in Touch</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <SketchToDesignHeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive Service Cards -> 3. Process -> 4. Portfolio -> 5. Email Quote Flow */}
        <ServicesShowcaseClient middleSections={middleSections} />
      </main>

      <Footer />
    </div>
  );
}
