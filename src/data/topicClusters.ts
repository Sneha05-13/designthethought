export interface ClusterLink {
  title: string;
  href: string;
  section: "AI Hub" | "Tech Articles" | "Deep Essay";
  intent: string;
}

export interface TopicCluster {
  id: string;
  name: string;
  summary: string;
  pillar: ClusterLink;
  supporting: ClusterLink[];
}

export const topicClusters: TopicCluster[] = [
  {
    id: "ai-fundamentals",
    name: "AI Fundamentals",
    summary:
      "Start with how artificial intelligence works, how machine learning and deep learning differ, and how modern language models generate text.",
    pillar: {
      title: "What Is Artificial Intelligence? Complete Guide",
      href: "/ai-hub/basics/what-is-artificial-intelligence",
      section: "AI Hub",
      intent: "Pillar Primer",
    },
    supporting: [
      {
        title: "What Is Generative AI?",
        href: "/ai-hub/basics/what-is-generative-ai",
        section: "AI Hub",
        intent: "Concept",
      },
      {
        title: "What Are Large Language Models (LLMs)?",
        href: "/ai-hub/basics/what-are-large-language-models",
        section: "AI Hub",
        intent: "Concept",
      },
      {
        title: "AI vs. Machine Learning vs. Deep Learning",
        href: "/articles/ai-vs-machine-learning-vs-deep-learning",
        section: "Deep Essay",
        intent: "Comparison",
      },
      {
        title: "How LLMs Generate Responses",
        href: "/articles/how-do-large-language-models-generate-responses",
        section: "Deep Essay",
        intent: "Technical Breakdown",
      },
      {
        title: "Artificial Intelligence Full Study Guide",
        href: "/learn/artificial-intelligence",
        section: "Tech Articles",
        intent: "Multi-Chapter Syllabus",
      },
    ],
  },
  {
    id: "advanced-ai",
    name: "AI Agents, RAG & Prompting",
    summary:
      "Go beyond basic chat: understand Retrieval-Augmented Generation, autonomous AI agents, prompting techniques, and why models hallucinate.",
    pillar: {
      title: "What Are AI Agents? Loops, Tools & Memory",
      href: "/ai-hub/basics/what-are-ai-agents",
      section: "AI Hub",
      intent: "Pillar Primer",
    },
    supporting: [
      {
        title: "What Is Retrieval-Augmented Generation (RAG)?",
        href: "/ai-hub/basics/what-is-rag",
        section: "AI Hub",
        intent: "Architecture",
      },
      {
        title: "What Is Prompt Engineering?",
        href: "/ai-hub/basics/what-is-prompt-engineering",
        section: "AI Hub",
        intent: "Technique",
      },
      {
        title: "What Is AI Automation?",
        href: "/ai-hub/basics/what-is-ai-automation",
        section: "AI Hub",
        intent: "Workflow",
      },
      {
        title: "Should You Build an AI Agent or Workflow?",
        href: "/articles/should-you-build-an-ai-agent-or-workflow",
        section: "Deep Essay",
        intent: "Decision Guide",
      },
      {
        title: "Why Do AI Models Hallucinate?",
        href: "/articles/why-do-ai-models-hallucinate",
        section: "Deep Essay",
        intent: "Reliability",
      },
    ],
  },
  {
    id: "ai-tools",
    name: "AI Tools & Everyday Applications",
    summary:
      "Compare practical AI assistants for coding, research, writing, design, and workplace automation without marketing hype.",
    pillar: {
      title: "AI Tools Directory & Honest Reviews",
      href: "/ai-hub/tools",
      section: "AI Hub",
      intent: "Tools Directory",
    },
    supporting: [
      {
        title: "ChatGPT Review & Use Cases",
        href: "/ai-hub/tools/chatgpt",
        section: "AI Hub",
        intent: "Tool Review",
      },
      {
        title: "Claude Review for Writing & Code",
        href: "/ai-hub/tools/claude",
        section: "AI Hub",
        intent: "Tool Review",
      },
      {
        title: "Perplexity AI Research Guide",
        href: "/ai-hub/tools/perplexity",
        section: "AI Hub",
        intent: "Tool Review",
      },
      {
        title: "Cursor AI Code Editor Review",
        href: "/ai-hub/tools/cursor",
        section: "AI Hub",
        intent: "Tool Review",
      },
      {
        title: "Which AI Model Fits Different Tasks?",
        href: "/articles/which-ai-model-is-best-for-different-tasks",
        section: "Deep Essay",
        intent: "Comparison",
      },
    ],
  },
  {
    id: "ai-impact-tech",
    name: "Technology, Systems & AI Impact",
    summary:
      "Explore how AI affects jobs, education, and data privacy alongside foundational engineering guides on Cloud, Cybersecurity, Web Dev, and Databases.",
    pillar: {
      title: "Engineering, Systems & Tech Articles",
      href: "/tech-articles",
      section: "Tech Articles",
      intent: "Subject Hub",
    },
    supporting: [
      {
        title: "Cloud Computing Full Guide",
        href: "/learn/cloud-computing",
        section: "Tech Articles",
        intent: "Multi-Chapter Syllabus",
      },
      {
        title: "Web Development Full Guide",
        href: "/learn/web-development",
        section: "Tech Articles",
        intent: "Multi-Chapter Syllabus",
      },
      {
        title: "Cybersecurity Full Guide",
        href: "/learn/cybersecurity",
        section: "Tech Articles",
        intent: "Multi-Chapter Syllabus",
      },
      {
        title: "What Happens When AI Enters the Workplace?",
        href: "/articles/what-happens-when-ai-enters-the-workplace",
        section: "Deep Essay",
        intent: "Workplace Impact",
      },
      {
        title: "How Does AI Use Your Personal Data?",
        href: "/articles/how-does-ai-use-your-personal-data",
        section: "Deep Essay",
        intent: "Privacy",
      },
    ],
  },
];

export function getRelatedClusterForPath(path: string): TopicCluster[] {
  const exact = topicClusters.filter(
    (c) =>
      c.pillar.href === path || c.supporting.some((item) => item.href === path)
  );
  return exact.length > 0 ? exact : topicClusters.slice(0, 2);
}
