"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { serviceCategories } from "@/data/servicesData";
import { ServiceCategoryVisual } from "./ServiceVisuals";

const CUSTOM_TOPIC = "Custom Project / Not Sure Yet";

interface ServicesShowcaseClientProps {
  middleSections: React.ReactNode;
}

/**
 * Coordinates the interactive service cards ("Discuss This Service") with the
 * client-side email brief composer (#get-a-quote) while preserving SSR for the
 * Process and Selected Work server sections in between.
 */
export default function ServicesShowcaseClient({
  middleSections,
}: ServicesShowcaseClientProps) {
  const [selectedService, setSelectedService] = useState<string>(
    serviceCategories[0].inquiryTopic
  );
  const [whatToCreate, setWhatToCreate] = useState("");
  const [requirements, setRequirements] = useState("");
  const [contactDetails, setContactDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const handleDiscussService = (topic: string) => {
    setSelectedService(topic);
    const target = document.getElementById("get-a-quote");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const formattedSubject = useMemo(() => {
    return `Project Inquiry: ${selectedService} — Design The Thought`;
  }, [selectedService]);

  const formattedBody = useMemo(() => {
    return [
      "Hi Design The Thought,",
      "",
      `Service Interested In: ${selectedService}`,
      `What I Want to Create: ${whatToCreate.trim() || "[Describe your website, landing page, Canva templates, or UI idea]"}`,
      "",
      "Project Requirements & Goals:",
      requirements.trim() || "[Pages or deliverables needed, style notes, or key goals]",
      "",
      `Preferred Contact Details: ${contactDetails.trim() || "[Your name, email address, or preferred contact handle]"}`,
    ].join("\n");
  }, [selectedService, whatToCreate, requirements, contactDetails]);

  const gmailComposeUrl = useMemo(() => {
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: siteConfig.contactEmail,
      su: formattedSubject,
      body: formattedBody,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  }, [formattedSubject, formattedBody]);

  const mailtoUrl = useMemo(() => {
    return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
  }, [formattedSubject, formattedBody]);

  const handleCopyBrief = async () => {
    const fullText = `To: ${siteConfig.contactEmail}\nSubject: ${formattedSubject}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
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
                Core Capabilities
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
            {serviceCategories.map((service) => (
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
                      {service.title}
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

                <div className="mt-6 pt-5 border-t border-[#DCE8F1] dark:border-[#24384A]">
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
            ))}
          </div>
        </div>
      </section>

      {/* Server-rendered Process & Selected Work */}
      {middleSections}

      {/* 5. Contact / Get a Quote Section */}
      <section
        id="get-a-quote"
        className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] transition-colors scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Intro & Direct Email Card */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                  Start a Conversation
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em] mb-3">
                  Share What You Want to Build
                </h2>
                <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7]">
                  Fill in the project notes beside this panel to generate a structured email brief,
                  or write directly by email. Scope and timeline are always discussed honestly once
                  your requirements are clear.
                </p>
              </div>

              <div className="rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 space-y-4">
                <div className="w-10 h-10 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-center text-[#527D9D] dark:text-[#7DAAC9]">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                    Direct Email Contact
                  </span>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${siteConfig.contactEmail}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
                <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                  No account sign-ups or automated quote bots—your project details open directly in
                  your email draft ready to send.
                </p>
                <div className="pt-2 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap gap-4 text-xs font-heading font-semibold">
                  <Link
                    href="/contact"
                    className="text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                  >
                    Visit Contact Page &rarr;
                  </Link>
                  <Link
                    href="/developer-tools"
                    className="text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                  >
                    Explore Developer Toolkit &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Interactive Email Brief Composer */}
            <div className="lg:col-span-7 rounded-[10px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-8 shadow-xs">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="service-select"
                    className="block font-heading text-xs uppercase tracking-[0.09em] font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2"
                  >
                    Which service are you interested in?
                  </label>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-sm text-[#283D50] dark:text-[#EAF2F8] focus:outline-none focus:border-[#527D9D] focus:ring-2 focus:ring-[#D3E8F7] dark:focus:ring-[#1E3346] transition-colors"
                  >
                    {serviceCategories.map((cat) => (
                      <option key={cat.id} value={cat.inquiryTopic}>
                        {cat.title}
                      </option>
                    ))}
                    <option value={CUSTOM_TOPIC}>{CUSTOM_TOPIC}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="what-to-create"
                    className="block font-heading text-xs uppercase tracking-[0.09em] font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2"
                  >
                    What do you want to create?
                  </label>
                  <input
                    id="what-to-create"
                    type="text"
                    value={whatToCreate}
                    onChange={(e) => setWhatToCreate(e.target.value)}
                    placeholder="e.g., A portfolio website, product launch page, or Instagram Canva kit"
                    className="w-full h-11 px-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/65 dark:placeholder:text-[#9BB0C2]/55 focus:outline-none focus:border-[#527D9D] focus:ring-2 focus:ring-[#D3E8F7] dark:focus:ring-[#1E3346] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-requirements"
                    className="block font-heading text-xs uppercase tracking-[0.09em] font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2"
                  >
                    Project requirements &amp; notes
                  </label>
                  <textarea
                    id="project-requirements"
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Share key pages or templates needed, visual style ideas, or links you already have..."
                    className="w-full p-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/65 dark:placeholder:text-[#9BB0C2]/55 focus:outline-none focus:border-[#527D9D] focus:ring-2 focus:ring-[#D3E8F7] dark:focus:ring-[#1E3346] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="preferred-contact"
                    className="block font-heading text-xs uppercase tracking-[0.09em] font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2"
                  >
                    Preferred contact details
                  </label>
                  <input
                    id="preferred-contact"
                    type="text"
                    value={contactDetails}
                    onChange={(e) => setContactDetails(e.target.value)}
                    placeholder="Your name and email address (or preferred reply channel)"
                    className="w-full h-11 px-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/65 dark:placeholder:text-[#9BB0C2]/55 focus:outline-none focus:border-[#527D9D] focus:ring-2 focus:ring-[#D3E8F7] dark:focus:ring-[#1E3346] transition-colors"
                  />
                </div>

                {/* Email Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Inquiry via Gmail</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[6px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#F4F9FD] dark:bg-[#0F1821] hover:bg-[#D3E8F7] dark:hover:bg-[#1E3346] text-xs font-heading uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] transition-colors"
                  >
                    <span>Open Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#A9CCE5] text-xs font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#527D9D]" aria-hidden="true" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
