import { LearnSubject } from "./types";

export const artificialIntelligenceSubject: LearnSubject = {
  slug: "artificial-intelligence",
  title: "Artificial Intelligence: Foundations, Search & Agents",
  shortTitle: "Artificial Intelligence",
  domain: "Artificial Intelligence & Data",
  tagline: "Understand how intelligent programs search for answers, reason with facts, process language, and act using tools.",
  description: "A complete, step-by-step introduction to Artificial Intelligence. Start with early symbolic logic and pathfinding search, progress through game-tree planning and Knowledge Graphs, and finish with Transformers, Large Language Models, and modern tool-using AI agents.",
  kicker: "Intelligence & Agents",
  accentColor: "border-l-purple-600 dark:border-l-purple-400",
  badge: "Core Curriculum",
  estimatedPace: "~10 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "How AI evolved from hand-written symbolic logic rules to data-driven models",
    "Uninformed vs. informed search: BFS, DFS, and A* pathfinding with heuristics",
    "How game-playing AI evaluates future moves with Minimax and Alpha-Beta pruning",
    "Knowledge representation using rules, ontologies, and connected Knowledge Graphs",
    "How Transformers use Self-Attention to read full context instead of word-by-word memory",
    "How modern AI agents combine LLMs, tool calling, and Retrieval-Augmented Generation (RAG)",
  ],
  prerequisites: [
    "Basic Python programming (loops, lists, dictionaries, functions)",
    "Everyday logical thinking and basic graph intuition (nodes and paths)",
  ],
  realWorldApplications: [
    {
      domain: "Maps, Delivery Routing & Robotics",
      application: "GPS apps and warehouse robots use A* search and probabilistic planning to find safe, short routes around closed roads or moving obstacles in real time.",
    },
    {
      domain: "Enterprise Knowledge Search & RAG",
      application: "Support teams connect Large Language Models to private company handbooks so assistants answer questions with cited internal documents instead of guessing.",
    },
    {
      domain: "Coding & Workflow Automation",
      application: "Modern AI agents inspect repositories, call search or database tools, verify test results, and fix bugs step by step under developer supervision.",
    },
  ],
  chapters: [
    {
      slug: "ai-foundations-history-search",
      subjectSlug: "artificial-intelligence",
      chapterNumber: "01",
      title: "AI Foundations, Evolution & Smart Search",
      subtitle: "From Alan Turing's famous test to algorithms that systematically navigate maps and puzzles.",
      readTime: "3 min read",
      difficulty: "Beginner",
      summary: "Trace how Artificial Intelligence began in the 1950s, why hand-written logic rules struggled with messy perception, and how BFS, DFS, and A* solve pathfinding problems.",
      sections: [
        {
          heading: "1. What AI Really Means—And How It Evolved",
          id: "ai-history",
          content: [
            "Artificial Intelligence (AI) is the broad science of building software that performs tasks normally associated with human thinking—such as planning a route, playing strategy games, translating languages, or recognizing objects in a photo.",
            "In 1950, British mathematician Alan Turing proposed the **Imitation Game** (now known as the **Turing Test**): if a person chatting over text cannot reliably tell whether the responder is a human or a computer, the machine displays intelligent behavior. Six years later, at the 1956 Dartmouth Workshop, John McCarthy and his colleagues coined the name **Artificial Intelligence**.",
            "For decades, researchers built **Symbolic AI**—also called Good Old-Fashioned AI. Programmers typed explicit facts and `if/then` rules into expert systems. Inside clear rule-based worlds like chess or medical checklists, these systems worked nicely. Yet when confronted with blurry photographs, handwritten notes, or conversational slang, hand-written rules broke down because nobody can write down every possible exception in human experience. That discovery paved the way for statistical **Machine Learning**, where computers learn patterns directly from data."
          ]
        },
        {
          heading: "2. Solving Problems as State-Space Search",
          id: "state-space-search",
          content: [
            "Before modern neural networks arrived, one of AI's biggest breakthroughs was realizing that mazes, route maps, and puzzles all share the same structure: a **State Space**. Think of planning a subway trip. Each station is a **state**, each train hop is an **action**, and your destination station is the **goal**.",
            "Rather than wandering blindly, search algorithms explore connected states methodically:"
          ],
          table: {
            title: "Core AI Search Algorithms Compared",
            headers: ["Algorithm", "How It Explores", "Finds Shortest Path?", "Memory Usage", "Best Used For"],
            rows: [
              ["Breadth-First Search (BFS)", "Checks all neighbors 1 step away, then 2 steps away, expanding outward in rings.", "Yes (when every move costs the same).", "High (tracks every frontier branch).", "Shortest number of hops in small social graphs or puzzles."],
              ["Depth-First Search (DFS)", "Follows one tunnel as far as possible before backing up to try another turn.", "No (often returns a winding path).", "Low (tracks only current path).", "Exploring deep game trees or checking if *any* path exists."],
              ["A* Search", "Combines real distance traveled (`g`) with a smart remaining-distance guess (`h`).", "Yes, provided the guess never overestimates.", "Moderate to High.", "GPS maps, delivery routing, and game character movement."]
            ]
          },
          codeSnippet: {
            language: "python",
            code: `from collections import deque

def shortest_route(graph, start, goal):
    # Store paths waiting to be explored: oldest first (queue)
    queue = deque([[start]])
    visited = {start}

    while queue:
        path = queue.popleft()
        station = path[-1]

        if station == goal:
            return path  # First time reaching goal guarantees fewest hops

        for neighbor in graph.get(station, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(path + [neighbor])

    return None`,
            caption: "A clean Breadth-First Search (BFS) in Python: exploring closer stops first guarantees the shortest path by hop count."
          },
          callout: {
            type: "note",
            title: "Understanding the Code Above",
            text: "`deque` removes items from the left side cleanly so stations 1 hop away finish before stations 2 hops away. Meanwhile, `visited` remembers stations already seen so the program never walks in an endless loop."
          },
          keyTakeaways: [
            "Symbolic AI used hand-written rules; modern AI mostly learns messy patterns from examples.",
            "Turning problems into **states** and **actions** lets algorithms like **BFS**, **DFS**, and **A*** solve puzzles systematically.",
            "**A*** shines on real maps because a smart directional hint (**heuristic**) stops it from wasting time searching away from the goal."
          ]
        }
      ]
    },
    {
      slug: "game-planning-knowledge-graphs",
      subjectSlug: "artificial-intelligence",
      chapterNumber: "02",
      title: "Game Playing, Logic & Knowledge Graphs",
      subtitle: "How AI plans against an opponent, represents structured facts, and checks truth safely.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn how Minimax and Alpha-Beta pruning choose strong moves in competitive games, and how Knowledge Graphs organize real-world entities cleanly.",
      sections: [
        {
          heading: "1. Looking Ahead Against an Opponent (Minimax)",
          id: "minimax-alpha-beta",
          content: [
            "In a subway map, walls and stations sit quietly while you search. In chess or tic-tac-toe, however, another player actively tries to ruin your plan after every turn!",
            "To handle an intelligent opponent, game AI uses the **Minimax** algorithm. Imagine thinking two or three moves ahead: *'If I move here, my opponent gets three replies. Because my opponent is smart, they will pick whichever reply hurts my score most (**Minimizer**). Knowing that, I pick my move with the strongest guaranteed worst-case outcome (**Maximizer**).'*" ,
            "Checking every possible chess game is impossible because branches explode into more combinations than atoms in the universe. **Alpha-Beta Pruning** fixes this cleanly without changing the answer: as soon as one branch proves worse than an option you have already secured elsewhere, the computer skips calculating the rest of that bad branch."
          ]
        },
        {
          heading: "2. Knowledge Graphs: Storing Facts as Connected Ideas",
          id: "knowledge-graphs",
          content: [
            "How does a search engine immediately know *'Who directed the movie filmed on the Titanic?'* without guessing wildly? Alongside text models, modern systems store verified facts in **Knowledge Graphs**.",
            "Instead of hiding information inside buried paragraphs, a Knowledge Graph links items as clean three-part statements called **Triples**: `(Subject) —[Relationship]—> (Object)`. For example: `(Paris) —[capital_of]—> (France)` and `(James Cameron) —[directed]—> (Titanic)`.",
            "• **Strength:** Clear logic, exact auditability, and multi-step fact linking without hallucinations.",
            "• **Limitation:** Maintaining millions of accurate edges requires ongoing human curation or automated extraction pipelines when real-world facts change."
          ],
          diagram: {
            title: "Sample Knowledge Graph Triples",
            content: `  [Ada Lovelace] --(born_in)--> [London]
        |
        +--(worked_on)--> [Analytical Engine] <--(designed_by)-- [Charles Babbage]`,
            caption: "Facts linked as entities and named edges let software trace verified multi-hop relationships."
          },
          keyTakeaways: [
            "**Minimax** prepares for the smartest response an opponent can make, and **Alpha-Beta Pruning** safely ignores obviously worse branches.",
            "**Knowledge Graphs** model real-world facts as connected triples (`Entity -> Relationship -> Entity`) for trustworthy multi-step lookups."
          ]
        }
      ]
    },
    {
      slug: "transformer-architecture-llms",
      subjectSlug: "artificial-intelligence",
      chapterNumber: "03",
      title: "The Transformer Revolution & Language Models",
      subtitle: "How Self-Attention unlocked models like GPT, Claude, and Gemini—and how LLMs actually predict text.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "See why sequential RNN reading struggled on long passages, understand the core idea behind Self-Attention, and learn how pre-training and instruction tuning work.",
      sections: [
        {
          heading: "1. Why Sequential Models Hit a Wall",
          id: "rnn-bottleneck",
          content: [
            "Before 2017, language programs read sentences the way you might read a long billboard through a narrow cardboard tube—sliding word by word using **Recurrent Neural Networks (RNNs)** and **LSTMs**.",
            "Reading strictly one word at a time caused two painful limits. First, early details tended to fade by the end of a long paragraph. Second, because word 50 had to wait for word 49, expensive GPU servers could not process sentences in parallel, keeping models relatively small."
          ]
        },
        {
          heading: "2. Self-Attention & How Large Language Models Train",
          id: "self-attention",
          content: [
            "In 2017, researchers introduced the **Transformer** architecture (*Attention Is All You Need*). Instead of marching word by word, a Transformer views all words (actually sub-word chunks called **tokens**) in your prompt **at once**.",
            "Consider the sentence: *'The trophy did not fit inside the suitcase because **it** was too big.'* How do you know *it* means the trophy, while changing *big* to *small* flips *it* to the suitcase? **Self-Attention** computes relationship scores across every token pair simultaneously using three learned vectors per token: a **Query** (`What context do I need?`), a **Key** (`What topic do I offer?`), and a **Value** (`What meaning do I pass along if matched?`).",
            "Training modern **Large Language Models (LLMs)** then happens in clear stages: first **Pre-training** (reading vast amounts of books, code, and websites simply predicting the next missing token to learn grammar, reasoning patterns, and world facts), followed by **Supervised Fine-Tuning** and **Reinforcement Learning from Human Feedback (RLHF)** so the assistant answers questions helpfully and safely instead of merely rambling like raw internet text."
          ],
          callout: {
            type: "warning",
            title: "Why LLMs Sometimes 'Hallucinate'",
            text: "An LLM does not look up answers in an internal SQL database. It generates the statistically most plausible next tokens based on patterns learned during training. When pressed on obscure dates or missing details, it can write fluent, confident sentences that are factually false."
          },
          keyTakeaways: [
            "**Transformers** process all tokens in parallel using **Self-Attention** (Query, Key, Value matches), solving long-context memory and slow sequential training.",
            "**LLMs** learn general knowledge via next-token pre-training and helpful assistant habits via fine-tuning and human feedback."
          ]
        }
      ]
    },
    {
      slug: "modern-ai-agents-rag-tooling",
      subjectSlug: "artificial-intelligence",
      chapterNumber: "04",
      title: "AI Agents, Tool Calling & RAG",
      subtitle: "Moving from single chat replies to AI systems that search live docs, run code, and verify steps.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Learn how Retrieval-Augmented Generation (RAG) grounds AI in verified files, how Tool Calling works safely, and how ReAct agent loops think and act.",
      sections: [
        {
          heading: "1. Grounding Answers with RAG (Retrieval-Augmented Generation)",
          id: "rag-architecture",
          content: [
            "Suppose your company wants an AI helper that answers questions about internal HR policies or yesterday's inventory prices. Retraining a multi-billion-parameter model every morning is impossibly slow and costly.",
            "**RAG (Retrieval-Augmented Generation)** solves this elegantly—just like letting an exam student carry an open reference binder:",
            "• **1. Index Your Docs:** Split private PDFs or articles into clean chunks and save their meaning coordinates (**embeddings**) inside a **vector database**.",
            "• **2. Retrieve Relevant Pages:** When a user asks a question, search the database first for the 3–5 most matching chunks.",
            "• **3. Generate With Proof:** Paste those exact retrieved paragraphs into the prompt along with the instruction: *'Answer using only these excerpts and cite where each fact came from.'* That dramatically cuts invented answers and keeps knowledge current without retraining."
          ]
        },
        {
          heading: "2. Tool-Using Agents & Limitations to Respect",
          id: "ai-agents-react",
          content: [
            "A plain chatbot can only return text. An **AI Agent** pairs an LLM with an action loop—often called **ReAct (Reason + Act)**: the model thinks about what information it is missing, invokes an approved tool (like `search_docs()`, `run_sql()`, or `check_weather()`), reads the real result back, and repeats until it finishes or sees an error.",
            "While powerful, agents also carry real tradeoffs. Every extra loop step adds latency and API cost, small mistakes early in a multi-step plan can snowball, and giving an agent write/delete permissions without confirmation prompts risks real damage. Strong engineers keep dangerous actions behind explicit human approval gates and deterministic checks."
          ],
          diagram: {
            title: "How an AI Agent Loop Works",
            content: `  User Goal --> [ LLM Thinks ] --> Needs Data? --Yes--> [ Calls Approved Tool ]
                      ^                                            |
                      |__________ Reads Real Tool Output __________|
                      |
                     No (Ready) --> Final Verified Answer to User`,
            caption: "Instead of guessing, an agent alternates between reasoning and calling trusted software tools."
          },
          keyTakeaways: [
            "**RAG** fetches verified, up-to-date excerpts before generating an answer, keeping private facts accurate without retraining.",
            "**AI Agents** run a Reason-and-Act loop with software tools—and always require clear guardrails around sensitive actions."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Rule-Based AI vs. Pure LLMs vs. RAG + Agents",
      headers: ["Approach", "How It Decides", "Strengths", "Limitations"],
      rows: [
        ["Rule-Based / Symbolic AI", "Follows fixed human `if/then` logic.", "100% predictable, auditable, fast.", "Breaks on unexpected phrasing or messy unstructured files."],
        ["Standalone LLM", "Predicts tokens from training weights.", "Fluent, flexible reasoning across broad topics.", "Static knowledge cutoff; can invent plausible false facts."],
        ["RAG + Tool-Using Agent", "Retrieves live facts and calls verified APIs.", "Up-to-date answers with citations and real actions.", "Higher latency, API cost, and requires careful sandboxing."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Implement Shortest-Path BFS on a City Map",
      difficulty: "Beginner",
      objective: "Write a Python script representing 8 connected stations as a dictionary graph and find the route with the fewest stops between any two points.",
      steps: [
        "Create a dictionary where each key is a station name and its value is a list of neighboring stations.",
        "Use `collections.deque` to store candidate paths starting from the origin.",
        "Track visited stations inside a Python `set()` so cycles never loop infinitely.",
        "Return and print the first path that reaches the destination along with its hop count."
      ],
      solutionHints: "Remember to add a station to `visited` right when pushing its path onto the queue, not later when popping it—otherwise duplicate paths queue up."
    },
    {
      title: "Exercise 02: Design a Mini RAG Pipeline Blueprint",
      difficulty: "Intermediate",
      objective: "Map out how you would let a support assistant answer questions over 50 Markdown help guides accurately.",
      steps: [
        "Decide on a chunking size (for example, ~400 words with a small overlap so sentences are not cut awkwardly).",
        "Identify what metadata each chunk needs (filename, section heading, last updated date).",
        "Write a clear system prompt instructing the model to decline answering if the retrieved chunks lack the answer."
      ]
    }
  ],
  faqs: [
    {
      question: "What is the difference between Narrow AI and Artificial General Intelligence (AGI)?",
      answer: "Nearly all AI tools in daily use today are **Narrow AI**—they excel at bounded domains like writing code, translating text, or spotting objects in images. **Artificial General Intelligence (AGI)** refers to a still-theoretical system capable of learning, adapting, and reasoning across virtually any unfamiliar intellectual task at or above human breadth."
    },
    {
      question: "Should I learn Machine Learning basics before building with LLM APIs?",
      answer: "You can start using LLM APIs right away with basic Python or JavaScript. Still, understanding foundational ML ideas—like data hygiene, overfitting, evaluation metrics, and probabilities—helps tremendously when judging why prompts fail or designing reliable RAG searches."
    }
  ],
  relatedArticleSlugs: [
    "ai-vs-machine-learning-vs-deep-learning",
    "how-do-large-language-models-generate-responses",
    "how-to-write-better-ai-prompts",
    "should-you-build-an-ai-agent-or-workflow",
    "future-of-ai-agents-productivity"
  ],
  externalReferences: [
    { title: "Artificial Intelligence: A Modern Approach (Russell & Norvig)", type: "Book" },
    { title: "Attention Is All You Need (Vaswani et al., 2017)", type: "Specification" },
    { title: "Anthropic & OpenAI Prompt Engineering Guides", type: "Official Docs" }
  ]
};
