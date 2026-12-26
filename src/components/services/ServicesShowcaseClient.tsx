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
        className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] transition-colors scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#DCE8F1] dark:border-[#24384A]">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                Core Capabilities · Remote Service
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
                Services Offered
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] max-w-md leading-[1.65]">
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
                className="rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] editorial-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <ServiceCategoryVisual type={service.id} />

                  <div className="mt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-bold px-2 py-0.5 rounded-[4px] bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8]">
                      {service.code}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mt-3 mb-2.5">
                      <Link
                        href={serviceHref}
                        className="hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] mb-5">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE8F1] dark:border-[#24384A]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-3">
                      Included Deliverables
                    </span>
                    <ul className="space-y-2 text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#527D9D] dark:text-[#7DAAC9] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={serviceHref}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDiscussService(service.inquiryTopic)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#F4F9FD] dark:bg-[#0F1821] hover:bg-[#D3E8F7] dark:hover:bg-[#1E3346] text-xs font-heading uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] transition-colors cursor-pointer"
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
