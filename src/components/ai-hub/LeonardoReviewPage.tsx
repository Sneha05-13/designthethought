import Link from "next/link";
import Navbar from "@/components/ai-hub/AIHubNavbar";
import Footer from "@/components/ai-hub/AIHubFooter";
import {
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Info,
  Zap,
  AlertTriangle,
  Layers,
  Palette,
  Wand2,
  Sparkles,
  Image as ImageIcon,
  Sliders,
  Video,
  Code,
  Lightbulb,
} from "lucide-react";

export default function LeonardoReviewPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />
      <main className="flex-1 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Navigation & Breadcrumb */}
          <div className="pt-4 pb-6">
            <Link
              href="/ai-hub/tools"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-8"
            >
              <ChevronLeft className="w-4 h-4" /> Back to AI Tools
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center text-sm text-slate-500 dark:text-slate-400 font-medium mb-8"
            >
              <Link
                href="/ai-hub"
                className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
              >
                AI Hub
              </Link>
              <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
              <Link
                href="/ai-hub/tools"
                className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
              >
                Tools
              </Link>
              <ChevronRight className="w-4 h-4 mx-2 text-slate-400" />
              <span className="text-slate-900 dark:text-white truncate">Leonardo AI</span>
            </nav>

            {/* HERO SECTION */}
            <div className="mb-12 border-b border-slate-200 dark:border-white/10 pb-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10">
                      AI Image Generation / Concept Art / Visual Assets
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                    Leonardo AI
                  </h1>

                  <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mb-8 leading-relaxed">
                    A generative visual platform built for creating style-consistent artwork, game
                    assets, product concepts, and controllable AI imagery through an integrated web
                    studio and developer API.
                  </p>

                  <div className="flex items-center gap-6 mb-8 flex-wrap">
                    <div className="text-slate-700 dark:text-slate-300 font-semibold text-sm sm:text-base">
                      Category: Image &amp; Visual Design
                    </div>
                    <div className="h-5 w-px bg-slate-300 dark:bg-slate-700 hidden sm:block" />
                    <div className="text-slate-700 dark:text-slate-300 font-medium text-sm sm:text-base">
                      Pricing: Freemium (Daily Free Tokens + Paid &amp; API Tiers)
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <a
                      href="https://leonardo.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading font-semibold text-sm shadow-sm shadow-blue-600/20 transition-all"
                    >
                      Visit Leonardo AI <ExternalLink className="w-4 h-4" />
                    </a>
                    <Link
                      href="/ai-hub/tools"
                      className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold transition-all text-sm"
                    >
                      Back to AI Tools
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Based on official Leonardo AI documentation and published tier details.
                      Models, token costs, and plan limits evolve over time.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-16">
            <div className="lg:col-span-2 space-y-12">
              {/* WHAT IS LEONARDO AI */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-5">
                  What Does Leonardo AI Do?
                </h2>
                <div className="prose prose-zinc dark:prose-invert max-w-none text-base sm:text-lg space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p>
                    Leonardo AI is a browser-based generative media studio designed for creating,
                    refining, and styling visual assets from text prompts, reference images, and
                    live canvas sketches. While it started with a strong focus on game art and
                    concept design, the platform now serves illustrators, indie product builders,
                    marketing teams, and software developers needing repeatable visual output.
                  </p>
                  <p>
                    Unlike single-prompt chat image generators that hide model controls behind a
                    black box, Leonardo AI exposes fine-grained creative levers: model selection
                    (including its proprietary <strong>Phoenix</strong> model family), preset style{" "}
                    <strong>Elements</strong>, interactive canvas editing, upscaling, and
                    image-to-video motion tools inside one workspace.
                  </p>
                </div>
              </section>

              {/* MAIN FEATURES */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
                  Core Features &amp; Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white mb-2">
                      <Sparkles className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                      <span>Phoenix Foundation Model</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Leonardo&apos;s flagship proprietary model built for strong prompt adherence,
                      coherent composition, and cleaner embedded text rendering compared with older
                      diffusion baselines.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white mb-2">
                      <Sliders className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                      <span>Elements &amp; Style Consistency</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Stackable style and aesthetic modifiers that help maintain a consistent visual
                      direction—such as isometric game sprites, editorial illustration, or moody
                      lighting—across batches without training a custom model from scratch.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white mb-2">
                      <Wand2 className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                      <span>Realtime Canvas &amp; AI Editor</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Sketch rough shapes or block out colors and watch the AI interpret brushstrokes
                      live, then refine regions with inpainting, outpainting, background removal, and
                      transparent PNG export.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white mb-2">
                      <Video className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                      <span>Motion &amp; Production API</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Convert generated stills into short animated Motion clips and integrate image
                      generation, Elements, or upscaling directly into apps via Leonardo&apos;s
                      pay-as-you-go developer API.
                    </p>
                  </div>
                </div>
              </section>

              {/* PRACTICAL WORKFLOW */}
              <section className="bg-blue-50/60 dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#2563EB] dark:text-blue-400" />
                  <span>Practical Creative Workflow</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-5 leading-relaxed">
                  A structured workflow keeps token usage predictable and avoids random trial-and-error:
                </p>
                <ol className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-decimal pl-5">
                  <li>
                    <strong>Define style and aspect ratio first:</strong> Pick a base preset or
                    Phoenix model and set your exact output dimensions before generating batches.
                  </li>
                  <li>
                    <strong>Draft with clear subject + lighting prompts:</strong> Pair concise
                    visual descriptions with 1–2 Elements or an image reference rather than stuffing
                    dozens of conflicting style adjectives.
                  </li>
                  <li>
                    <strong>Iterate selectively on Canvas:</strong> Instead of regenerating an
                    entire scene over one awkward detail, use inpainting or Canvas Edit to fix only
                    the target area.
                  </li>
                  <li>
                    <strong>Upscale and inspect before publishing:</strong> Run final picks through
                    Leonardo&apos;s upscaler and check text, hands, edges, and brand colors manually.
                  </li>
                </ol>
              </section>

              {/* USE CASES */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-5">
                  Common Use Cases
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                  {[
                    {
                      icon: Layers,
                      title: "Game & Concept Art",
                      desc: "Character sheets, environment mood boards, props, textures, and isometric assets with consistent style presets.",
                    },
                    {
                      icon: Palette,
                      title: "Editorial & Blog Visuals",
                      desc: "Custom hero artwork, abstract metaphors, and clean transparent cutouts when stock photos feel generic.",
                    },
                    {
                      icon: ImageIcon,
                      title: "Marketing & Product Mockups",
                      desc: "Rapidly exploring campaign backdrops, packaging concepts, and social visuals before committing studio time.",
                    },
                    {
                      icon: Code,
                      title: "Automated App Pipelines",
                      desc: "Generating avatars, stylized illustrations, or dynamic media inside web and mobile apps via the REST API.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      >
                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1.5">
                          <Icon className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
                          <span>{item.title}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* COMPARISON TABLE */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
                  How Leonardo AI Compares
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-blue-50/60 dark:bg-slate-800/70">
                        <th className="p-3.5 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                          Dimension
                        </th>
                        <th className="p-3.5 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                          Leonardo AI
                        </th>
                        <th className="p-3.5 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                          Canva AI
                        </th>
                        <th className="p-3.5 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                          Midjourney
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80 dark:divide-slate-700">
                      <tr>
                        <td className="p-3.5 font-medium text-slate-900 dark:text-white">
                          Primary Strength
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Fine style controls, Canvas editing, and API access
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Multi-format templates, typography, and layout resizing
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Editorial aesthetics and high-polish artistic composition
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-medium text-slate-900 dark:text-white">
                          Free Tier
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Yes (150 daily fast tokens, public outputs)
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Yes (limited AI credits on free accounts)
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          No permanent free tier
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-medium text-slate-900 dark:text-white">
                          Developer API
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          Official pay-as-you-go REST API
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          App &amp; Connect APIs (not raw image gen API)
                        </td>
                        <td className="p-3.5 text-slate-700 dark:text-slate-300">
                          No official public generation API
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* STRENGTHS, LIMITATIONS & RESPONSIBLE USE */}
              <section className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span>Strengths, Limitations &amp; Responsible Use</span>
                </h2>
                <ul className="text-sm text-slate-700 dark:text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-3 list-disc pl-4">
                  <li>
                    <strong>Free tier outputs are public:</strong> Sensitive or unreleased client
                    concepts require a paid plan for private generation.
                  </li>
                  <li>
                    <strong>Token math varies by feature:</strong> High-resolution passes, third-party
                    models, and video generation consume fast tokens faster than standard stills.
                  </li>
                  <li>
                    <strong>Manual review still needed:</strong> Complex anatomy, small text, and
                    exact product geometry can still require Canvas touch-ups.
                  </li>
                  <li>
                    <strong>Verify commercial &amp; licensing terms:</strong> Review current plan
                    ownership rules and avoid generating trademarked logos or likenesses without
                    permission.
                  </li>
                </ul>
              </section>

              {/* FAQ */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      q: "Is Leonardo AI free to try?",
                      a: "Yes. Leonardo AI offers a free plan with 150 fast tokens refreshed daily (non-rollover). Generations created on the free tier are publicly visible in the community gallery.",
                    },
                    {
                      q: "What are fast tokens and Unlimited Relaxed Mode?",
                      a: "Fast tokens power priority generations across models, upscalers, and video tools. On Premium and Ultimate tiers, once monthly fast tokens are used up, Unlimited Relaxed Mode allows slower-queue generation on eligible first-party image models such as Phoenix.",
                    },
                    {
                      q: "What makes Leonardo AI different from general chatbots like ChatGPT?",
                      a: "Chatbots generate images inside a conversational thread with minimal parameter controls. Leonardo AI provides a dedicated visual studio with base model selection, style Elements, Realtime Canvas sketching, inpainting, and batch aspect-ratio controls.",
                    },
                    {
                      q: "Does Leonardo AI have a developer API?",
                      a: "Yes. Leonardo AI offers a separate pay-as-you-go API billed independently from web app subscriptions, starting with prepaid credit balances and a built-in pricing calculator.",
                    },
                    {
                      q: "Can Leonardo AI replace Figma, Illustrator, or Photoshop?",
                      a: "No. It excels at rapid concept generation, textures, illustrations, and mood exploration, whereas vector logos, responsive UI systems, and pixel-accurate print prep still require dedicated design software.",
                    },
                    {
                      q: "Do unused subscription tokens roll over?",
                      a: "Paid individual plans include a rollover token bank capped at three months of plan allowance while the subscription remains active. Canceling a subscription forfeits banked rollover tokens.",
                    },
                  ].map((faq) => (
                    <div key={faq.q}>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">{faq.q}</h3>
                      <p className="mt-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SOURCES */}
              <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
                  Sources &amp; Official Documentation
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://leonardo.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center"
                    >
                      Leonardo AI Official Platform <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://leonardo.ai/pricing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center"
                    >
                      Leonardo AI Pricing &amp; Token Plans <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://docs.leonardo.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center"
                    >
                      Leonardo AI Developer &amp; API Documentation{" "}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </li>
                </ul>
              </section>
            </div>

            {/* SIDEBAR */}
            <aside className="lg:col-span-1 space-y-8">
              {/* QUICK SUMMARY */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#2563EB] dark:text-blue-400" /> Quick Summary
                </h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 leading-relaxed">
                  Leonardo AI fits creators and builders who want controllable AI image generation,
                  style presets, canvas editing, and API access without configuring local GPU
                  pipelines.
                </p>

                <div className="mb-6">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                    Useful for:
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Game &amp; concept
                      artists
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Indie creators &amp;
                      publishers
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Marketing &amp; mood
                      boards
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Developers needing
                      an image API
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                    Less suitable for:
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Clean editable SVG
                      vector logos
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Offline local-only
                      workflows
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /> Private client work
                      on the Free tier
                    </li>
                  </ul>
                </div>
              </div>

              {/* PROS & CONS */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="mb-6">
                  <h3 className="font-bold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" /> Strengths
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>+ Generous 150 daily fast tokens on Free tier</li>
                    <li>+ Strong style consistency via Elements &amp; Phoenix</li>
                    <li>+ Built-in Realtime Canvas &amp; inpainting editor</li>
                    <li>+ Separate pay-as-you-go REST API for apps</li>
                  </ul>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
                    <XCircle className="w-5 h-5" /> Limitations
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>- Free generations are public by default</li>
                    <li>- Token burn varies sharply by model &amp; video</li>
                    <li>- Relaxed Mode excludes select third-party models</li>
                    <li>- Outputs still need visual QA before publishing</li>
                  </ul>
                </div>
              </div>

              {/* PRICING OVERVIEW */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Pricing Overview</h3>
                <div className="space-y-2.5 mb-4 text-sm text-slate-700 dark:text-slate-300">
                  <p>
                    <strong>Free ($0):</strong> 150 daily fast tokens (non-rollover), public images.
                  </p>
                  <p>
                    <strong>Essential ($12/mo, ~$10/mo yearly):</strong> 8,500 fast tokens/mo and
                    private creations.
                  </p>
                  <p>
                    <strong>Premium ($30/mo, ~$24/mo yearly):</strong> 25,000 fast tokens/mo plus
                    Unlimited Relaxed Mode on eligible first-party image models.
                  </p>
                  <p>
                    <strong>Ultimate ($60/mo, ~$48/mo yearly):</strong> 60,000 fast tokens/mo and
                    higher concurrency.
                  </p>
                  <p>
                    <strong>Teams &amp; API:</strong> Team plans start at $24/seat/mo (3-seat min);
                    API uses a separate pay-as-you-go credit balance starting from $5.
                  </p>
                </div>
                <p className="text-xs text-slate-500 mb-4 italic">
                  Prices exclude applicable local taxes; confirm current limits directly on
                  leonardo.ai/pricing.
                </p>
                <a
                  href="https://leonardo.ai/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 text-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-bold transition-colors"
                >
                  Check Official Pricing
                </a>
              </div>

              {/* HOW TO GET STARTED */}
              <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">How to Get Started</h3>
                <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium list-decimal pl-4">
                  <li>Create a free account at leonardo.ai</li>
                  <li>Open Image Creation and select a base model (e.g. Phoenix)</li>
                  <li>Choose an aspect ratio and optional style Element</li>
                  <li>Write a clear subject, lighting, and framing prompt</li>
                  <li>Refine details inside Canvas Editor before upscaling</li>
                </ol>
              </div>
            </aside>
          </div>

          {/* RELATED CONTENT */}
          <div className="border-t border-slate-200 dark:border-white/10 pt-10 pb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Related Guides &amp; Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                href="/ai-hub/basics/what-is-generative-ai"
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors group"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                  What Is Generative AI?
                </h4>
              </Link>
              <Link
                href="/ai-hub/basics/what-is-prompt-engineering"
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors group"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                  Prompt Engineering Guide
                </h4>
              </Link>
              <Link
                href="/ai-hub/tools/canva"
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors group"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                  Canva AI Review
                </h4>
              </Link>
              <Link
                href="/ai-hub/tools/gamma"
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-400 transition-colors group"
              >
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                  Gamma AI Review
                </h4>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
