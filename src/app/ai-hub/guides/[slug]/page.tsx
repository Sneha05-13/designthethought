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
  const guide = guides.find((g) => g.slug === slug);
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
  const baseClasses =
    "[&>h2]:font-heading [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-[#283D50] dark:[&>h2]:text-[#EAF2F8] [&>h2]:mt-10 [&>h2]:mb-4 [&>p]:text-[#283D50]/90 dark:[&>p]:text-[#EAF2F8]/90 [&>p]:leading-[1.75] [&>p]:mb-5 [&>p]:text-base sm:[&>p]:text-[17px] [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2.5 [&>ul>li]:text-[#283D50]/90 dark:[&>ul>li]:text-[#EAF2F8]/90 [&>ul>li]:text-base sm:[&>ul>li]:text-[17px] [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-2.5 [&>ol>li]:text-[#283D50]/90 dark:[&>ol>li]:text-[#EAF2F8]/90 [&>ol>li]:text-base sm:[&>ol>li]:text-[17px] [&>strong]:font-semibold";

  switch (slug) {
    case "ai-for-beginners":
      return (
        <div className={baseClasses}>
          <h2>What Is Artificial Intelligence vs. Generative AI?</h2>
          <p>
            Artificial Intelligence (AI) is the broad field of software designed to recognize
            patterns, classify inputs, and assist with tasks that traditionally required human
            judgment—such as translating speech, filtering spam, or ranking search results.
          </p>
          <p>
            <strong>Generative AI</strong> is the newer branch built to produce fresh outputs—text,
            code, images, audio, or structured outlines—from plain-language instructions called{" "}
            <em>prompts</em>. Instead of looking up one canned reply in a database, generative
            models predict coherent responses one token or pixel region at a time. For a deeper
            conceptual look, see{" "}
            <Link
              href="/ai-hub/basics/what-is-artificial-intelligence"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              What Is Artificial Intelligence?
            </Link>
            .
          </p>

          <h2>Four Everyday AI Categories Worth Knowing</h2>
          <div className="my-6 overflow-x-auto rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A]">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-[#EAF3FA] dark:bg-[#13222F] text-[#283D50] dark:text-[#EAF2F8] font-heading">
                <tr>
                  <th className="p-3.5 border-b border-[#DCE8F1] dark:border-[#24384A]">Category</th>
                  <th className="p-3.5 border-b border-[#DCE8F1] dark:border-[#24384A]">Common Examples</th>
                  <th className="p-3.5 border-b border-[#DCE8F1] dark:border-[#24384A]">Best First Task</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE8F1] dark:divide-[#24384A] text-[#283D50]/90 dark:text-[#EAF2F8]/90">
                <tr>
                  <td className="p-3.5 font-semibold">Conversational Chatbots</td>
                  <td className="p-3.5">ChatGPT, Claude, Gemini</td>
                  <td className="p-3.5">Summarizing long notes, rewriting drafts, brainstorming options</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">AI Answer Engines</td>
                  <td className="p-3.5">Perplexity, search-grounded chat</td>
                  <td className="p-3.5">Quick background lookups with clickable source citations</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Visual &amp; Slide Tools</td>
                  <td className="p-3.5">Canva Magic Studio, Gamma, Leonardo AI</td>
                  <td className="p-3.5">Background cleanup, layout resizing, rough slide outlines</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Developer Assistants</td>
                  <td className="p-3.5">Cursor, GitHub Copilot</td>
                  <td className="p-3.5">Explaining unfamiliar error messages and scaffolding tests</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Three Starter Prompts You Can Try Today</h2>
          <p>
            Beginners get better results immediately when replacing one-line requests with a clear
            goal, audience, and format:
          </p>
          <ul>
            <li>
              <strong>Explain a tough concept:</strong> &ldquo;Explain how DNS resolves a website
              domain in 5 short steps using a neighborhood phonebook analogy. Avoid unexplained
              acronyms.&rdquo;
            </li>
            <li>
              <strong>Turn messy notes into action items:</strong> &ldquo;Read the meeting notes below
              and group them into Decisions Made, Open Questions, and Next Steps.&rdquo;
            </li>
            <li>
              <strong>Refine rough writing without changing facts:</strong> &ldquo;Shorten this
              paragraph by 30% for clarity while keeping every date and number intact.&rdquo;
            </li>
          </ul>

          <h2>Important Limitations &amp; Safety Rules</h2>
          <div className="bg-[#EAF3FA] dark:bg-[#13222F] p-6 sm:p-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] my-6">
            <h3 className="text-[#283D50] dark:text-[#EAF2F8] font-heading font-bold text-lg mb-3">
              What AI Still Gets Wrong
            </h3>
            <ul className="mb-0 space-y-2 text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 list-disc pl-5">
              <li>
                <strong>Hallucinations:</strong> Models generate plausible text, not guaranteed truth.
                Always verify statistics, legal terms, medical facts, and software API names directly.
              </li>
              <li>
                <strong>Private Data Risk:</strong> Avoid pasting passwords, financial records, client
                contracts, or confidential files unless you have confirmed non-training enterprise privacy settings.
              </li>
              <li>
                <strong>Stale Knowledge:</strong> Without live web search enabled, models cannot reliably
                know pricing or software changes released after their training cutoff.
              </li>
            </ul>
          </div>
          <p>
            Continue into{" "}
            <Link
              href="/ai-hub/basics/what-is-generative-ai"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              What Is Generative AI?
            </Link>{" "}
            or browse the{" "}
            <Link
              href="/ai-hub/tools"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              AI Tools Directory
            </Link>
            .
          </p>
        </div>
      );

    case "prompt-engineering":
      return (
        <div className={baseClasses}>
          <h2>What a Prompt Actually Controls</h2>
          <p>
            A prompt is not a magic keyword—it is specification design in plain English. Because a
            language model predicts probable continuations based on your input, vague prompts force
            the model to guess your audience, length, tone, and formatting rules.
          </p>

          <h2>A Five-Part Prompt Structure (R.C.T.C.F.)</h2>
          <ul>
            <li>
              <strong>Role:</strong> Frame the perspective needed (&ldquo;Act as an editor helping a
              first-time technical writer...&rdquo;).
            </li>
            <li>
              <strong>Context:</strong> Provide background facts, audience skill level, or product details.
            </li>
            <li>
              <strong>Task:</strong> State the concrete action (summarize, compare, critique, extract JSON).
            </li>
            <li>
              <strong>Constraints:</strong> Define boundaries (&ldquo;Under 160 words, active voice,
              no buzzwords, say &apos;unknown&apos; if missing from the source text&rdquo;).
            </li>
            <li>
              <strong>Format:</strong> Specify exact structure (Markdown table, numbered checklist, JSON keys).
            </li>
          </ul>

          <h2>Vague vs. Well-Scoped Prompt Example</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="bg-[#F4F9FD] dark:bg-[#0F1821] p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A]">
              <h3 className="text-[#283D50] dark:text-[#EAF2F8] font-heading font-bold text-base mb-2">
                Weak Prompt (Too Open-Ended)
              </h3>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] italic mb-0">
                &ldquo;Write an announcement email for our new tool.&rdquo;
              </p>
            </div>
            <div className="bg-[#EAF3FA] dark:bg-[#13222F] p-5 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482]">
              <h3 className="text-[#283D50] dark:text-[#EAF2F8] font-heading font-bold text-base mb-2">
                Clear Prompt (Bounded &amp; Usable)
              </h3>
              <p className="text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90 italic mb-0">
                &ldquo;Write a 120-word product update email to web developers introducing our free
                browser-based JSON Formatter. Mention zero server uploads, include 3 short bullets,
                and end with one link placeholder.&rdquo;
              </p>
            </div>
          </div>

          <h2>Using Examples (Few-Shot Prompting) &amp; Iteration</h2>
          <p>
            Whenever tone or output schema matters, pasting <strong>two sample input/output pairs</strong>{" "}
            inside your prompt teaches exact formatting better than five sentences of style rules.
            On complex tasks, break work into two turns: ask for an outline first, correct anything
            off-track, then draft individual sections cleanly.
          </p>

          <h2>Common Prompting Limitations</h2>
          <p>
            Even carefully written prompts do not replace retrieval or validation. Long prompts
            can still ignore buried constraints in the middle (&ldquo;lost in the middle&rdquo; effect),
            so place strict output rules at the end and verify structured JSON responses programmatically
            with our{" "}
            <Link
              href="/developer-tools/json-validator"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              JSON Validator
            </Link>
            . Read more examples in{" "}
            <Link
              href="/articles/how-to-write-better-ai-prompts"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              How to Write Better AI Prompts
            </Link>
            .
          </p>
        </div>
      );

    case "ai-content-creation":
      return (
        <div className={baseClasses}>
          <h2>Using AI Without Producing Generic Filler</h2>
          <p>
            Publishing raw AI drafts reads uniformly repetitive: bloated introductions, vague
            adjectives, and recycled transition phrases. Treating AI as a structural assistant—while
            supplying real ideas, verifiable examples, and firm editorial editing—keeps your work
            distinctive and helpful.
          </p>

          <h2>Step-by-Step Editorial Production Flow</h2>
          <ol>
            <li>
              <strong>Angle Exploration:</strong> Ask for five distinct reader questions around a
              topic rather than generic titles (&ldquo;What beginners misunderstand about CSS Grid vs. Flexbox&rdquo;).
            </li>
            <li>
              <strong>Outline Structuring:</strong> Draft H2 headings yourself or co-design an outline
              ordered around concrete reader problems.
            </li>
            <li>
              <strong>Section Expansion From Notes:</strong> Feed your own bullet points, real URLs,
              or code snippets into the chat so the draft stays grounded in what you actually know.
            </li>
            <li>
              <strong>Tightening &amp; Plain-Language Edit:</strong> Prompt the model specifically to
              cut fluff: &ldquo;Identify repeated ideas and sentences over 25 words in this draft.&rdquo;
            </li>
            <li>
              <strong>Channel Adaptation:</strong> Turn the verified final article into concise LinkedIn
              or visual summary bullet points without changing factual scope.
            </li>
          </ol>

          <h2>Where Visual &amp; Layout AI Fits</h2>
          <p>
            For multi-ratio thumbnails, social carousels, and presentation covers, tools like Canva
            Magic Studio help speed up aspect-ratio resizing—provided you lock consistent fonts and
            palette contrast beforehand (see our{" "}
            <Link
              href="/articles/canva-magic-studio-review"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              Canva AI &amp; Magic Studio guide
            </Link>{" "}
            and{" "}
            <Link
              href="/articles/personal-branding-ui-design-systems"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              Personal Design Systems guide
            </Link>
            ).
          </p>

          <h2>Mandatory Final Checks Before Publishing</h2>
          <div className="bg-[#EAF3FA] dark:bg-[#13222F] p-6 sm:p-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] my-6">
            <h3 className="text-[#283D50] dark:text-[#EAF2F8] font-heading font-bold text-lg mb-3">
              Editorial Verification Checklist
            </h3>
            <ul className="mb-0 space-y-2 text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 list-disc pl-5">
              <li>Remove any invented statistics, study percentages, or unverified quotes.</li>
              <li>Ensure every code snippet, tool link, or menu instruction matches current reality.</li>
              <li>Check that examples reflect practical value readers cannot get from a 2-sentence generic overview.</li>
            </ul>
          </div>
        </div>
      );

    case "ai-for-freelancers":
      return (
        <div className={baseClasses}>
          <h2>Where Solo Builders &amp; Freelancers Save Genuine Time</h2>
          <p>
            Independent designers, developers, and consultants lose hours weekly on administrative
            prep: converting messy client calls into clean scopes, writing onboarding checklists, and
            explaining technical decisions in non-technical language. Used carefully, AI streamlines
            administrative friction while your professional judgment handles architecture and delivery.
          </p>

          <h2>Practical Workflows With Real Guardrails</h2>
          <ul>
            <li>
              <strong>Discovery Call Synthesis:</strong> Paste anonymized project notes and prompt:
              &ldquo;List explicit requirements, unstated assumptions, and 5 clarifying questions to
              send before quoting.&rdquo;
            </li>
            <li>
              <strong>Clean Proposal Drafting:</strong> Feed your own scope breakdown and timeline rules
              to format an unambiguous milestone summary free of vague promises.
            </li>
            <li>
              <strong>Boilerplate &amp; Edge-Case Testing:</strong> Pair coding editors with local JSON
              or SQL generators (such as our{" "}
              <Link
                href="/developer-tools/mock-json-generator"
                className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
              >
                Mock JSON Generator
              </Link>
              ) so frontend prototyping finishes faster.
            </li>
            <li>
              <strong>Client Handoff Documentation:</strong> Summarize how content fields, theme colors,
              or CMS updates work in beginner-friendly checklists clients actually read.
            </li>
          </ul>

          <h2>Confidentiality &amp; Quality Limitations</h2>
          <p>
            Never upload sensitive client API keys, unreleased product financials, personally
            identifiable customer records, or NDA documents into consumer chat plans that retain prompts
            for model training. Equally important: never ship unreviewed AI-written code, contracts,
            or tax advice to paying clients—always verify logic, accessibility, and legal accuracy
            yourself (explore{" "}
            <Link
              href="/articles/freelance-digital-toolkit"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              the Freelancer Digital Toolkit
            </Link>{" "}
            for broader business workflows).
          </p>
        </div>
      );

    case "ai-for-students":
      return (
        <div className={baseClasses}>
          <h2>Using AI as a Patient Study Partner (Not an Essay Shortcut)</h2>
          <p>
            Copy-pasting homework prompts straight into a chatbot guarantees an assignment you cannot
            explain on an exam—and risks academic integrity penalties. Used intentionally as an
            interactive tutor, however, AI helps clarify confusing textbook proofs, generate quiz
            practice, and debug stubborn compiler errors.
          </p>

          <h2>High-Leverage Study Techniques That Build Real Skill</h2>
          <ol>
            <li>
              <strong>The Socratic Tutor Prompt:</strong> &ldquo;I am learning SQL JOINs. Do not give
              me final answers. Ask me one practice question at a time, check my attempt, and hint
              if my logic is off.&rdquo;
            </li>
            <li>
              <strong>Feynman Gap-Finding:</strong> Write your own 4-sentence explanation of a topic
              (such as TCP handshakes or recursion) and ask the model to identify any missing steps or
              inaccuracies.
            </li>
            <li>
              <strong>Bug Diagnosis Over Code Generation:</strong> Paste your failing function plus the
              exact compiler error and ask: &ldquo;Explain the bug in 3 lines without rewriting my
              whole solution.&rdquo;
            </li>
            <li>
              <strong>Recall Flashcards From Lecture Notes:</strong> Turn messy lecture bullets into
              conceptual comparison questions instead of passive summaries.
            </li>
          </ol>

          <h2>Critical Limitations for Learners</h2>
          <p>
            Language models confidently fabricate academic paper citations, book page numbers, and
            non-existent library functions. Always verify primary course texts, official language docs,
            and institutional academic policies—and explore{" "}
            <Link
              href="/articles/how-is-ai-changing-education"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              How AI Is Changing Education
            </Link>{" "}
            or our structured{" "}
            <Link
              href="/learn"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              Study Library
            </Link>
            .
          </p>
        </div>
      );

    case "ai-workflows":
      return (
        <div className={baseClasses}>
          <h2>Moving From Ad-Hoc Chatting to Repeatable Workflows</h2>
          <p>
            Typing long fresh instructions into a blank chat window every single time makes outputs
            inconsistent. An <strong>AI workflow</strong> turns recurring multi-step tasks into clear
            stages with consistent inputs, verification checks, and fallback rules.
          </p>

          <h2>Four Practical Stages of an AI Workflow</h2>
          <ol>
            <li>
              <strong>Scope a Small Bottleneck:</strong> Pick one weekly task with clear inputs and
              outputs (for example summarizing support feedback themes or generating structured changelog
              drafts).
            </li>
            <li>
              <strong>Break Into Focused Sub-Steps:</strong> Single massive prompts fail more often than
              short chained steps (Step 1: Extract key facts; Step 2: Group themes; Step 3: Draft
              concise summary).
            </li>
            <li>
              <strong>Choose Deterministic Code Where Rules Are Fixed:</strong> Do not pay an LLM to
              validate JSON syntax, format CSVs, or sort timestamps when lightweight scripts or tools
              like{" "}
              <Link
                href="/developer-tools/csv-to-json"
                className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
              >
                CSV to JSON
              </Link>{" "}
              execute cleanly with zero randomness.
            </li>
            <li>
              <strong>Add a Human Review Gate:</strong> Keep final approval in human hands before any
              automated draft emails customers or writes to production databases.
            </li>
          </ol>

          <h2>Workflows vs. Autonomous AI Agents</h2>
          <p>
            Fixed workflows follow predictable developer-defined paths and usually cost far less and
            break less often than open-ended AI agents. Reserve multi-step autonomous loops only for
            variable research tasks where paths cannot be planned ahead of time—read our comparison in{" "}
            <Link
              href="/articles/building-your-first-ai-workflow"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              Building Your First AI Workflow
            </Link>{" "}
            and{" "}
            <Link
              href="/articles/should-you-build-an-ai-agent-or-workflow"
              className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
            >
              Should You Build an AI Agent or a Workflow?
            </Link>
            .
          </p>
        </div>
      );

    default:
      return null;
  }
};

export default async function GuideArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />
      <AIHubSubnav />
      <main className="flex-1 w-full">
        {/* Guide Header */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
            <Link
              href="/ai-hub/guides"
              className="inline-flex items-center gap-2 font-heading text-xs font-semibold text-[#687A89] hover:text-[#527D9D] dark:text-[#9BB0C2] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> Back to AI Guides
            </Link>

            <nav
              className="flex flex-wrap items-center font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] font-medium mb-8"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <Link href="/ai-hub" className="hover:text-[#527D9D] transition-colors">
                AI Hub
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <Link href="/ai-hub/guides" className="hover:text-[#527D9D] transition-colors">
                AI Guides
              </Link>
              <ChevronRight className="w-3.5 h-3.5 mx-2 text-[#A9CCE5]" />
              <span className="text-[#283D50] dark:text-[#EAF2F8] truncate font-semibold">
                {guide.title}
              </span>
            </nav>

            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block px-2.5 py-0.5 rounded-[4px] font-heading text-xs uppercase tracking-[0.08em] font-semibold border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] bg-[#E5F1FA] dark:bg-[#172837]">
                {guide.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#687A89] dark:text-[#9BB0C2]">
                <Clock className="w-3 h-3" /> {guide.readTime}
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-5 leading-[1.14]">
              {guide.title}
            </h1>
            <p className="text-lg sm:text-xl text-[#687A89] dark:text-[#9BB0C2] leading-[1.68]">
              {guide.description}
            </p>
          </div>
        </section>

        {/* Article Content Panel */}
        <article className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <GuideContent slug={guide.slug} />
          </div>
        </article>

        <TopicClusterLinks
          currentPath={`/ai-hub/guides/${guide.slug}`}
          clusterIds={["ai-tools", "advanced-ai"]}
        />

        {/* CTA */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-14 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
              Curated Directory
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
              Discover AI Tools
            </h2>
            <p className="text-base text-[#687A89] dark:text-[#9BB0C2] mb-7 max-w-xl mx-auto">
              Explore curated AI tools for writing, research, design, and development.
            </p>
            <Link
              href="/ai-hub/tools"
              className="inline-flex px-6 py-3 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-sm font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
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
