"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { serviceCategories } from "@/data/servicesData";
import { ServiceCategoryVisual } from "./ServiceVisuals";
import ServiceQuoteComposer from "./ServiceQuoteComposer";

interface ServicesShowcaseClientProps {
  middleSections: React.ReactNode;
}

/**
 * Coordinates the interactive service cards ("Discuss This Service" + dedicated
 * service landing links) with the shared client-side email brief composer.
 */
export default function ServicesShowcaseClient({
  middleSections,
}: ServicesShowcaseClientProps) {
  const [selectedService, setSelectedService] = useState<string>(
    serviceCategories[0].inquiryTopic
  );

  const handleDiscussService = (topic: string) => {
    setSelectedService(topic);
    const target = document.getElementById("get-a-quote");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 2. Four Core Service Categories */}
      <section
        id="services-list"
        className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1.5">
                Core Capabilities · Remote Service
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-slate-900 dark:text-slate-100 tracking-[-0.02em]">
                Services Offered
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md leading-[1.65]">
              Practical digital design and frontend development services crafted with clean
              structure, readable typography, and calm visual restraint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {serviceCategories.map((service) => {
              const serviceHref =
                service.href ||
                (service.slug ? `/services/${service.slug}` : "/services");

              return (
              <article
                key={service.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 editorial-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <ServiceCategoryVisual type={service.id} />

                  <div className="mt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-bold px-2 py-0.5 rounded-full bg-blue-100/80 dark:bg-blue-950/70 text-slate-900 dark:text-slate-100">
                      {service.code}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-3 mb-2.5">
                      <Link
                        href={serviceHref}
                        className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-[1.68] mb-5">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-3">
                      Included Deliverables
                    </span>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={serviceHref}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-[#2563EB] dark:text-blue-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDiscussService(service.inquiryTopic)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 dark:border-blue-800/70 bg-slate-50/70 dark:bg-slate-950 hover:bg-blue-100/80 dark:hover:bg-blue-900/50 text-xs font-heading uppercase tracking-[0.08em] font-bold text-slate-900 dark:text-slate-100 transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Server-rendered Process & Selected Work */}
      {middleSections}

      {/* 5. Contact / Get a Quote Section */}
      <ServiceQuoteComposer selectedServiceValue={selectedService} />
    </>
  );
}
