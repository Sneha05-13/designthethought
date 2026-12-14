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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1 w-full">
        
        {/* Experiment Header */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
            <Link href="/ai-hub/experiences" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#687A89] hover:text-[#527D9D] dark:text-[#9BB0C2] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to Experiments
            </Link>
            
            <nav className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] font-medium mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <Link href="/ai-hub" className="hover:text-[#527D9D] transition-colors">
                AI Hub
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <Link href="/ai-hub/experiences" className="hover:text-[#527D9D] transition-colors">
                Experiments
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <span className="text-[#283D50] dark:text-[#EAF2F8] truncate font-semibold">{exp.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-block px-2.5 py-0.5 rounded-[4px] font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] bg-[#E5F1FA] dark:bg-[#172837]">
                {exp.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#687A89] dark:text-[#9BB0C2]">
                <Calendar className="w-3 h-3" /> {exp.date}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#687A89] dark:text-[#9BB0C2]">
                <Clock className="w-3 h-3" /> {exp.readTime}
              </span>
            </div>
            
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-5 leading-[1.14]">
              {exp.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#687A89] dark:text-[#9BB0C2] leading-[1.68]">
              {exp.description}
            </p>
          </div>
        </section>

        {/* Editorial Content Panel */}
        <article className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
            
            <section>
              <p className="text-lg leading-[1.75] text-[#283D50] dark:text-[#EAF2F8] font-normal">
                {content.introduction}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3 flex items-center gap-2.5">
                <Lightbulb className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" /> Why I Tried It
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#283D50]/90 dark:text-[#EAF2F8]/90">
                {content.whyITriedIt}
              </p>
            </section>

            <section className="p-6 sm:p-8 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A]">
              <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3 flex items-center gap-2.5">
                <Wrench className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" /> What I Built &amp; Tested
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#283D50]/90 dark:text-[#EAF2F8]/90 mb-6">
                {content.whatIBuiltTested}
              </p>
              
              <div className="pt-5 border-t border-[#DCE8F1] dark:border-[#24384A]">
                <h3 className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2] uppercase tracking-[0.08em] mb-3">
                  Tools Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {content.toolsUsed.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-[4px] text-xs font-medium bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] border border-[#DCE8F1] dark:border-[#24384A]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3 flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" /> What Happened
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#283D50]/90 dark:text-[#EAF2F8]/90">
                {content.whatHappened}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-6 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-lg font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2.5">
                  What Worked
                </h2>
                <p className="text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.7]">
                  {content.whatWorked}
                </p>
              </section>
              <section className="p-6 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2.5">
                  What Didn&apos;t
                </h2>
                <p className="text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.7]">
                  {content.whatDidnt}
                </p>
              </section>
            </div>

            <section className="p-6 sm:p-8 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] border-l-4 border-l-[#527D9D]">
              <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3 flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" /> Lessons Learned
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#283D50] dark:text-[#EAF2F8]">
                {content.lessonsLearned}
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3 flex items-center gap-2.5">
                <Rocket className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" /> What&apos;s Next
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#283D50]/90 dark:text-[#EAF2F8]/90">
                {content.whatsNext}
              </p>
            </section>

          </div>
        </article>

        {/* CTA */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-14 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
              Applied Workflows
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
              Explore AI Guides &amp; Tutorials
            </h2>
            <p className="text-base text-[#687A89] dark:text-[#9BB0C2] mb-7 max-w-xl mx-auto">
              Step-by-step guides and practical workflows for using modern AI.
            </p>
            <Link
              href="/ai-hub/guides"
              className="inline-flex px-6 py-3 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-sm font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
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
