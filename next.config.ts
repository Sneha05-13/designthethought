import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
      },
      {
        protocol: "https",
        hostname: "cdn-images-2.medium.com",
      },
      {
        protocol: "https",
        hostname: "miro.medium.com",
      },
      {
        protocol: "https",
        hostname: "*.medium.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.designthethought.com" }],
        destination: "https://designthethought.com/:path*",
        permanent: true,
      },
      {
        source: "/ai-tech",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/startups-biz",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/design-growth",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/tech-ai",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/design",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/learn-grow",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/career",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/category/career",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/category/education",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/category/tech-ai",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/category/design",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/category/learn-grow",
        destination: "/category/startups-biz",
        permanent: true,
      },
      // Legacy Learn stubs redirected to canonical chapters/articles
      {
        source: "/learn/web-development/html-css-modern-guide",
        destination: "/learn/web-development/html5-css3-responsive-layout-systems",
        permanent: true,
      },
      {
        source: "/learn/web-development/javascript-fundamentals-guide",
        destination: "/learn/web-development/modern-javascript-react-nextjs",
        permanent: true,
      },
      {
        source: "/learn/web-development/react-nextjs-beginner-guide",
        destination: "/learn/web-development/modern-javascript-react-nextjs",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/how-to-become-a-developer",
        destination: "/learn/tech-careers#how-to-become-a-developer-roadmap",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/frontend-vs-backend-vs-fullstack",
        destination: "/learn/tech-careers#engineering-roles-git-workflow",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/developer-resume-portfolio",
        destination: "/learn/tech-careers#resumes-portfolios-case-studies",
        permanent: true,
      },
      {
        source: "/learn/build-projects/beginner-friendly-project-ideas",
        destination: "/learn/build-projects#10-beginner-project-ideas",
        permanent: true,
      },
      {
        source: "/learn/build-projects/build-developer-portfolio-tutorial",
        destination: "/learn/tech-careers#resumes-portfolios-case-studies",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/canva-visual-design-guide",
        destination: "/learn/digital-skills#canva-visual-design-systems",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/personal-branding-design-tokens",
        destination: "/learn/digital-skills#personal-brand-design-tokens",
        permanent: true,
      },
      // Merged Learn chapters -> parent /learn/[subject]#section-anchor (15 subjects)
      {
        source: "/learn/artificial-intelligence/ai-foundations-history-search",
        destination: "/learn/artificial-intelligence#ai-foundations-history-search",
        permanent: true,
      },
      {
        source: "/learn/artificial-intelligence/game-planning-knowledge-graphs",
        destination: "/learn/artificial-intelligence#game-planning-knowledge-graphs",
        permanent: true,
      },
      {
        source: "/learn/artificial-intelligence/transformer-architecture-llms",
        destination: "/learn/artificial-intelligence#transformer-architecture-llms",
        permanent: true,
      },
      {
        source: "/learn/artificial-intelligence/modern-ai-agents-rag-tooling",
        destination: "/learn/artificial-intelligence#modern-ai-agents-rag-tooling",
        permanent: true,
      },
      {
        source: "/learn/blockchain/consensus-merkle-trees-smart-contracts",
        destination: "/learn/blockchain#consensus-merkle-trees-smart-contracts",
        permanent: true,
      },
      {
        source: "/learn/blockchain/cryptographic-hashes-merkle-wallets",
        destination: "/learn/blockchain#cryptographic-hashes-merkle-wallets",
        permanent: true,
      },
      {
        source: "/learn/blockchain/consensus-pow-vs-pos",
        destination: "/learn/blockchain#consensus-pow-vs-pos",
        permanent: true,
      },
      {
        source: "/learn/blockchain/smart-contracts-limits-reality",
        destination: "/learn/blockchain#smart-contracts-limits-reality",
        permanent: true,
      },
      {
        source: "/learn/build-projects/10-beginner-project-ideas",
        destination: "/learn/build-projects#10-beginner-project-ideas",
        permanent: true,
      },
      {
        source: "/learn/build-projects/walkthrough-searchable-study-library",
        destination: "/learn/build-projects#walkthrough-searchable-study-library",
        permanent: true,
      },
      {
        source: "/learn/build-projects/walkthrough-api-dashboard-states",
        destination: "/learn/build-projects#walkthrough-api-dashboard-states",
        permanent: true,
      },
      {
        source: "/learn/build-projects/launch-checklist-testing-deploy",
        destination: "/learn/build-projects#launch-checklist-testing-deploy",
        permanent: true,
      },
      {
        source: "/learn/computer-networks/osi-model-tcp-ip-stack",
        destination: "/learn/computer-networks#osi-model-tcp-ip-stack",
        permanent: true,
      },
      {
        source: "/learn/computer-networks/ip-addressing-subnetting-nat-ipv6",
        destination: "/learn/computer-networks#ip-addressing-subnetting-nat-ipv6",
        permanent: true,
      },
      {
        source: "/learn/computer-networks/transport-layer-tcp-udp-congestion",
        destination: "/learn/computer-networks#transport-layer-tcp-udp-congestion",
        permanent: true,
      },
      {
        source: "/learn/computer-networks/application-protocols-dns-http3-routing",
        destination: "/learn/computer-networks#application-protocols-dns-http3-routing",
        permanent: true,
      },
      {
        source: "/learn/cybersecurity/cia-triad-cryptography-foundations",
        destination: "/learn/cybersecurity#cia-triad-cryptography-foundations",
        permanent: true,
      },
      {
        source: "/learn/cybersecurity/network-defense-zero-trust",
        destination: "/learn/cybersecurity#network-defense-zero-trust",
        permanent: true,
      },
      {
        source: "/learn/cybersecurity/web-application-security-owasp",
        destination: "/learn/cybersecurity#web-application-security-owasp",
        permanent: true,
      },
      {
        source: "/learn/cybersecurity/threat-modeling-incident-response",
        destination: "/learn/cybersecurity#threat-modeling-incident-response",
        permanent: true,
      },
      {
        source: "/learn/data-science/statistical-inference-eda",
        destination: "/learn/data-science#statistical-inference-eda",
        permanent: true,
      },
      {
        source: "/learn/data-science/descriptive-statistics-distributions",
        destination: "/learn/data-science#descriptive-statistics-distributions",
        permanent: true,
      },
      {
        source: "/learn/data-science/inferential-statistics-ab-testing",
        destination: "/learn/data-science#inferential-statistics-ab-testing",
        permanent: true,
      },
      {
        source: "/learn/data-science/visual-storytelling-pitfalls",
        destination: "/learn/data-science#visual-storytelling-pitfalls",
        permanent: true,
      },
      {
        source: "/learn/data-structures-algorithms/big-o-notation-linear-structures",
        destination: "/learn/data-structures-algorithms#big-o-notation-linear-structures",
        permanent: true,
      },
      {
        source: "/learn/data-structures-algorithms/stacks-queues-hash-tables",
        destination: "/learn/data-structures-algorithms#stacks-queues-hash-tables",
        permanent: true,
      },
      {
        source: "/learn/data-structures-algorithms/trees-heaps-graph-algorithms",
        destination: "/learn/data-structures-algorithms#trees-heaps-graph-algorithms",
        permanent: true,
      },
      {
        source: "/learn/data-structures-algorithms/recursion-sorting-greedy-dp",
        destination: "/learn/data-structures-algorithms#recursion-sorting-greedy-dp",
        permanent: true,
      },
      {
        source: "/learn/dbms/relational-model-sql-acid",
        destination: "/learn/dbms#relational-model-sql-acid",
        permanent: true,
      },
      {
        source: "/learn/dbms/er-modeling-database-normalization",
        destination: "/learn/dbms#er-modeling-database-normalization",
        permanent: true,
      },
      {
        source: "/learn/dbms/writing-practical-sql-queries",
        destination: "/learn/dbms#writing-practical-sql-queries",
        permanent: true,
      },
      {
        source: "/learn/dbms/transactions-acid-indexing-internals",
        destination: "/learn/dbms#transactions-acid-indexing-internals",
        permanent: true,
      },
      {
        source: "/learn/deep-learning/neural-network-foundations",
        destination: "/learn/deep-learning#neural-network-foundations",
        permanent: true,
      },
      {
        source: "/learn/deep-learning/backpropagation-optimizers-training",
        destination: "/learn/deep-learning#backpropagation-optimizers-training",
        permanent: true,
      },
      {
        source: "/learn/deep-learning/convolutional-neural-networks-vision",
        destination: "/learn/deep-learning#convolutional-neural-networks-vision",
        permanent: true,
      },
      {
        source: "/learn/deep-learning/training-practice-transfer-learning",
        destination: "/learn/deep-learning#training-practice-transfer-learning",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/canva-visual-design-systems",
        destination: "/learn/digital-skills#canva-visual-design-systems",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/personal-brand-design-tokens",
        destination: "/learn/digital-skills#personal-brand-design-tokens",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/structured-ai-prompting-verification",
        destination: "/learn/digital-skills#structured-ai-prompting-verification",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/no-code-databases-automation",
        destination: "/learn/digital-skills#no-code-databases-automation",
        permanent: true,
      },
      {
        source: "/learn/iot/microcontrollers-mqtt-edge",
        destination: "/learn/iot#microcontrollers-mqtt-edge",
        permanent: true,
      },
      {
        source: "/learn/iot/hardware-signals-gpio-i2c-spi",
        destination: "/learn/iot#hardware-signals-gpio-i2c-spi",
        permanent: true,
      },
      {
        source: "/learn/iot/iot-protocols-mqtt-ble-lorawan",
        destination: "/learn/iot#iot-protocols-mqtt-ble-lorawan",
        permanent: true,
      },
      {
        source: "/learn/iot/edge-computing-security-ota",
        destination: "/learn/iot#edge-computing-security-ota",
        permanent: true,
      },
      {
        source: "/learn/operating-systems/os-kernel-system-calls",
        destination: "/learn/operating-systems#os-kernel-system-calls",
        permanent: true,
      },
      {
        source: "/learn/operating-systems/processes-threads-cpu-scheduling",
        destination: "/learn/operating-systems#processes-threads-cpu-scheduling",
        permanent: true,
      },
      {
        source: "/learn/operating-systems/concurrency-synchronization-deadlocks",
        destination: "/learn/operating-systems#concurrency-synchronization-deadlocks",
        permanent: true,
      },
      {
        source: "/learn/operating-systems/virtual-memory-paging-file-systems",
        destination: "/learn/operating-systems#virtual-memory-paging-file-systems",
        permanent: true,
      },
      {
        source: "/learn/programming-languages/paradigms-typing-compilers",
        destination: "/learn/programming-languages#paradigms-typing-compilers",
        permanent: true,
      },
      {
        source: "/learn/programming-languages/type-systems-static-dynamic",
        destination: "/learn/programming-languages#type-systems-static-dynamic",
        permanent: true,
      },
      {
        source: "/learn/programming-languages/memory-management-gc-ownership",
        destination: "/learn/programming-languages#memory-management-gc-ownership",
        permanent: true,
      },
      {
        source: "/learn/programming-languages/compilers-interpreters-ast-jit",
        destination: "/learn/programming-languages#compilers-interpreters-ast-jit",
        permanent: true,
      },
      {
        source: "/learn/software-engineering/solid-principles-clean-architecture",
        destination: "/learn/software-engineering#solid-principles-clean-architecture",
        permanent: true,
      },
      {
        source: "/learn/software-engineering/practical-design-patterns",
        destination: "/learn/software-engineering#practical-design-patterns",
        permanent: true,
      },
      {
        source: "/learn/software-engineering/automated-testing-quality",
        destination: "/learn/software-engineering#automated-testing-quality",
        permanent: true,
      },
      {
        source: "/learn/software-engineering/architecture-monoliths-microservices",
        destination: "/learn/software-engineering#architecture-monoliths-microservices",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/how-to-become-a-developer-roadmap",
        destination: "/learn/tech-careers#how-to-become-a-developer-roadmap",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/engineering-roles-git-workflow",
        destination: "/learn/tech-careers#engineering-roles-git-workflow",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/resumes-portfolios-case-studies",
        destination: "/learn/tech-careers#resumes-portfolios-case-studies",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/interviews-system-basics-remote-work",
        destination: "/learn/tech-careers#interviews-system-basics-remote-work",
        permanent: true,
      },
      // Overlapping AI Hub guides merged into full articles
      {
        source: "/ai-hub/guides/prompt-engineering",
        destination: "/articles/how-to-write-better-ai-prompts",
        permanent: true,
      },
      {
        source: "/ai-hub/guides/ai-workflows",
        destination: "/articles/building-your-first-ai-workflow",
        permanent: true,
      },
      {
        source: "/learn/online-earning/freelancing-for-beginners",
        destination: "/articles/freelance-digital-toolkit",
        permanent: true,
      },
      {
        source: "/learn/online-earning/selling-digital-products-blueprint",
        destination: "/articles/modern-side-hustles-digital-leverage",
        permanent: true,
      },
      {
        source: "/learn/online-earning",
        destination: "/category/startups-biz",
        permanent: true,
      },
      // Consolidate duplicate AI Experiences & My Journey notes into /my-journey anchors
      {
        source: "/ai-hub/experiences",
        destination: "/my-journey",
        permanent: true,
      },
      {
        source: "/ai-hub/experiences/:slug",
        destination: "/my-journey#:slug",
        permanent: true,
      },
      {
        source: "/my-journey/:slug",
        destination: "/my-journey#:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
