import { LearnSubject } from "./types";

export const operatingSystemsSubject: LearnSubject = {
  slug: "operating-systems",
  title: "Operating Systems Architecture & Kernel Internals",
  shortTitle: "Operating Systems",
  domain: "Computer Science & Systems",
  tagline: "Discover how Windows, macOS, and Linux share CPU cores, protect memory, avoid frozen deadlocks, and organize files on disk.",
  description: "A clear, comprehensive guide to Operating Systems. Explore User Mode vs. Kernel Mode, Processes and Threads, CPU Scheduling algorithms, Mutexes and Deadlocks, Virtual Memory Paging with TLBs, and how File Systems map folders to disk blocks.",
  kicker: "Kernel & Systems",
  accentColor: "border-l-amber-600 dark:border-l-amber-400",
  badge: "Core Curriculum",
  estimatedPace: "~9 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why the OS Kernel sits between apps and hardware using System Calls and Hardware Interrupts",
    "Processes vs. Threads, Context Switching, and CPU Scheduling (FCFS, SJF, Round Robin)",
    "Concurrency race bugs, Mutexes, Semaphores, and the 4 Coffman conditions causing Deadlocks",
    "Virtual Memory magic: Paging, Page Tables, Translation Lookaside Buffers (TLB), and Page Faults",
    "How File Systems (`inodes`, directories, journaling) organize millions of bytes safely on SSDs",
  ],
  prerequisites: [
    "Basic knowledge of computer hardware (CPU, RAM memory, SSD hard drive)",
    "Basic coding familiarity (knowing how programs run line by line)",
  ],
  realWorldApplications: [
    {
      domain: "Cloud Servers & Containers",
      application: "Linux kernel namespaces, virtual memory, and fair schedulers let a single cloud server isolate dozens of customer apps safely.",
    },
    {
      domain: "Laptop & Phone Multitasking",
      application: "Your OS juggles browser tabs, video calls, music playback, and background file sync without one crashing app wiping out your whole computer.",
    },
    {
      domain: "Real-Time Embedded Controllers",
      application: "Real-Time Operating Systems (RTOS) in cars and medical scanners guarantee urgent braking or sensor readings run in predictable microseconds.",
    },
  ],
  chapters: [
    {
      slug: "os-kernel-system-calls",
      subjectSlug: "operating-systems",
      chapterNumber: "01",
      title: "The Operating System Kernel & System Calls",
      subtitle: "How the OS sits safely between user applications and raw CPU, RAM, and storage hardware.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Understand the core purpose of an Operating System, the boundary between restricted User Mode and privileged Kernel Mode, and how System Calls work.",
      sections: [
        {
          heading: "1. Why Programs Do Not Touch Hardware Directly",
          id: "user-vs-kernel-mode",
          content: [
            "Imagine if every app you installed—from a game to a PDF viewer—could write straight onto any spot on your hard drive or turn off Wi-Fi at will. One buggy line inside a calculator app could overwrite your entire photo folder!",
            "To keep computers safe and orderly, modern CPUs enforce two privilege modes:",
            "• **User Mode:** Normal everyday apps (Chrome, VS Code, Spotify) run here in a restricted sandbox. They cannot directly overwrite another app's RAM or touch raw SSD sectors.",
            "• **Kernel Mode:** The core **OS Kernel** (the boss of the operating system) runs here with full hardware access—controlling disk drives, Wi-Fi cards, memory chips, and CPU timers.",
            "When an app needs to open a file or send data over Wi-Fi, it politely asks the Kernel through a controlled doorway called a **System Call** (`read()`, `write()`, `open()`, `fork()`). Hardware **Interrupts** (from your keyboard, mouse, or network card) also tap the Kernel on the shoulder whenever urgent real-world events happen."
          ],
          diagram: {
            title: "User Apps Requesting Hardware via System Calls",
            content: `  [ User Mode ]    Chrome / Python App
                          |   (Calls open("notes.txt") -> System Call Trap)
  ========================v=================================================
  [ Kernel Mode ]  OS Kernel checks permissions & drivers
                          |
                          v
                   Physical CPU / RAM / NVMe SSD`,
            caption: "System Calls act as a strict security checkpoint between everyday apps and physical hardware."
          },
          keyTakeaways: [
            "The **OS Kernel** protects hardware by keeping regular apps confined inside **User Mode**.",
            "Apps access files, sockets, and memory strictly through controlled **System Calls**."
          ]
        },
        {
          heading: "2. Why System Call Switches Cost Microseconds",
          id: "syscall-cost",
          content: [
            "Crossing between User Mode and Kernel Mode requires saving CPU registers, flushing restricted permission checks, and switching privilege rings—making tiny frequent reads (`read(1_byte)` inside a million-iteration loop) far slower than buffered block I/O (`read(4096_bytes)` once). That is why high-throughput web servers and databases buffer disk/network writes intentionally in chunks."
          ]
        }
      ]
    },
    {
      slug: "processes-threads-cpu-scheduling",
      subjectSlug: "operating-systems",
      chapterNumber: "02",
      title: "Processes, Threads & CPU Scheduling",
      subtitle: "How your computer runs 80 programs at once on 8 cores—without letting interactive apps freeze.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Contrast isolated Processes against lightweight Threads, see what happens during a Context Switch, and compare FCFS, SJF, and Round Robin scheduling.",
      sections: [
        {
          heading: "1. Processes vs. Threads (Separate Houses vs. Shared Workshop)",
          id: "process-vs-thread",
          content: [
            "When you launch a browser and a spreadsheet app, the OS creates two **Processes**. Each Process acts like a locked house with its own protected memory space (code, heap, stack, and a **Process Control Block / PCB** tracking open files and CPU state). If one process crashes, neighbors survive cleanly.",
            "Within one app, doing only one task at a time would stall constantly. **Threads** act like helpers working inside the *same* house—sharing the same memory and open files while each helper tracks its own local stack and CPU registers. Switching between two threads inside one app is much faster than performing a full Process **Context Switch**, though shared variables need careful locking."
          ]
        },
        {
          heading: "2. How CPU Scheduling Picks Who Runs Next",
          id: "cpu-scheduling",
          content: [
            "Because far more threads want to run than you have physical CPU cores, the OS **Scheduler** flips rapidly among waiting threads every few milliseconds:"
          ],
          table: {
            title: "Classic CPU Scheduling Policies",
            headers: ["Algorithm", "How It Picks", "Strength", "Weakness"],
            rows: [
              ["FCFS (First-Come, First-Served)", "Runs jobs strictly in arrival order like a grocery line.", "Dead simple and zero starvation.", "**Convoy Effect:** One huge 10-second job traps tiny instant clicks waiting behind it."],
              ["SJF (Shortest Job First)", "Runs the quickest remaining job first.", "Minimizes average wait time mathematically.", "Impossible to know exact runtimes ahead of time; long jobs can starve."],
              ["Round Robin (RR)", "Gives every ready thread a fixed turn (time quantum, e.g., 10ms), then rotates.", "Responsive and fair for interactive apps.", "Picking too tiny a quantum wastes time switching (**Context Switch overhead**)."],
              ["Multi-Level Feedback Queue (MLFQ)", "Boosts interactive UI threads and moves heavy background CPU crunchers down.", "Powers real OSes (Windows/macOS/Linux CFS variants).", "More tuning parameters to avoid starving low-priority background work."]
            ]
          },
          keyTakeaways: [
            "**Processes** isolate memory strictly; **Threads** share process memory for fast concurrency.",
            "**Round Robin** and priority queues keep mouse clicks and audio smooth even during heavy background tasks."
          ]
        }
      ]
    },
    {
      slug: "concurrency-synchronization-deadlocks",
      subjectSlug: "operating-systems",
      chapterNumber: "03",
      title: "Concurrency, Locks & Avoiding Deadlocks",
      subtitle: "Stopping multi-threaded race bugs—and breaking circular traffic gridlocks safely.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "See how unsynchronized threads scramble shared counters, learn how Mutexes and Semaphores guard Critical Sections, and understand the 4 Coffman Deadlock rules.",
      sections: [
        {
          heading: "1. Race Conditions, Mutexes & Semaphores",
          id: "concurrency-locks",
          content: [
            "Imagine two bank app threads trying to withdraw `$10` from the same `$100` balance simultaneously. Thread A reads `$100`. Before Thread A saves `$90`, Thread B *also* reads `$100` and saves `$90`! Ten dollars vanished because both raced across an unprotected **Critical Section** (**Race Condition**).",
            "• **Mutex (Mutual Exclusion Lock):** Like a single restroom key hanging beside a door—only one thread holds the key at a time inside the Critical Section while others wait neatly in line.",
            "• **Semaphore:** Like a parking garage counter with `N` open spaces—up to `N` threads (such as 10 database connections) can enter concurrently before newcomers wait."
          ]
        },
        {
          heading: "2. Deadlocks: Four Conditions Creating Permanent Freeze",
          id: "deadlocks-coffman",
          content: [
            "Suppose Thread 1 locks **Printer** and waits for **Scanner**, while Thread 2 already locked **Scanner** and refuses to let go until it gets **Printer**. Neither can ever move—a frozen standoff called a **Deadlock**.",
            "A Deadlock happens *only* when all **4 Coffman Conditions** hold together: **1. Mutual Exclusion** (non-shareable resource), **2. Hold and Wait** (holding one item while asking for another), **3. No Preemption** (nobody can forcefully take a held lock), and **4. Circular Wait** (A waits on B, B waits on A). Breaking *any single rule* prevents Deadlock—most simply by **strict lock ordering** (every thread must always grab Lock 1 *before* Lock 2!)."
          ],
          keyTakeaways: [
            "Protect shared mutable state inside **Critical Sections** with **Mutexes** or **Semaphores** to avoid race conditions.",
            "Prevent **Deadlocks** reliably by breaking Circular Wait—always acquiring multiple locks in one consistent global order."
          ]
        }
      ]
    },
    {
      slug: "virtual-memory-paging-file-systems",
      subjectSlug: "operating-systems",
      chapterNumber: "04",
      title: "Virtual Memory, Paging & File Systems",
      subtitle: "How programs see endless tidy memory without knowing real RAM addresses—and how files live safely on SSDs.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Master Virtual Memory Paging, Page Tables, hardware TLB caches, LRU Page Replacement, and how File Systems map filenames through `inodes` to disk blocks.",
      sections: [
        {
          heading: "1. Virtual Memory & Paging (Giving Every App Its Own Address Map)",
          id: "virtual-memory-paging",
          content: [
            "If you open five giant apps needing `4GB` each on a `16GB` laptop, how does nothing crash immediately? Operating systems give every process its own tidy private **Virtual Address Space**—like giving every student an identical clean notebook numbered `Page 1, Page 2, ...` without telling them which real scattered physical shelf slots (**Frames**, typically `4KB` each) hold their pages in RAM.",
            "The CPU's **Memory Management Unit (MMU)** translates virtual addresses to physical RAM addresses instantly via a **Page Table**—cached in ultra-fast silicon called the **TLB (Translation Lookaside Buffer)** so translations happen in nanoseconds.",
            "If an app touches a page temporarily tucked onto disk swap space, the CPU raises a **Page Fault**; the OS quietly fetches that page back into RAM (evicting an unused **Least Recently Used / LRU** page if RAM is full) and resumes your program seamlessly."
          ]
        },
        {
          heading: "2. File Systems & Crash-Safe Journaling",
          id: "file-systems-inodes",
          content: [
            "To an SSD drive, there are no folders—just millions of numbered data blocks. A **File System** (like Linux `ext4`, Apple `APFS`, or Windows `NTFS`) creates the familiar illusion of named files and nested directories.",
            "Inside Unix/Linux systems, each file has an **`inode`** storing metadata (size, permissions, timestamps, and pointers listing exactly which disk blocks hold the file's data), while directories simply map human filenames (`resume.pdf`) to `inode` numbers. Modern systems also keep a **Journal (Write-Ahead Log)** so if your laptop battery dies mid-save, the OS replays or cleanly rolls back half-written metadata in seconds when restarting."
          ],
          keyTakeaways: [
            "**Virtual Memory & Paging** keep processes cleanly isolated and let apps exceed raw RAM via disk swap and **TLB** hardware caching.",
            "**File Systems** track file blocks via metadata (`inodes`) and guard against sudden power loss with **Journaling**."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Processes vs. Threads",
      headers: ["Trait", "Process", "Thread"],
      rows: [
        ["Memory Isolation", "Strict private virtual address space (safe if one crashes).", "Shares heap & code memory inside parent process (fast, needs locks)."],
        ["Creation Cost", "Slower (`fork()` allocates page tables & descriptors).", "Lightweight and quick to spawn."],
        ["Context Switch Speed", "Slower (must flush/switch memory maps & TLB context).", "Fast (shares same address space; switches stack & registers)."],
        ["Communication", "Requires IPC (Pipes, Sockets, Shared Memory segments).", "Direct via shared variables (protected with Mutexes)."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Inspect Live Processes & Threads on Your Computer",
      difficulty: "Beginner",
      objective: "Observe real OS scheduling, memory usage, and thread counts using built-in system tools.",
      steps: [
        "Open Activity Monitor (macOS), Task Manager -> Details/Performance (Windows), or run `top` / `htop` (Linux).",
        "Notice how many total processes and hundreds of threads sit ready while your CPU sits mostly idle waiting on timers or input.",
        "Spot your web browser's separate multi-process architecture—notice why closing one heavy tab frees memory cleanly."
      ]
    },
    {
      title: "Exercise 02: Spot a Potential Deadlock in Pseudocode",
      difficulty: "Intermediate",
      objective: "Trace two workers transferring balances between `AccountA` and `AccountB` simultaneously and fix their locking order.",
      steps: [
        "Write out Worker 1 calling `transfer(AccountA, AccountB, 50)` locking `A` first then waiting for `B`.",
        "Write out Worker 2 calling `transfer(AccountB, AccountA, 20)` locking `B` first then waiting for `A`.",
        "Fix both calls cleanly by always sorting lock order by ID (`lock(min(from, to))` before `lock(max(from, to))`)."
      ]
    }
  ],
  faqs: [
    {
      question: "Why does adding more RAM speed up a slow laptop so noticeably?",
      answer: "When physical RAM fills up, the operating system has to shuffle memory pages continuously back and forth to your slower SSD swap file (**thrashing**). Adding RAM keeps active apps and disk caches directly in fast memory instead of waiting on disk reads."
    },
    {
      question: "What is the difference between Concurrency and Parallelism?",
      answer: "**Concurrency** is structuring a program to manage multiple overlapping tasks cleanly (even switching rapidly on a single CPU core). **Parallelism** is physically executing multiple tasks at the exact same instant across separate CPU cores."
    }
  ],
  externalReferences: [
    { title: "Operating Systems: Three Easy Pieces (Remzi & Andrea Arpaci-Dusseau)", type: "Book" },
    { title: "Linux Kernel Documentation", type: "Official Docs" }
  ]
};
