import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Database, Layers, Palette } from "lucide-react";

const freeStarterResources = [
  {
    title: "HTML, CSS & JS Boilerplate Kit",
    description:
      "Clean, semantic HTML5, modern CSS tokens, and starter JavaScript modules generated locally in seconds.",
    href: "/developer-tools/generators",
    badge: "Free Starter Utility",
    icon: Code2,
  },
  {
    title: "Mock JSON & SQL Data Fixtures",
    description:
      "Generate realistic schema-based JSON payloads and sample SQL INSERT tables without touching a backend.",
    href: "/developer-tools/mock-json-generator",
    badge: "Free Test Data",
    icon: Database,
  },
  {
    title: "Canva & Web Design Templates",
    description:
      "Explore custom editable Canva packs, price lists, and responsive landing page design collaborations.",
    href: "/services/canva-templates",
    badge: "Design Collaboration",
    icon: Palette,
  },
];

export default function FeaturedProductsSection() {
  return (
    <section
      id="featured-products"
      className="w-full scroll-mt-20 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F2EAFE] dark:bg-purple-950/60 text-[#7443A8] dark:text-purple-300 text-xs font-heading font-semibold mb-3">
            Products &amp; Starter Kits
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight">
            Resources to help you build faster.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#64748B] dark:text-slate-400">
            Thoughtfully created digital resources for developers and creators.
          </p>
        </div>

        {/* Lavender Coming Soon Studio Showcase + Live Free Starter Resources */}
        <div className="rounded-3xl bg-[#F2EAFE] dark:bg-purple-950/30 border border-[#9665C9]/20 dark:border-purple-800/50 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Honest Coming Soon Studio Status */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900 border border-[#9665C9]/25 text-[#7443A8] dark:text-purple-300 text-xs font-heading font-bold mb-5">
                  <Layers className="w-3.5 h-3.5 text-[#9665C9]" aria-hidden="true" />
                  <span>Digital Resources · Coming Soon</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#172033] dark:text-white leading-snug mb-3">
                  New templates &amp; creator kits are currently in development.
                </h3>

                <p className="text-sm sm:text-base text-[#7443A8] dark:text-purple-200 leading-relaxed mb-6">
                  We are thoughtfully assembling downloadable UI component starters, creator Canva packs, and clean web templates. Until our first release is ready, explore the free interactive starters already live today.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/design-studio"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9665C9] hover:bg-[#7443A8] text-white font-heading text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                >
                  <span>Explore Design Studio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 dark:bg-slate-900 border border-[#9665C9]/25 text-[#7443A8] dark:text-purple-300 hover:bg-white font-heading text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Custom Design Requests</span>
                </Link>
              </div>
            </div>

            {/* Right: Free Starter Resources Live Today */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {freeStarterResources.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-2xl bg-white dark:bg-slate-900 border border-[#9665C9]/15 dark:border-slate-800 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9665C9]/50 hover:shadow-md"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#F2EAFE] dark:bg-purple-950/60 text-[#7443A8] dark:text-purple-300 flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#7443A8] dark:text-purple-300 mb-1.5">
                        {item.badge}
                      </span>
                      <h4 className="font-heading text-base font-bold text-[#172033] dark:text-white group-hover:text-[#7443A8] dark:group-hover:text-purple-300 mb-2 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-heading text-xs font-bold text-[#7443A8] dark:text-purple-300">
                      <span>Open Free Resource</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
