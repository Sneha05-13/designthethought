import { LearnSubject } from "./types";

export const blockchainSubject: LearnSubject = {
  slug: "blockchain",
  title: "Blockchain, Distributed Ledgers & Cryptographic Proofs",
  shortTitle: "Blockchain",
  domain: "Applied Engineering & Careers",
  tagline: "Look past market hype to understand the computer science of distributed ledgers, Merkle proofs, consensus, and smart contracts.",
  description: "A clear, objective computer science guide to Blockchain technology. Understand why coordinating untrusted computers is difficult (the Byzantine Generals Problem), how SHA-256 hashes and Merkle Trees verify history cleanly, how Proof of Work vs. Proof of Stake prevent tampering, and how Smart Contracts balance automation against real-world limits.",
  kicker: "Decentralized Systems",
  accentColor: "border-l-amber-600 dark:border-l-amber-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Centralized bank ledgers vs. peer-to-peer distributed ledgers and Byzantine Fault Tolerance",
    "Cryptographic building blocks: SHA-256 hash pointers, Merkle Trees, and asymmetric wallet signatures",
    "Consensus mechanisms compared: Proof of Work (PoW) mining vs. Proof of Stake (PoS) validators",
    "How deterministic Smart Contracts run, why Gas fees exist, and real limitations (Trilemma, Oracles)",
  ],
  prerequisites: [
    "Basic familiarity with internet networks and cryptographic hashes (`SHA-256`)",
  ],
  realWorldApplications: [
    {
      domain: "Cross-Border Settlement & Stablecoins",
      application: "Settling international transfers directly peer-to-peer in minutes outside traditional multi-day banking clearing hours.",
    },
    {
      domain: "Tamper-Evident Multi-Party Audits",
      application: "Independent companies sharing cryptographic proofs of supply-chain checkpoints without handing database admin control to one competitor.",
    },
  ],
  chapters: [
    {
      slug: "consensus-merkle-trees-smart-contracts",
      subjectSlug: "blockchain",
      chapterNumber: "01",
      title: "Why Distributed Trust Is Hard (The Ledger Problem)",
      subtitle: "How peer-to-peer networks agree on one shared history without handing a central bank admin keys.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Understand the Double-Spend and Byzantine Generals problems, and see why a plain shared database fails without cryptographic incentives.",
      sections: [
        {
          heading: "1. Central Referees vs. Open Peer Networks",
          id: "distributed-state-problem",
          content: [
            "When you tap a debit card at a store, your bank checks your balance in its private PostgreSQL database, subtracts `$15`, and prevents you from spending those same `$15` again (**Double-Spending**). That works smoothly because everyone trusts the bank as the single referee.",
            "Now imagine thousands of strangers running independent laptops worldwide trying to share one open ledger where *anyone* can join—and some participants might be offline, buggy, or deliberately cheating! In computer science, coordinating honest agreement despite unreliable or malicious peers is called the **Byzantine Generals Problem**.",
            "A **Blockchain** solves this by bundling verified transactions into sequential **Blocks**, linking each block cryptographically to the block before it, and enforcing shared consensus rules every honest node checks independently."
          ]
        },
        {
          heading: "2. Anatomy of a Block & Peer Broadcast Flow",
          id: "block-anatomy-flow",
          content: [
            "Inside every block header sit three critical pieces: a **timestamp**, the **Previous Block Hash** linking backward to block `N - 1`, and a **Merkle Root** summarizing all transactions sealed inside block `N`.",
            "When a user submits a transfer, nodes gossip that signed message across peer connections into temporary waiting queues (**Mempools**). Validating nodes check signatures and prior unspent balances independently before adding valid transactions into the next proposed block—meaning no single server owns the truth alone."
          ],
          keyTakeaways: [
            "Traditional databases trust one central admin to block double-spending; blockchains replace that central referee with open verification and consensus rules.",
            "Each block locks history backward via the prior block's hash header."
          ]
        }
      ]
    },
    {
      slug: "cryptographic-hashes-merkle-wallets",
      subjectSlug: "blockchain",
      chapterNumber: "02",
      title: "Hash Chains, Merkle Trees & Public-Key Wallets",
      subtitle: "How cryptographic fingerprints expose past edits instantly and prove ownership without sharing secrets.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Look inside a block header, trace how Merkle Trees let lightweight phones verify one receipt among thousands, and clarify what a 'crypto wallet' actually stores.",
      sections: [
        {
          heading: "1. Chained Hashes & Merkle Trees",
          id: "hash-chains-merkle",
          content: [
            "• **Tamper-Evident Hash Chain:** Every block stores the **`SHA-256` hash** (a unique digital fingerprint) of the block immediately before it. If someone alters a single `$1` entry inside Block `#50`, Block `#50`'s fingerprint changes—immediately breaking the stored link inside Block `#51`, `#52`, and every block after it!",
            "• **Merkle Trees (Compact Verification):** A single block can contain 3,000 transactions. Instead of forcing a mobile app to download every transaction, transactions pair up and hash upward like a tournament bracket into one single **Merkle Root** stored in the block header. Checking whether *your* receipt belongs in that block takes only ~12 tiny hashes (`O(log N)`) instead of downloading thousands!"
          ],
          diagram: {
            title: "Simplified 4-Transaction Merkle Tree",
            content: `            [ Merkle Root Hash ]
               /            \\
        [ Hash(AB) ]     [ Hash(CD) ]
          /      \\         /      \\
       Tx A     Tx B    Tx C     Tx D`,
            caption: "Changing even one letter in Tx A changes Hash(AB) and alters the top Merkle Root immediately."
          }
        },
        {
          heading: "2. What a Crypto Wallet Actually Holds",
          id: "wallets-signatures",
          content: [
            "Coins never live inside your wallet app—balances live recorded on the public ledger across thousands of nodes. Your **Wallet** simply holds your **Private Key** (usually backed up as a 12-to-24-word recovery phrase) paired with your shareable **Public Address**. When sending funds, your wallet uses **Elliptic Curve Digital Signatures** to prove *'I own this Private Key'* without ever revealing the Private Key itself."
          ],
          keyTakeaways: [
            "Chaining each block to its predecessor's `SHA-256` hash makes silent historical tampering obvious instantly.",
            "Wallets store secret **Private Keys** used to sign transfers—never share your recovery phrase with anyone."
          ]
        }
      ]
    },
    {
      slug: "consensus-pow-vs-pos",
      subjectSlug: "blockchain",
      chapterNumber: "03",
      title: "Consensus: Proof of Work vs. Proof of Stake",
      subtitle: "Preventing fake Sybil bots from hijacking network votes—comparing mining electricity against validator stakes.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn why open networks cannot simply count '1 IP = 1 Vote', and compare Bitcoin's Proof of Work with Ethereum's Proof of Stake.",
      sections: [
        {
          heading: "1. Why Open Votes Fail (Sybil Attacks) & How Consensus Responds",
          id: "pow-vs-pos",
          content: [
            "If picking the next official block worked by counting 'one vote per computer', one attacker could spin up 100,000 fake virtual cloud servers overnight (**Sybil Attack**) and rewrite history. Consensus ties voting power to scarce real-world cost:",
            "• **Proof of Work / PoW (Bitcoin):** Specialized **Miners** spend real electricity racing to guess a random **Nonce** number that makes a block's `SHA-256` hash start with many zeros. Verifying a winning answer takes microseconds, while faking past blocks requires re-doing enormous computing work faster than the entire rest of the planet combined.",
            "• **Proof of Stake / PoS (Ethereum, Solana):** Replaces physical mining energy with **locked cryptocurrency collateral (Staking)**. **Validators** take turns proposing and checking blocks; if a validator signs two conflicting dishonest blocks, protocol rules automatically destroy (**slash**) part of their locked deposit—reducing continuous electrical demand dramatically compared to Proof of Work!"
          ]
        },
        {
          heading: "2. Practical Trade-Offs Between PoW and PoS",
          id: "pow-pos-tradeoffs",
          content: [
            "Neither consensus model solves every goal without trade-offs. **Proof of Work** is simple to reason about physically because security comes strictly from external energy cost and hardware, avoiding stake-concentration feedback loops—yet requires substantial electricity and slower block finality.",
            "**Proof of Stake** achieves rapid deterministic finality and runs on ordinary server hardware with minimal energy overhead, though protocols must design careful economic rules (**slashing**, minimum validator queues, and anti-cartel governance) so large early token holders do not centralize block production. Try inspecting cryptographic hashes yourself locally with our [SHA-256 Hash Generator](/developer-tools/git-devops/hash-generator)."
          ],
          keyTakeaways: [
            "**PoW** anchors security in physical computing work and electricity; **PoS** anchors security in locked financial collateral and slashing penalties."
          ]
        }
      ]
    },
    {
      slug: "smart-contracts-limits-reality",
      subjectSlug: "blockchain",
      chapterNumber: "04",
      title: "Smart Contracts, Oracles & Honest Limitations",
      subtitle: "Self-executing programs on shared ledgers—plus why blockchains do not replace normal databases.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "See how deterministic Smart Contracts and Gas fees operate, why blockchains need Oracles for real-world prices, and recognize the Blockchain Trilemma.",
      sections: [
        {
          heading: "1. Smart Contracts & Gas Fees",
          id: "smart-contracts-gas",
          content: [
            "A **Smart Contract** (commonly written in Solidity for the Ethereum Virtual Machine / EVM) is small, deterministic code stored at an on-chain address. Every validating node executes the exact same steps to verify results—for instance releasing an escrow payment once required signatures arrive.",
            "Because thousands of global nodes must replicate every line of computation, users pay a small transaction fee called **Gas**. That stops infinite loops (`while(true)`) from freezing the shared network—if code runs out of Gas, execution cleanly rolls back."
          ]
        },
        {
          heading: "2. Real Limitations: The Trilemma, Immutability & Oracles",
          id: "blockchain-limitations",
          content: [
            "Understanding when **NOT** to use a blockchain is the mark of a thoughtful engineer:",
            "• **Speed & Cost vs. SQL:** A single PostgreSQL database processes tens of thousands of writes per second privately for pennies. Replicating globally across thousands of untrusted peers makes Layer-1 blockchains far slower and costlier.",
            "• **The Blockchain Trilemma:** Networks constantly balance **Decentralization**, **Security**, and **Scalability** (Layer-2 rollups bundle thousands of small actions off-chain to improve speed while anchoring proofs back onto Layer-1).",
            "• **The Oracle Problem & Bug Permanence:** Smart contracts cannot fetch weather or stock prices on their own (they rely on external **Oracles** like Chainlink, re-introducing trust points), and code bugs deployed immutably cannot be patched like a normal web app without careful upgrade proxies."
          ],
          keyTakeaways: [
            "Use traditional databases (**SQL/NoSQL**) for almost all regular apps; consider blockchains only when independent distrusting parties genuinely cannot share one admin.",
            "**Gas** prevents spam/infinite loops; **Oracles** bridge external real-world facts on-chain."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Traditional Relational DB vs. Public Blockchain",
      headers: ["Dimension", "Relational Database (PostgreSQL)", "Public Blockchain (Bitcoin / Ethereum)"],
      rows: [
        ["Who Controls Writes", "Trusted central company / app backend.", "Open consensus across independent global nodes."],
        ["Speed & Throughput", "Tens of thousands of operations per second.", "Dozens to low thousands of transactions per second (more on Layer-2s)."],
        ["Privacy", "Private by default behind access controls.", "Public ledger visible worldwide unless using privacy proofs."],
        ["Changing Past Mistakes", "Easy (`UPDATE` / `DELETE` by authorized admin).", "Immutable—requires new correcting transactions instead of erasing history."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Watch the Avalanche Effect of `SHA-256`",
      difficulty: "Beginner",
      objective: "Demonstrate in Python how altering one character completely transforms a block's cryptographic fingerprint.",
      steps: [
        "Import `hashlib` and hash `'Alice pays Bob $50'` with `hashlib.sha256()`.",
        "Change only one digit to `'Alice pays Bob $51'` and hash again.",
        "Compare the two 64-character hex strings—noticing zero predictable similarity (**Avalanche Effect**)."
      ]
    },
    {
      title: "Exercise 02: Decide 'Blockchain or Regular Database?'",
      difficulty: "Intermediate",
      objective: "Evaluate three software ideas honestly: a hospital patient record system, a school gradebook, and an international trade bill across competing ports.",
      steps: [
        "Ask for each: Is there already one trusted central organization? Do users need fast edits/privacy compliance (like deleting private user info under GDPR)?",
        "Document why the school and single-hospital apps work cleaner and cheaper on regular SQL databases."
      ]
    }
  ],
  faqs: [
    {
      question: "Is 'Blockchain' the same thing as Bitcoin?",
      answer: "No. **Bitcoin** was the first famous application built using blockchain technology in 2009. A **blockchain** is the underlying data structure and consensus design—later used by programmable smart-contract networks like **Ethereum** and private supply-chain ledgers."
    },
    {
      question: "Can data inside a blockchain ever be deleted?",
      answer: "On public ledgers, confirmed blocks are append-only and copied across thousands of nodes worldwide, making deletion practically impossible. That is why engineers avoid storing private personal info (`name`, `email`, medical photos) directly on public chains."
    }
  ],
  externalReferences: [
    { title: "Bitcoin: A Peer-to-Peer Electronic Cash System (Whitepaper)", type: "Specification" },
    { title: "Ethereum Developer Documentation", type: "Official Docs" },
    { title: "Mastering Bitcoin / Mastering Ethereum (Andreas Antonopoulos)", type: "Book" }
  ]
};
