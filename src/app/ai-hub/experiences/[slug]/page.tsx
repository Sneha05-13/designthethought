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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#111827] dark:text-[#F9FAFB] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1">
        
        {/* Navigation & Breadcrumb */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <Link href="/ai-hub/experiences" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors mb-6">
            <ChevronLeft className="w-4 h-4" /> Back to Experiences
          </Link>
          
          <nav className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 font-medium mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#C87550] dark:hover:text-indigo-400 transition-colors">
              Design The Thought
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
            <Link href="/ai-hub" className="hover:text-[#C87550] dark:hover:text-indigo-400 transition-colors">
              AI Hub
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
            <Link href="/ai-hub/experiences" className="hover:text-[#C87550] dark:hover:text-indigo-400 transition-colors">
              AI Experiences
            </Link>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
            <span className="text-gray-900 dark:text-white truncate font-semibold">{exp.title}</span>
          </nav>

          {/* Article Header */}
          <div className="mb-10 border-b border-[#E7E3DB] dark:border-white/10 pb-10">
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold border border-[#E7E3DB] dark:border-indigo-500/20 text-[#C87550] dark:text-[#D88A66] bg-[#EEEAE2] dark:bg-[#EEEAE2]0/10">
                {exp.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md">
                <Calendar className="w-3 h-3" /> {exp.date}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md">
                <Clock className="w-3 h-3" /> {exp.readTime}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-white mb-6 leading-tight">
              {exp.title}
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              {exp.description}
            </p>
          </div>

          {/* Editorial Content */}
          <article className="pb-16 space-y-12">
            
            <section>
              <p className="text-xl leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
                {content.introduction}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-yellow-500" /> Why I Tried It
              </h2>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {content.whyITriedIt}
              </p>
            </section>

            <section className="p-8 rounded-[4px] bg-white dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-white/10 shadow-sm">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <Wrench className="w-6 h-6 text-indigo-500" /> What I Built & Tested
              </h2>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 mb-6">
                {content.whatIBuiltTested}
              </p>
              
              <div className="pt-6 border-t border-[#E7E3DB] dark:border-white/10">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-3">Tools Used</h3>
                <div className="flex flex-wrap gap-2">
                  {content.toolsUsed.map((tool, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-sm font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-[#E7E3DB] dark:border-zinc-700">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-500" /> What Happened
              </h2>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {content.whatHappened}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-6 rounded-[4px] bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-500/20">
                <h2 className="text-xl font-bold text-green-900 dark:text-green-400 mb-3 flex items-center gap-2">
                  What Worked
                </h2>
                <p className="text-green-900 dark:text-green-200 leading-relaxed">
                  {content.whatWorked}
                </p>
              </section>
              <section className="p-6 rounded-[4px] bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-500/20">
                <h2 className="text-xl font-bold text-red-900 dark:text-red-400 mb-3 flex items-center gap-2">
                  What Didn't
                </h2>
                <p className="text-red-900 dark:text-red-200 leading-relaxed">
                  {content.whatDidnt}
                </p>
              </section>
            </div>

            <section className="relative p-8 rounded-[4px] bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-[#E7E3DB] dark:border-indigo-500/20">
              <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-300 mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-indigo-500" /> Lessons Learned
              </h2>
              <p className="text-lg leading-relaxed text-indigo-900 dark:text-indigo-200">
                {content.lessonsLearned}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <Rocket className="w-6 h-6 text-purple-500" /> What's Next
              </h2>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {content.whatsNext}
              </p>
            </section>

          </article>
        </div>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border-y border-[#E7E3DB]/50 dark:border-white/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">Explore AI Guides &amp; Tutorials</h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
              Step-by-step guides and practical workflows for using modern AI.
            </p>
            <Link href="/ai-hub/guides" className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg transition-all">
              Browse AI Guides
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
