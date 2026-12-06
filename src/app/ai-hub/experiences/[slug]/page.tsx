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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1">
        
        {/* Navigation & Breadcrumb */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <Link href="/ai-hub/experiences" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#5E5B54] hover:text-[#C87550] dark:text-[#B5B1A8] transition-colors mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to Experiments
          </Link>
          
          <nav className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#5E5B54] dark:text-[#B5B1A8] font-medium mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#C87550] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <Link href="/ai-hub" className="hover:text-[#C87550] transition-colors">
              AI Hub
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <Link href="/ai-hub/experiences" className="hover:text-[#C87550] transition-colors">
              Experiments
            </Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#77746D]" />
            <span className="text-[#252522] dark:text-[#F2EFE9] truncate font-semibold">{exp.title}</span>
          </nav>

          {/* Article Header */}
          <div className="mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924] pb-10">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-block px-2.5 py-0.5 rounded-[3px] font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-[#E7E3DB] dark:border-[#2B2924] text-[#C87550] bg-[#EEEAE2] dark:bg-[#24221E]">
                {exp.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                <Calendar className="w-3 h-3" /> {exp.date}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                <Clock className="w-3 h-3" /> {exp.readTime}
              </span>
            </div>
            
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] mb-5 leading-[1.14]">
              {exp.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68]">
              {exp.description}
            </p>
          </div>

          {/* Editorial Content */}
          <article className="pb-16 space-y-10">
            
            <section>
              <p className="text-lg leading-[1.75] text-[#252522] dark:text-[#F2EFE9] font-normal">
                {content.introduction}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3 flex items-center gap-2.5">
                <Lightbulb className="w-5 h-5 text-[#C87550]" /> Why I Tried It
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522]/90 dark:text-[#F2EFE9]/90">
                {content.whyITriedIt}
              </p>
            </section>

            <section className="p-6 sm:p-8 rounded-[4px] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
              <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3 flex items-center gap-2.5">
                <Wrench className="w-5 h-5 text-[#C87550]" /> What I Built &amp; Tested
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522]/90 dark:text-[#F2EFE9]/90 mb-6">
                {content.whatIBuiltTested}
              </p>
              
              <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2B2924]">
                <h3 className="font-heading text-xs font-semibold text-[#5E5B54] dark:text-[#B5B1A8] uppercase tracking-[0.08em] mb-3">
                  Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {content.toolsUsed.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-[3px] text-xs font-medium bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] border border-[#E7E3DB] dark:border-[#2B2924]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3 flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-[#C87550]" /> What Happened
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522]/90 dark:text-[#F2EFE9]/90">
                {content.whatHappened}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-6 rounded-[4px] bg-[#4E6B5C]/10 border border-[#4E6B5C]/25">
                <h2 className="font-heading text-lg font-bold text-[#3C5649] dark:text-[#8BB19C] mb-2.5">
                  What Worked
                </h2>
                <p className="text-sm sm:text-base text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-[1.7]">
                  {content.whatWorked}
                </p>
              </section>
              <section className="p-6 rounded-[4px] bg-[#C87550]/10 border border-[#C87550]/30">
                <h2 className="font-heading text-lg font-bold text-[#9C5231] dark:text-[#E29A79] mb-2.5">
                  What Didn&apos;t
                </h2>
                <p className="text-sm sm:text-base text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-[1.7]">
                  {content.whatDidnt}
                </p>
              </section>
            </div>

            <section className="p-6 sm:p-8 rounded-[4px] bg-[#EEEAE2]/70 dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] border-l-2 border-l-[#C87550]">
              <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3 flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#C87550]" /> Lessons Learned
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522] dark:text-[#F2EFE9]">
                {content.lessonsLearned}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3 flex items-center gap-2.5">
                <Rocket className="w-5 h-5 text-[#C87550]" /> What&apos;s Next
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522]/90 dark:text-[#F2EFE9]/90">
                {content.whatsNext}
              </p>
            </section>

          </article>
        </div>

        {/* CTA */}
        <section className="py-16 bg-[#EEEAE2]/65 dark:bg-[#1B1A17] border-y border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
              Applied Workflows
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-4">
              Explore AI Guides &amp; Tutorials
            </h2>
            <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] mb-7 max-w-xl mx-auto">
              Step-by-step guides and practical workflows for using modern AI.
            </p>
            <Link
              href="/ai-hub/guides"
              className="inline-flex px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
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
