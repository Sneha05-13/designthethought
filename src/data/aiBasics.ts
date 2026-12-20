export interface AIBasicTopic {
  title: string;
  description: string;
  slug: string;
  readTime: string;
  iconName: string;
}

export const aiBasics: AIBasicTopic[] = [
  {
    title: "What Is Artificial Intelligence? A Beginner-Friendly Guide",
    description: "Learn what artificial intelligence is, how AI works, machine learning, deep learning, real-world applications, limitations, and how beginners can start learning AI.",
    slug: "what-is-artificial-intelligence",
    readTime: "12 min read",
    iconName: "brain"
  },
  {
    title: "What Is Generative AI? A Beginner-Friendly Guide",
    description: "Learn what Generative AI is, how it works, what it can create, real-world uses, prompting basics, limitations, and how beginners can start using it.",
    slug: "what-is-generative-ai",
    readTime: "12 min read",
    iconName: "wand"
  },
  {
    title: "What Are Large Language Models (LLMs)? A Beginner's Guide",
    description: "Learn what Large Language Models (LLMs) are, how they work, tokens, transformers, context windows, AI hallucinations, real-world uses, and how beginners can start learning LLMs.",
    slug: "what-are-large-language-models",
    readTime: "12 min read",
    iconName: "message"
  },
  {
    title: "What Is Prompt Engineering? A Practical Beginner's Guide",
    description: "Learn what prompt engineering is, how to write better AI prompts, prompting techniques, examples, templates, common mistakes, and practical tips for beginners.",
    slug: "what-is-prompt-engineering",
    readTime: "14 min read",
    iconName: "pen"
  },
  {
    title: "What Is AI Vision? How Computer Vision Works, Uses & Limits",
    description: "Learn what AI Vision (computer vision) is, how neural networks turn pixels into meaning, real-world uses, privacy risks, limits, and how to get started.",
    slug: "what-is-ai-vision",
    readTime: "7 min read",
    iconName: "eye"
  },
  {
    title: "What Is AI Automation? Workflows, Examples & Risks Explained",
    description: "Understand what AI automation is, how it differs from rule-based scripts and AI agents, everyday workflow examples, common risks, and safe design tips.",
    slug: "what-is-ai-automation",
    readTime: "7 min read",
    iconName: "zap"
  },
  {
    title: "What Is RAG (Retrieval-Augmented Generation)? How It Works",
    description: "Learn what Retrieval-Augmented Generation (RAG) is, how chunking, embeddings, and vector search ground LLM answers in real data, and RAG vs. fine-tuning.",
    slug: "what-is-rag",
    readTime: "8 min read",
    iconName: "database"
  },
  {
    title: "What Are AI Agents? Loops, Tools, Guardrails & Real Examples",
    description: "Learn what AI agents are, how the agent loop and tool calling work, memory vs. context, guardrails, real use cases, and when simple workflows work better.",
    slug: "what-are-ai-agents",
    readTime: "8 min read",
    iconName: "bot"
  }
];
