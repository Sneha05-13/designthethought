import React from "react";
import Link from "next/link";
import { ChevronRight, ShieldCheck, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ToolIcon from "./ToolIcon";
import {
  DeveloperToolDefinition,
  getDeveloperCategoryById,
  getRelatedDeveloperTools,
  getToolHref,
} from "@/data/developerTools";

interface ToolShellProps {
  tool: DeveloperToolDefinition;
  children: React.ReactNode;
}

export default function ToolShell({ tool, children }: ToolShellProps) {
  const relatedTools = getRelatedDeveloperTools(tool);
  const categoryObj = getDeveloperCategoryById(tool.categoryId);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <Navbar />

      <main className="flex-1 w-full">
        {/* Compact Utility Header */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] pt-8 pb-8 sm:pt-10 sm:pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] font-semibold mb-5"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#A9CCE5]" aria-hidden="true" />
              <Link
                href="/developer-tools"
                className="hover:text-[#527D9D] transition-colors"
              >
                Developer Toolkit
              </Link>
              {categoryObj && categoryObj.id !== "json-data" && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-[#A9CCE5]" aria-hidden="true" />
                  <Link
                    href={categoryObj.href}
                    className="hover:text-[#527D9D] transition-colors"
                  >
                    {categoryObj.name}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3.5 h-3.5 text-[#A9CCE5]" aria-hidden="true" />
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                {tool.name}
              </span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <Link
                    href={categoryObj ? categoryObj.href : "/developer-tools"}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] hover:border-[#A9CCE5] transition-colors"
                  >
                    <ToolIcon name={tool.iconName} className="w-3.5 h-3.5" />
                    <span>{tool.category}</span>
                  </Link>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] font-mono text-[11px] font-medium border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#687A89] dark:text-[#9BB0C2]">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]"
                      aria-hidden="true"
                    />
                    <span>Runs locally in your browser</span>
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] mb-2.5">
                  {tool.h1}
                </h1>
                <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  {tool.subtitle}
                </p>
              </div>

              <Link
                href={categoryObj && categoryObj.id !== "json-data" ? categoryObj.href : "/developer-tools"}
                className="self-start lg:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors shrink-0"
              >
                <span>
                  {categoryObj && categoryObj.id !== "json-data"
                    ? `All ${categoryObj.name} Tools`
                    : "All Developer Tools"}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Workbench */}
        <section className="w-full border-t border-b border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
            {children}
          </div>
        </section>

        {/* Explanations, Use Cases, Examples & FAQs */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              {/* How It Works, Use Cases & Worked Example */}
              <div className="lg:col-span-7 space-y-5">
                <div className="p-6 sm:p-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
                    {tool.howItWorks.heading}
                  </h2>

                  <div className="space-y-4 text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.75]">
                    {tool.howItWorks.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <h3 className="font-heading text-sm uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mt-6 mb-3">
                    How to Use {tool.name}
                  </h3>
                  <ol className="space-y-2.5 text-sm sm:text-[15px] text-[#283D50]/90 dark:text-[#EAF2F8]/90 list-decimal pl-5">
                    {tool.howItWorks.steps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>

                  {tool.useCases && tool.useCases.length > 0 && (
                    <>
                      <h3 className="font-heading text-sm uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mt-7 mb-3">
                        Practical Use Cases
                      </h3>
                      <ul className="space-y-2 text-sm sm:text-[15px] text-[#283D50]/90 dark:text-[#EAF2F8]/90 list-disc pl-5">
                        {tool.useCases.map((uc, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {uc}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {tool.workedExample && (
                    <div className="mt-6 p-4 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-2.5">
                      <h3 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9]">
                        {tool.workedExample.label}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                        <div>
                          <span className="block text-[10px] uppercase text-[#687A89] dark:text-[#9BB0C2] mb-1">
                            Input
                          </span>
                          <pre className="!p-2.5 !text-[11px] !leading-relaxed whitespace-pre-wrap break-all">
                            {tool.workedExample.input}
                          </pre>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#687A89] dark:text-[#9BB0C2] mb-1">
                            Output
                          </span>
                          <pre className="!p-2.5 !text-[11px] !leading-relaxed whitespace-pre-wrap break-all">
                            {tool.workedExample.output}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}

                  {tool.extraNote && (
                    <div className="mt-6 p-4 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
                      <h3 className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
                        {tool.extraNote.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                        {tool.extraNote.body}
                      </p>
                    </div>
                  )}

                  {(tool.audience || tool.limitations) && (
                    <div className="mt-6 pt-5 border-t border-[#DCE8F1] dark:border-[#24384A] grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {tool.audience && (
                        <div className="p-4 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
                          <h3 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-1.5">
                            Who Can Use This
                          </h3>
                          <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                            {tool.audience}
                          </p>
                        </div>
                      )}
                      {tool.limitations && (
                        <div className="p-4 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
                          <h3 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-1.5">
                            Important Limitations
                          </h3>
                          <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                            {tool.limitations}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* FAQs */}
              <div className="lg:col-span-5">
                <div className="p-6 sm:p-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                  <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-5 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-5">
                    {tool.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="pb-4 border-b border-[#DCE8F1] dark:border-[#24384A] last:border-0 last:pb-0"
                      >
                        <h3 className="font-heading text-[15px] font-semibold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
                          {faq.question}
                        </h3>
                        <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                    Developer Toolkit
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
                    Related Developer Tools
                  </h2>
                </div>
                <Link
                  href="/developer-tools"
                  className="text-xs font-heading font-semibold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors inline-flex items-center gap-1"
                >
                  <span>Browse All Developer Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedTools.map((item) => (
                  <Link
                    key={item.slug}
                    href={getToolHref(item)}
                    className="group p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-9 h-9 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#527D9D] dark:text-[#7DAAC9] flex items-center justify-center mb-3.5">
                        <ToolIcon name={item.iconName} className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-1.5">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-heading font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                      <span>Open {item.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
