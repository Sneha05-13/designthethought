import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { ChevronRight, ChevronLeft, Clock, Calendar, Wrench, AlertCircle, Lightbulb, TrendingUp, Rocket } from "lucide-react";
import { aiExperiences } from "@/data/aiExperiences";
import { siteConfig } from "@/lib/siteConfig";
import { Metadata } from "next";

export async function generateStaticParams() {
  return aiExperiences.map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const experience = aiExperiences.find(e => e.slug === slug);
  if (!experience) return {};
  return buildPageMetadata({
    title: experience.title,
    description: experience.description,
    path: `/ai-hub/experiences/${experience.slug}`,
    type: "article",
    publishedTime: experience.date,
    authors: [siteConfig.name],
  });
}

export default async function AIExperienceArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exp = aiExperiences.find(e => e.slug === slug);
  
  if (!exp) {
    notFound();
  }

  const { content } = exp;

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "AI Experiences", url: "/ai-hub/experiences" },
      { name: exp.title, url: `/ai-hub/experiences/${exp.slug}` },
    ],
    siteConfig.url
  );

  const articleSchema = buildArticleSchema({
    title: exp.title,
    description: exp.description,
    url: `${siteConfig.url}/ai-hub/experiences/${exp.slug}`,
    publishedAt: exp.date,
    authorName: siteConfig.name,
    category: exp.category,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  });

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        
        {/* Rounded Blue-Grey Header */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-3xl mx-auto">
            <Link href="/ai-hub/experiences" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#4C566E] hover:text-[#2B4EFF] dark:text-[#9BA6BE] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to Experiments
            </Link>
            
            <nav className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#9BA6BE] font-medium mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <Link href="/ai-hub" className="hover:text-[#2B4EFF] transition-colors">
                AI Hub
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <Link href="/ai-hub/experiences" className="hover:text-[#2B4EFF] transition-colors">
                Experiments
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <span className="text-[#172033] dark:text-[#F5F6FA] truncate font-semibold">{exp.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-block px-3 py-1 rounded-full font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-white/80 dark:border-[#2E3952] text-[#6D4AFF] dark:text-[#957BFF] bg-white/60 dark:bg-[#1D2538]">
                {exp.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#4C566E] dark:text-[#9BA6BE]">
                <Calendar className="w-3 h-3" /> {exp.date}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#4C566E] dark:text-[#9BA6BE]">
                <Clock className="w-3 h-3" /> {exp.readTime}
              </span>
            </div>
            
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-5 leading-[1.14]">
              {exp.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.68]">
              {exp.description}
            </p>
          </div>
        </section>

        {/* Editorial Content Panel */}
        <article className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto space-y-10">
            
            <section>
              <p className="text-lg leading-[1.75] text-[#161822] dark:text-[#F5F6FA] font-normal">
                {content.introduction}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3 flex items-center gap-2.5">
                <Lightbulb className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" /> Why I Tried It
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#161822]/90 dark:text-[#F5F6FA]/90">
                {content.whyITriedIt}
              </p>
            </section>

            <section className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
              <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3 flex items-center gap-2.5">
                <Wrench className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" /> What I Built &amp; Tested
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#161822]/90 dark:text-[#F5F6FA]/90 mb-6">
                {content.whatIBuiltTested}
              </p>
              
              <div className="pt-5 border-t border-[#DFE3EE] dark:border-[#252A3B]">
                <h3 className="font-heading text-xs font-semibold text-[#5E6270] dark:text-[#9BA1B4] uppercase tracking-[0.08em] mb-3">
                  Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {content.toolsUsed.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-[#F7F8FA] dark:bg-[#0E1016] text-[#161822] dark:text-[#F5F6FA] border border-[#DFE3EE] dark:border-[#252A3B]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3 flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" /> What Happened
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#161822]/90 dark:text-[#F5F6FA]/90">
                {content.whatHappened}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-6 rounded-2xl bg-[#2B4EFF]/8 border border-[#2B4EFF]/25">
                <h2 className="font-heading text-lg font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-2.5">
                  What Worked
                </h2>
                <p className="text-sm sm:text-base text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7]">
                  {content.whatWorked}
                </p>
              </section>
              <section className="p-6 rounded-2xl bg-[#6D4AFF]/8 border border-[#6D4AFF]/25">
                <h2 className="font-heading text-lg font-bold text-[#6D4AFF] dark:text-[#957BFF] mb-2.5">
                  What Didn&apos;t
                </h2>
                <p className="text-sm sm:text-base text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7]">
                  {content.whatDidnt}
                </p>
              </section>
            </div>

            <section className="p-6 sm:p-8 rounded-2xl bg-[#ECEFF5]/70 dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] border-l-4 border-l-[#2B4EFF]">
              <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3 flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" /> Lessons Learned
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#161822] dark:text-[#F5F6FA]">
                {content.lessonsLearned}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3 flex items-center gap-2.5">
                <Rocket className="w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]" /> What&apos;s Next
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#161822]/90 dark:text-[#F5F6FA]/90">
                {content.whatsNext}
              </p>
            </section>

          </div>
        </article>

        {/* CTA */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] py-12 px-6 text-center shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-2">
              Applied Workflows
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172033] dark:text-[#F5F6FA] mb-4">
              Explore AI Guides &amp; Tutorials
            </h2>
            <p className="text-base text-[#3F4A61] dark:text-[#A9B3C9] mb-7 max-w-xl mx-auto">
              Step-by-step guides and practical workflows for using modern AI.
            </p>
            <Link
              href="/ai-hub/guides"
              className="inline-flex px-6 py-3 rounded-full bg-[#172033] dark:bg-[#F5F6FA] text-white dark:text-[#172033] font-heading text-sm font-semibold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors"
            >
              Browse AI Guides &rarr;
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
