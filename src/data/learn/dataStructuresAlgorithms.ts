import { LearnSubject } from "./types";

export const dataStructuresAlgorithmsSubject: LearnSubject = {
  slug: "data-structures-algorithms",
  title: "Data Structures & Algorithmic Problem Solving",
  shortTitle: "Data Structures & Algorithms",
  domain: "Computer Science & Systems",
  tagline: "Learn why smart data layouts turn 10-minute bottlenecks into 1-millisecond answers—using Big-O, Hash Maps, Trees, Graphs, and Dynamic Programming.",
  description: "A practical, intuitive guide to Data Structures and Algorithms. Understand Big-O growth clearly, compare Arrays vs. Linked Lists, see how Hash Tables achieve instant lookups, master Trees and Graph pathfinding (BFS, DFS, Dijkstra), and apply Recursion, Sorting, Greedy, and Dynamic Programming.",
  kicker: "Algorithms & Complexity",
  accentColor: "border-l-teal-600 dark:border-l-teal-400",
  badge: "Core Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Measuring scaling speed cleanly with Big-O Time and Space Complexity",
    "Contiguous Arrays vs. pointer-based Linked Lists, Stacks (`LIFO`), and Queues (`FIFO`)",
    "How Hash Tables deliver average `O(1)` instant lookups and resolve collisions",
    "Hierarchical Trees (BSTs, Heaps) and Graph traversal (`BFS`, `DFS`, `Dijkstra`'s shortest path)",
    "Problem-solving paradigms: Recursion, Sorting (`Merge Sort`, `Quick Sort`), Greedy, and Dynamic Programming",
  ],
  prerequisites: [
    "Basic coding familiarity in any language (Python, JavaScript, Java, or C++)",
    "Comfort with variables, loops (`for`/`while`), and functions",
  ],
  realWorldApplications: [
    {
      domain: "Autocomplete & Database Indexes",
      application: "Trie prefix trees and B-Trees let search bars suggest completions across millions of phrases while typing cleanly in milliseconds.",
    },
    {
      domain: "GPS Navigation & Social Graphs",
      application: "Dijkstra and A* graph algorithms calculate fastest driving paths across millions of weighted road intersections.",
    },
    {
      domain: "Undo History & Task Schedulers",
      application: "Stacks power Undo/Redo buttons in editors (`Ctrl+Z`), while Queues and Priority Heaps line up printer jobs and urgent OS tasks.",
    },
  ],
  chapters: [
    {
      slug: "big-o-notation-linear-structures",
      subjectSlug: "data-structures-algorithms",
      chapterNumber: "01",
      title: "Big-O Speed & Arrays vs. Linked Lists",
      subtitle: "How to predict whether code stays fast at 10 million records, and how memory layout shapes performance.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Understand Big-O scaling with a clear phonebook binary-search example, then contrast contiguous Arrays against pointer-linked Lists.",
      sections: [
        {
          heading: "1. What Big-O Notation Actually Measures",
          id: "big-o-notation",
          content: [
            "Suppose you need to find `'Priya Sharma'` in a sorted 1,000-page directory. Flipping page by page from page 1 (**Linear Search, `O(N)`**) takes up to 1,000 checks. Instead, opening directly to the middle (`page 500`), checking alphabetically, throwing away the wrong half, and repeating (**Binary Search, `O(log N)`**) finds her name in **10 flips**—and even 1 billion records need just ~30 steps!",
            "**Big-O notation** measures how operations (or extra RAM space) grow as input size `N` explodes—ignoring hardware differences:",
            "• **`O(1)` — Constant:** Always 1 direct jump (`arr[5]`, Hash Map key lookup).",
            "• **`O(log N)` — Logarithmic:** Cuts remaining work in half each round (`Binary Search`).",
            "• **`O(N)` — Linear:** Touches every item once (scanning an unsorted list).",
            "• **`O(N log N)` — Linearithmic:** Fastest general-purpose comparison sorting (`Merge Sort`, `Quick Sort`).",
            "• **`O(N²)` — Quadratic:** Nested loop checking every pair—fast on 100 items, painfully slow on 100,000."
          ],
          codeSnippet: {
            language: "python",
            code: `def binary_search(sorted_nums, target):
    left, right = 0, len(sorted_nums) - 1

    while left <= right:
        mid = (left + right) // 2
        if sorted_nums[mid] == target:
            return mid
        elif sorted_nums[mid] < target:
            left = mid + 1   # Target must be in right half
        else:
            right = mid - 1  # Target must be in left half

    return -1`,
            caption: "Binary Search (`O(log N)`): eliminating half the remaining array on every comparison."
          }
        },
        {
          heading: "2. Arrays vs. Linked Lists",
          id: "arrays-vs-linked-lists",
          content: [
            "• **Arrays (Row of Consecutive Theater Seats):** Store elements side by side in contiguous RAM. Jumping to index `arr[500]` happens in instant `O(1)` math and CPU caches love reading neighbors. Tradeoff: inserting in the middle forces shifting later elements (`O(N)`).",
            "• **Linked Lists (Scavenger Hunt Clues):** Each **Node** lives anywhere in memory and holds a pointer (`next`) to the following node. Inserting/deleting right where you hold a pointer takes `O(1)`, yet reaching the 500th element means walking step by step from the front (`O(N)`)."
          ],
          keyTakeaways: [
            "Use **Big-O** to spot code that scales gracefully (`O(1)`, `O(log N)`, `O(N log N)`) versus nested `O(N²)` bottlenecks.",
            "Choose **Arrays** for fast indexing and cache locality; choose **Linked Lists** when nodes insert/remove heavily via direct pointers."
          ]
        }
      ]
    },
    {
      slug: "stacks-queues-hash-tables",
      subjectSlug: "data-structures-algorithms",
      chapterNumber: "02",
      title: "Stacks, Queues & Hash Tables",
      subtitle: "Three everyday data shapes behind Undo buttons, background task lines, and instant dictionaries.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Compare LIFO Stacks and FIFO Queues, then look under the hood of Hash Maps to see how hash functions and collisions deliver average `O(1)` speed.",
      sections: [
        {
          heading: "1. Stacks (`LIFO`) vs. Queues (`FIFO`)",
          id: "stacks-and-queues",
          content: [
            "• **Stack (Last-In, First-Out — `LIFO`):** Like a stack of dinner plates—you always place (`push`) and pick up (`pop`) from the top. Powers browser Back history, `Ctrl+Z` Undo stacks, and function **Call Stacks** tracking active code execution.",
            "• **Queue (First-In, First-Out — `FIFO`):** Like a coffee shop counter line—the first person in line (`enqueue`) gets served first (`dequeue`). Powers printer queues, network packet buffers, and Breadth-First Search (`BFS`)."
          ]
        },
        {
          heading: "2. Hash Tables: The Secret Behind `O(1)` Dictionaries",
          id: "hash-tables",
          content: [
            "How does a Python `dict` or JavaScript `Map`/`Object` look up `'user_94812'` among 5 million users practically instantly (`O(1)`) without sorting anything?",
            "A **Hash Table** feeds your key (`'user_94812'`) through a fast **Hash Function**, turning the text directly into an array bucket index (say slot `#412`). Occasionally two distinct keys land in the same bucket (**Hash Collision**), resolved cleanly by storing a small bucket chain (**Chaining**) or checking nearby empty slots (**Open Addressing**). As long as the table resizes before getting too crowded, average lookup stays `O(1)`—just note keys sit unordered!"
          ],
          keyTakeaways: [
            "**Stacks** (`LIFO`) pop the newest item first; **Queues** (`FIFO`) serve the oldest waiting item first.",
            "**Hash Tables** trade strict ordering and small memory overhead for near-instant `O(1)` key-value lookups."
          ]
        }
      ]
    },
    {
      slug: "trees-heaps-graph-algorithms",
      subjectSlug: "data-structures-algorithms",
      chapterNumber: "03",
      title: "Trees, Priority Heaps & Graph Pathfinding",
      subtitle: "Organizing hierarchies, grabbing urgent items fastest, and finding shortest routes across connected maps.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Understand Binary Search Trees, balanced trees vs. skewed failure cases, Binary Heaps for priority queues, and Graph traversal (`BFS`, `DFS`, `Dijkstra`).",
      sections: [
        {
          heading: "1. Trees & Binary Heaps",
          id: "trees-and-heaps",
          content: [
            "• **Binary Search Tree (BST):** Keeps every node smaller than its right child and larger than its left child—delivering `O(log N)` search when kept **balanced** (like AVL or Red-Black trees). Warning: inserting pre-sorted `1, 2, 3, 4...` into an unbalanced BST turns it into a crooked `O(N)` chain!",
            "• **Binary Heap (Priority Queue):** A tree keeping the smallest (Min-Heap) or largest (Max-Heap) item parked right at the root. Finding the most urgent item takes `O(1)`, and inserting or removing takes `O(log N)`—ideal for hospital triage lists, OS schedulers, and Dijkstra's algorithm."
          ]
        },
        {
          heading: "2. Graphs: Connected Networks & Dijkstra's Shortest Path",
          id: "graphs-dijkstra",
          content: [
            "Whereas a tree flows strictly top-down without loops, a **Graph** lets nodes (**Vertices**) connect freely via **Edges**—with optional travel costs (**Weights**, like highway miles or network latency).",
            "To navigate weighted road maps safely without negative edge weights, **Dijkstra's Algorithm** keeps a Min-Heap of unvisited cities ranked by shortest total distance discovered so far, always expanding the closest unfinalized city until reaching every destination cleanly."
          ],
          diagram: {
            title: "Tree Hierarchy vs. Weighted Graph",
            content: `  Binary Search Tree:       Weighted Road Graph:
          [8]                [Home] --(5 min)--> [Cafe]
         /   \\                 |                    |
       [3]   [10]           (12 min)             (2 min)
                               v                    v
                             [Gym] <---(4 min)--- [Park]`,
            caption: "Trees enforce parent-child order; Graphs model rich real-world networks and road costs."
          },
          keyTakeaways: [
            "Balanced **Binary Search Trees** preserve `O(log N)` search/sort; **Heaps** surface highest-priority items cleanly.",
            "Use **BFS** on unweighted graphs, **DFS** for cycle/path exploration, and **Dijkstra** for shortest weighted routes."
          ]
        }
      ]
    },
    {
      slug: "recursion-sorting-greedy-dp",
      subjectSlug: "data-structures-algorithms",
      chapterNumber: "04",
      title: "Recursion, Sorting, Greedy & Dynamic Programming",
      subtitle: "Four classic problem-solving blueprints—and knowing when overlapping subproblems need caching.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Demystify Recursion with base cases, compare Merge Sort vs. Quick Sort, see when Greedy short-cuts fail, and learn Dynamic Programming with simple memoization.",
      sections: [
        {
          heading: "1. Recursion & Fast Sorting (`Merge Sort` vs. `Quick Sort`)",
          id: "recursion-sorting",
          content: [
            "**Recursion** solves a big problem by letting a function solve a slightly smaller slice of the exact same problem until hitting a stopping **Base Case** (never forget the Base Case—otherwise the Call Stack overflows!).",
            "Both top sorting algorithms use **Divide & Conquer**:",
            "• **Merge Sort:** Splits lists in half cleanly, sorts each side, and zips sorted halves together—guaranteeing reliable `O(N log N)` worst-case speed, though needing `O(N)` extra scratch memory.",
            "• **Quick Sort:** Picks a pivot element, places smaller items left and larger items right in place—blazingly fast in practice (`O(N log N)` average with low memory), though poor pivots risk rare `O(N²)` worst cases unless randomized."
          ]
        },
        {
          heading: "2. Greedy Algorithms vs. Dynamic Programming (DP)",
          id: "greedy-vs-dp",
          content: [
            "• **Greedy Approach:** Always grabs the best immediate step right now without looking back—fast and clean when local best equals global best (like making standard change with US coins or connecting minimum spanning cables).",
            "• **Dynamic Programming (DP):** When greedy shortcuts pick wrong (say coins valued `{1, 3, 4}` making `6`—greedy picks `4 + 1 + 1 = 3 coins`, while smart choice is `3 + 3 = 2 coins`!) and subproblems repeat endlessly, **DP caches solved smaller answers** (**Memoization** top-down or **Tabulation** bottom-up) so each subproblem is computed exactly once, collapsing exponential `O(2^N)` slowness into crisp polynomial speed."
          ],
          codeSnippet: {
            language: "python",
            code: `# Classic Dynamic Programming (Memoization): Fibonacci without redundant recalculation
def fib(n, memo={}):
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]`,
            caption: "Caching already-computed values inside `memo` cuts Fibonacci from slow `O(2^N)` down to crisp `O(N)`."
          },
          keyTakeaways: [
            "**Merge Sort** guarantees `O(N log N)` always; **Quick Sort** shines in-place on average.",
            "Reach for **Dynamic Programming** whenever a problem repeats overlapping sub-calculations."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Choosing the Right Data Structure",
      headers: ["Need", "Best Structure", "Typical Speed"],
      rows: [
        ["Fast lookup by exact key/ID", "**Hash Table / Map**", "`O(1)` average lookup & insert"],
        ["Sorted order + fast range searches", "**Balanced BST / B-Tree**", "`O(log N)` search, insert, range scan"],
        ["Always grab smallest/urgent item", "**Binary Heap (Priority Queue)**", "`O(1)` peek min, `O(log N)` push/pop"],
        ["Strict recent-first undo history", "**Stack (`LIFO`)**", "`O(1)` push & pop"],
        ["Fair first-come task buffer", "**Queue (`FIFO`)**", "`O(1)` enqueue & dequeue"]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Check Balanced Parentheses with a Stack",
      difficulty: "Beginner",
      objective: "Write a function verifying whether strings like `'{[()]}'` or `'([)]'` close brackets cleanly in valid order.",
      steps: [
        "Loop through characters one by one.",
        "Whenever seeing `(`, `[`, or `{`, push it onto a Stack list.",
        "Whenever seeing a closing bracket `)`, `]`, or `}`, pop the top item and check that both match.",
        "Confirm the Stack finishes completely empty at the end."
      ]
    },
    {
      title: "Exercise 02: Climb Stairs with Dynamic Programming",
      difficulty: "Intermediate",
      objective: "Count how many ways a student can climb `N` stairs taking `1` or `2` steps at a time—first recursively, then caching results with DP.",
      steps: [
        "Notice reaching step `n` only comes from `n - 1` or `n - 2`, so `ways(n) = ways(n - 1) + ways(n - 2)`.",
        "Store base cases (`ways(1) = 1`, `ways(2) = 2`) and build upward in one `O(N)` loop instead of slow branching."
      ]
    }
  ],
  faqs: [
    {
      question: "Do software engineers really use Data Structures and Algorithms every day on the job?",
      answer: "You rarely implement a Red-Black Tree from scratch at work—standard libraries already include tuned Hash Maps, Arrays, and Heaps. However, understanding Big-O scaling and choosing the right data shape prevents writing accidentally slow `O(N²)` loops inside production APIs!"
    },
    {
      question: "Which programming language is best for learning DSA?",
      answer: "Whichever language you already know best! **Python** lets you focus cleanly on problem logic without boilerplate syntax, while **TypeScript**, **Java**, or **C++** are equally great if you already write them daily."
    }
  ],
  externalReferences: [
    { title: "Grokking Algorithms (Aditya Bhargava)", type: "Book" },
    { title: "VisuAlgo: Animated Data Structures & Algorithms", type: "Tool" },
    { title: "Introduction to Algorithms (CLRS)", type: "Book" }
  ]
};
