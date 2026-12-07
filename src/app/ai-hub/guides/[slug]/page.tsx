import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { ChevronRight, ChevronLeft, Clock } from "lucide-react";
import { guides } from "@/data/guides";
import { siteConfig } from "@/lib/siteConfig";
import { Metadata } from "next";

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find(g => g.slug === slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/ai-hub/guides/${guide.slug}`,
    type: "article",
    publishedTime: "2026-10-01",
    authors: [siteConfig.name],
  });
}

const GuideContent = ({ slug }: { slug: string }) => {
  const baseClasses = "[&>h2]:font-heading [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-[#161822] dark:[&>h2]:text-[#F5F6FA] [&>h2]:mt-10 [&>h2]:mb-4 [&>p]:text-[#161822]/90 dark:[&>p]:text-[#F5F6FA]/90 [&>p]:leading-[1.75] [&>p]:mb-6 [&>p]:text-base sm:[&>p]:text-[17px] [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-3 [&>ul>li]:text-[#161822]/90 dark:[&>ul>li]:text-[#F5F6FA]/90 [&>ul>li]:text-base sm:[&>ul>li]:text-[17px] [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-3 [&>ol>li]:text-[#161822]/90 dark:[&>ol>li]:text-[#F5F6FA]/90 [&>ol>li]:text-base sm:[&>ol>li]:text-[17px] [&>strong]:font-semibold [&>strong]:text-[#161822] dark:[&>strong]:text-[#F5F6FA]";

  switch (slug) {
    case "ai-for-beginners":
      return (
        <div className={baseClasses}>
          <h2>What is AI?</h2>
          <p>Artificial Intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence. This includes understanding language, recognizing patterns, solving problems, and learning from experience.</p>
          
          <h2>What is Generative AI?</h2>
          <p>Generative AI is a specific branch of AI focused on creating new content. Instead of just analyzing existing data, it can generate original text, images, code, audio, and video based on your instructions (called prompts).</p>
          
          <h2>What are AI chatbots?</h2>
          <p>AI chatbots (like ChatGPT, Claude, and Gemini) are interfaces built on Large Language Models (LLMs). They are designed to understand natural conversational language, allowing you to ask questions, brainstorm, and generate text simply by chatting with them.</p>
          
          <h2>What are AI image generators?</h2>
          <p>AI image generators (like Midjourney, DALL-E, and Leonardo) take textual descriptions and turn them into visual graphics. They understand visual concepts, styles, lighting, and composition, allowing anyone to create high-quality artwork or photos.</p>
          
          <h2>What are AI coding tools?</h2>
          <p>AI coding tools (like Cursor, GitHub Copilot) act as intelligent programming assistants. They can autocomplete code, explain complex algorithms, find bugs, and even write entire functions based on plain English instructions.</p>
          
          <h2>Where beginners can start</h2>
          <div className="bg-[#ECEFF5] dark:bg-[#1D2130] p-6 sm:p-8 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] my-8">
            <h3 className="text-[#161822] dark:text-[#F5F6FA] font-heading font-bold text-xl mb-4">Quick Start Checklist</h3>
            <ul className="mb-0 [&>li]:text-[#161822]/90 dark:[&>li]:text-[#F5F6FA]/90">
              <li><strong>Play around:</strong> Open a free tool like ChatGPT and try asking it to explain a complex topic simply.</li>
              <li><strong>Be specific:</strong> Don't just say "write an email". Say "write a polite, 3-sentence email to my boss asking for next Friday off."</li>
              <li><strong>Iterate:</strong> If the first answer isn't perfect, tell the AI what to fix. Treat it like a collaborative conversation.</li>
            </ul>
          </div>
          
          <h2>Responsible AI usage</h2>
          <p>While AI is powerful, it's not perfect. It can occasionally hallucinate (make things up confidently) or exhibit bias based on its training data. Always review AI-generated content critically, verify facts, and avoid sharing sensitive personal or company information.</p>
        </div>
      );
    
    case "prompt-engineering":
      return (
        <div className={baseClasses}>
          <h2>What is a prompt?</h2>
          <p>A prompt is the instruction or question you give to an AI. It's how you communicate your intent. The quality of the AI's output is directly proportional to the quality of your prompt.</p>
          
          <h2>Why prompts matter</h2>
          <p>AI models are incredibly knowledgeable but lack context about <em>you</em> and exactly what you want. A good prompt bridges that gap, providing the boundaries, context, and format necessary for the AI to succeed.</p>
          
          <h2>A Reusable Prompt Framework</h2>
          <p>To get the best results consistently, try using the <strong>R.C.T.C.F</strong> framework:</p>
          
          <ul>
            <li><strong>Role:</strong> Who should the AI act as? (e.g., "Act as a senior copywriter...")</li>
            <li><strong>Context:</strong> What is the background? (e.g., "...we are launching a new eco-friendly water bottle...")</li>
            <li><strong>Task:</strong> What exactly do you need? (e.g., "...write 3 Instagram captions...")</li>
            <li><strong>Constraints:</strong> What are the rules? (e.g., "...under 50 words each, no hashtags...")</li>
            <li><strong>Output Format:</strong> How should it be presented? (e.g., "...formatted as a bulleted list.")</li>
          </ul>

          <h2>Bad prompt vs Better prompt</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
            <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-[4px] border border-red-100 dark:border-red-500/20">
              <h3 className="text-red-800 dark:text-red-400 font-bold text-lg mb-3">Bad Prompt</h3>
              <p className="text-red-900 dark:text-red-200 italic mb-0">"Write a post about productivity."</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/10 p-6 rounded-[4px] border border-green-100 dark:border-green-500/20">
              <h3 className="text-green-800 dark:text-green-400 font-bold text-lg mb-3">Better Prompt</h3>
              <p className="text-green-900 dark:text-green-200 italic mb-0">"Act as a time-management expert. Write a short LinkedIn post (under 150 words) sharing 3 practical tips for avoiding afternoon burnout. Use an encouraging tone."</p>
            </div>
          </div>
        </div>
      );
      
    case "ai-content-creation":
      return (
        <div className={baseClasses}>
          <h2>The AI Content Workflow</h2>
          <p>Creating content with AI isn't about pushing a button and walking away. It's about augmenting your own creativity at every stage of the process.</p>
          
          <h2>Idea generation</h2>
          <p>Staring at a blank page is the hardest part. Use AI as a brainstorming partner. Ask it for "10 unconventional blog post angles about sustainable fashion" to kickstart your thinking.</p>
          
          <h2>Research</h2>
          <p>AI tools can help you summarize long reports, pull key statistics, and understand complex topics quickly. Always verify factual claims against primary sources.</p>
          
          <h2>Drafting</h2>
          <p>Once you have an outline, AI can help you draft sections rapidly. Don't worry about perfection here; focus on getting words on the page that you can sculpt later.</p>
          
          <h2>Editing & SEO optimization</h2>
          <p>Paste your draft into an AI and ask it to:</p>
          <ul>
            <li>Improve the flow and transition between paragraphs.</li>
            <li>Suggest a more compelling opening hook.</li>
            <li>Incorporate specific SEO keywords naturally.</li>
            <li>Check for passive voice and wordiness.</li>
          </ul>
          
          <h2>Social media content</h2>
          <p>Once your core piece of content (like a blog post) is finished, ask the AI to repurpose it into 5 tweets, a LinkedIn post, and an Instagram caption, maintaining the core message but adapting to the format of each platform.</p>
          
          <div className="bg-amber-50 dark:bg-amber-900/10 p-6 sm:p-8 rounded-[4px] border border-amber-100 dark:border-amber-500/20 my-8">
            <h3 className="text-amber-900 dark:text-amber-300 font-bold text-xl mb-3">Crucial Step: Human Review</h3>
            <p className="text-amber-900 dark:text-amber-200 mb-0">Never publish raw AI output. AI lacks your unique voice, lived experiences, and nuanced judgment. Edit heavily, inject your personality, and ensure the content truly serves your audience.</p>
          </div>
        </div>
      );

    case "ai-for-freelancers":
      return (
        <div className={baseClasses}>
          <h2>How AI changes freelancing</h2>
          <p>For freelancers, time is literally money. AI allows you to operate like a mini-agency, drastically reducing the time spent on administrative and repetitive tasks so you can focus on billable client work.</p>
          
          <h2>Client communication & Proposals</h2>
          <p>AI can help you draft professional responses to difficult client emails or create the first draft of a project proposal. Feed the AI the client's brief and ask it to generate a structured proposal outline including timeline and deliverables.</p>
          
          <h2>Research & Idea Generation</h2>
          <p>Whether you're a designer researching industry trends or a writer looking for fresh angles, AI can compile initial research in seconds, giving you a massive head start.</p>
          
          <h2>Content creation</h2>
          <p>Use AI to draft your own marketing materials, portfolio case studies, and social media updates to keep your freelance brand active even when you're busy with client work.</p>
          
          <h2>Productivity & Repetitive tasks</h2>
          <p>Many freelancers use AI to automate meeting summaries, categorize expenses, or generate boilerplate code. Identifying what <em>not</em> to do manually is the first step to scaling your income.</p>
          
          <h2>AI workflow examples</h2>
          <ul>
            <li><strong>The Onboarding Workflow:</strong> Use AI to instantly generate customized welcome packets or intake questionnaires based on the client's industry.</li>
            <li><strong>The Ideation Workflow:</strong> Start every new project with a 5-minute AI brainstorming session to explore 20 different approaches before committing to one.</li>
          </ul>
          
          <div className="bg-blue-50 dark:bg-blue-900/10 p-6 sm:p-8 rounded-[4px] border border-blue-100 dark:border-blue-500/20 my-8">
            <h3 className="text-blue-900 dark:text-blue-300 font-bold text-xl mb-3">Human Review is Non-Negotiable</h3>
            <p className="text-blue-900 dark:text-blue-200 mb-0">Your clients are paying for your expertise and judgment, not raw AI generation. AI is your assistant; you are the creative director. Always review, refine, and put your stamp on the final deliverable.</p>
          </div>
        </div>
      );

    case "ai-for-students":
      return (
        <div className={baseClasses}>
          <h2>Your Personal Tutor</h2>
          <p>When used correctly, AI is the ultimate personalized learning tool. It can adapt to your learning speed, explain things in different ways, and provide instant feedback.</p>
          
          <h2>Understanding difficult concepts</h2>
          <p>If you're struggling with a textbook chapter, try this prompt: <em>"Explain [concept] as if I'm a high schooler. Use a real-world analogy involving sports."</em> AI excels at breaking down dense academic jargon into digestible ideas.</p>
          
          <h2>Summarizing notes & Study planning</h2>
          <p>Paste your disorganized lecture notes into an AI and ask it to format them into a structured outline or create flashcard questions. You can also ask AI to generate a realistic study schedule leading up to your exam dates.</p>
          
          <h2>Brainstorming & Research assistance</h2>
          <p>When writing an essay, use AI to brainstorm thesis statements or suggest counter-arguments you might have missed. AI can also help you understand the core arguments of complex academic papers before you dive into reading them fully.</p>
          
          <h2>Coding practice</h2>
          <p>For computer science students, AI is invaluable. Don't ask it to write the code for you—ask it to find the bug in your code, or explain why a specific algorithm is more efficient than another.</p>
          
          <div className="bg-rose-50 dark:bg-rose-900/10 p-6 sm:p-8 rounded-[4px] border border-rose-100 dark:border-rose-500/20 my-8">
            <h3 className="text-rose-900 dark:text-rose-300 font-bold text-xl mb-3">Responsible Academic Use</h3>
            <p className="text-rose-900 dark:text-rose-200 mb-0">Do not use AI to write your essays or take your tests. Not only is this academic misconduct that can get you expelled, but it robs you of the actual learning process. Use AI to understand the material, not to bypass the work.</p>
          </div>
        </div>
      );

    case "ai-workflows":
      return (
        <div className={baseClasses}>
          <h2>What is an AI workflow?</h2>
          <p>An AI workflow is a structured, repeatable sequence of steps where AI tools handle specific parts of a process. Instead of treating AI as a magical "do everything" button, a workflow breaks a large task into smaller, manageable interactions.</p>
          
          <h2>1. Identify repetitive tasks</h2>
          <p>Look at your daily or weekly routines. Do you spend hours summarizing meeting notes? Formatting data? Brainstorming weekly newsletter topics? These are prime candidates for an AI workflow.</p>
          
          <h2>2. Choose tools</h2>
          <p>Select the right tool for the job. Use an LLM (like Claude or ChatGPT) for text processing, an image generator (like Midjourney) for visuals, and automation tools (like Zapier) to connect them if necessary.</p>
          
          <h2>3. Connect steps & Test the workflow</h2>
          <p>Run through the process manually first. Build specific, reusable prompts for each step. Test the output. Where does the AI fail? Adjust your prompts to add more constraints or context.</p>
          
          <h2>4. Improve results</h2>
          <p>Treat your workflow as a living process. As AI models improve and you learn better prompting techniques, continually update your prompts to yield higher quality results with less human intervention.</p>
          
          <div className="bg-purple-50 dark:bg-purple-900/10 p-6 sm:p-8 rounded-[4px] border border-purple-100 dark:border-purple-500/20 my-8">
            <h3 className="text-purple-900 dark:text-purple-300 font-bold text-xl mb-4">Example: Content Creation Workflow</h3>
            <ol className="mb-0 [&>li]:text-purple-900 dark:[&>li]:text-purple-200">
              <li><strong>Step 1 (Idea):</strong> Prompt AI for 5 blog post angles based on industry news.</li>
              <li><strong>Step 2 (Outline):</strong> Select one angle and prompt AI to generate a detailed H2/H3 outline.</li>
              <li><strong>Step 3 (Drafting):</strong> Human writes the core draft using the outline.</li>
              <li><strong>Step 4 (Polish):</strong> Prompt AI to edit the draft for clarity and suggest a click-worthy title.</li>
              <li><strong>Step 5 (Repurpose):</strong> Prompt AI to turn the final article into a Twitter thread.</li>
            </ol>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default async function GuideArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find(g => g.slug === slug);
  
  if (!guide) {
    notFound();
  }

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
      { name: "AI Guides", url: "/ai-hub/guides" },
      { name: guide.title, url: `/ai-hub/guides/${guide.slug}` },
    ],
    siteConfig.url
  );

  const articleSchema = buildArticleSchema({
    title: guide.title,
    description: guide.description,
    url: `${siteConfig.url}/ai-hub/guides/${guide.slug}`,
    publishedAt: "2026-10-01",
    authorName: siteConfig.name,
    category: guide.category,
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
            <Link href="/ai-hub/guides" className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#4C566E] hover:text-[#2B4EFF] dark:text-[#9BA6BE] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to AI Guides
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
              <Link href="/ai-hub/guides" className="hover:text-[#2B4EFF] transition-colors">
                AI Guides
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#6B768E]" />
              <span className="text-[#172033] dark:text-[#F5F6FA] truncate font-semibold">{guide.title}</span>
            </nav>

            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block px-3 py-1 rounded-full font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-white/80 dark:border-[#2E3952] text-[#2B4EFF] dark:text-[#5D7BFF] bg-white/60 dark:bg-[#1D2538]">
                {guide.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#4C566E] dark:text-[#9BA6BE]">
                <Clock className="w-3 h-3" /> {guide.readTime}
              </span>
            </div>
            
            <h1 className="font-heading text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-5 leading-[1.14]">
              {guide.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.68]">
              {guide.description}
            </p>
          </div>
        </section>

        {/* Article Content Panel */}
        <article className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto">
            <GuideContent slug={guide.slug} />
          </div>
        </article>

        <TopicClusterLinks
          currentPath={`/ai-hub/guides/${guide.slug}`}
          clusterIds={["ai-tools", "advanced-ai"]}
        />

        {/* CTA */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] py-12 px-6 text-center shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-4xl mx-auto">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-2">
              Curated Directory
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172033] dark:text-[#F5F6FA] mb-4">
              Discover AI Tools
            </h2>
            <p className="text-base text-[#3F4A61] dark:text-[#A9B3C9] mb-7 max-w-xl mx-auto">
              Explore curated AI tools for writing, research, design, and development.
            </p>
            <Link
              href="/ai-hub/tools"
              className="inline-flex px-6 py-3 rounded-full bg-[#172033] dark:bg-[#F5F6FA] text-white dark:text-[#172033] font-heading text-sm font-semibold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors"
            >
              Explore Directory &rarr;
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
