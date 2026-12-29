import { LearnSubject } from "./types";

export const cloudComputingSubject: LearnSubject = {
  slug: "cloud-computing",
  title: "Cloud Computing Architecture & Distributed Systems",
  shortTitle: "Cloud Computing",
  domain: "Computer Science & Systems",
  tagline: "Learn how modern servers, containers, storage, and global networks run behind the scenes on the internet.",
  description: "A clear, step-by-step guide to cloud computing. Start with how physical servers evolved into on-demand cloud platforms, then explore service tiers (IaaS, PaaS, SaaS), containers, cloud storage, private networks (VPCs), and cloud security.",
  kicker: "Systems Architecture",
  accentColor: "border-l-sky-600 dark:border-l-sky-400",
  badge: "Primary Guide",
  estimatedPace: "~20 min reading · 6 Chapters (Self-paced practice optional)",
  totalChapters: 6,
  whatYouWillLearn: [
    "Why companies moved from owning physical servers to renting cloud computing power",
    "The 5 core rules (NIST standards) that define a true cloud service",
    "The difference between IaaS, PaaS, and SaaS—and who handles security at each level",
    "How Virtual Machines and Docker containers share one physical server safely",
    "How to choose between Block storage (EBS), Object storage (S3), and File storage (EFS)",
    "How private cloud networks (VPCs) use public and private subnets to protect databases",
    "How AWS, Microsoft Azure, and Google Cloud compare, plus how teams control cloud bills",
  ],
  prerequisites: [
    "Basic knowledge of how the internet works (IP addresses, domain names like DNS, and ports)",
    "Comfort using a computer terminal or command line",
    "General idea of how a website or app talks to a server",
  ],
  realWorldApplications: [
    {
      domain: "Video Streaming at Peak Hours",
      application: "Services like Netflix run on Amazon Web Services (AWS) across multiple regions. When millions of people open the app in the evening, automated cloud rules start extra servers in minutes, then turn them off late at night to save money.",
    },
    {
      domain: "Training Large AI Models",
      application: "AI labs rent thousands of specialized graphics chips (GPUs) in the cloud for a few weeks to train a model, along with massive storage for text and images, instead of buying millions of dollars of hardware upfront.",
    },
    {
      domain: "Banking & Reliable Records",
      application: "Many banks keep highly regulated account ledgers in private servers they control closely, while running customer mobile apps and search tools across public cloud servers for fast response times.",
    },
  ],
  chapters: [
    {
      slug: "introduction-evolution-characteristics",
      subjectSlug: "cloud-computing",
      chapterNumber: "01",
      title: "What Cloud Computing Is & How It Works",
      subtitle: "How computing changed from owning physical server rooms to renting resources like electricity.",
      readTime: "4 min read",
      difficulty: "Beginner",
      summary: "Learn why businesses stopped buying their own physical servers, what makes a system a true cloud platform, and how cloud servers differ from ordinary web hosting.",
      sections: [
        {
          heading: "1. From Server Rooms to Paying Like an Electric Bill",
          id: "evolution-utility",
          content: [
            "Before cloud computing existed, launching a popular website meant buying physical computers called servers. A company had to guess how much traffic it might get two or three years in the future, buy enough metal racks to handle that peak load, rent cooled rooms to house them, and hire staff to replace broken parts.",
            "That old approach created two painful problems. First, most of those expensive machines sat nearly empty on quiet weekdays, which meant wasted upfront money—what businesses call **Capital Expenditure (CapEx)**. Second, if a sudden spike of visitors arrived on a holiday sale day, buying and wiring a new server took six to twelve weeks, so websites simply crashed.",
            "Cloud computing changed servers into a metered utility, much like the electricity in your home. You do not build a private power station behind your house just to turn on a lamp. You plug into the city power grid, use what you need today, and pay only for the units you consume—turning giant upfront hardware bills into flexible monthly **Operational Expenditure (OpEx)**."
          ],
          callout: {
            type: "note",
            title: "Plain English Check: What Is a Server?",
            text: "A server is simply a powerful computer without a monitor or keyboard, built to stay switched on 24 hours a day inside a data center so it can respond to requests from users around the world."
          }
        },
        {
          heading: "2. The 5 Rules That Define True Cloud Computing",
          id: "nist-characteristics",
          content: [
            "Not every website hosting plan is true cloud computing. The U.S. National Institute of Standards and Technology (**NIST**, Special Publication 800-145) wrote a clear standard listing five traits a platform must have to qualify as real cloud computing."
          ],
          table: {
            title: "The 5 NIST Cloud Characteristics Explained Simply",
            headers: ["Characteristic", "What It Means", "Everyday Example"],
            rows: [
              [
                "On-Demand Self-Service",
                "You can create a new server or database yourself in seconds using a website or command, without calling customer support or waiting for staff.",
                "Clicking a button in AWS to start a new Linux server and getting a working machine in under a minute."
              ],
              [
                "Broad Network Access",
                "You can reach and control your cloud tools over the regular internet from any standard device.",
                "Checking server health or deploying updates from your laptop, office computer, or phone over HTTPS."
              ],
              [
                "Resource Pooling",
                "The cloud provider owns giant warehouses full of hardware and safely divides that pool among many customers at once (called multi-tenancy).",
                "Ten different startups running completely isolated databases on separate virtual slices of the same powerful storage rack."
              ],
              [
                "Rapid Elasticity",
                "Your setup can automatically grow bigger during busy hours and shrink back down when things quiet down.",
                "An online store growing from 4 servers to 40 during a flash sale, then dropping back to 4 that night."
              ],
              [
                "Measured Service",
                "Usage is tracked automatically so you pay precisely for the processing time, memory, and storage you actually use.",
                "Paying only for the exact seconds your code ran or the gigabytes stored during the month."
              ]
            ]
          }
        },
        {
          heading: "3. Cloud vs. Traditional Web Hosting",
          id: "cloud-vs-hosting",
          content: [
            "Beginners often ask how a cloud platform like AWS differs from a traditional Virtual Private Server (VPS) or shared website host. The biggest difference is what happens when hardware breaks.",
            "In traditional hosting, your website lives on one specific physical machine in a rack. If that computer's power supply or hard drive dies, your website goes down until a technician swaps out the broken part.",
            "In a true cloud environment, your workload is not welded to a single physical computer. Your virtual server runs on a pool of linked machines backed by shared network storage. If one physical server fails, the cloud management software automatically moves your virtual machine to a healthy neighbor—often before your visitors notice anything."
          ],
          callout: {
            type: "key-concept",
            title: "Pets vs. Cattle: How Cloud Engineers Think About Servers",
            text: "Years ago, engineers treated servers like **Pets**. Each server had a special name (like `mars-db`), custom hand-typed settings, and caused panic if it got sick. Cloud engineers treat servers like **Cattle**. Every server is built automatically from the same blueprint, numbered instead of named, and replaced in seconds if anything goes wrong."
          },
          keyTakeaways: [
            "Cloud computing lets you rent computing power on demand instead of buying physical servers months ahead of time.",
            "A real cloud platform satisfies all 5 NIST rules: self-service, broad network access, resource pooling, rapid elasticity, and metered billing.",
            "Unlike single-box hosting, cloud workloads can shift smoothly across healthy machines when hardware fails."
          ]
        }
      ]
    },
    {
      slug: "service-models-iaas-paas-saas",
      subjectSlug: "cloud-computing",
      chapterNumber: "02",
      title: "IaaS, PaaS, SaaS & Security Responsibilities",
      subtitle: "How much control do you want, and who secures each piece of your system?",
      readTime: "4 min read",
      difficulty: "Beginner",
      summary: "Learn the three main types of cloud services, see how much server work each handles for you, and understand the Shared Responsibility Model for keeping data safe.",
      sections: [
        {
          heading: "1. The Three Cloud Service Models",
          id: "abstraction-stack",
          content: [
            "Running software online involves a stack of nine moving parts: the building, physical cables, server hardware, virtualization software, operating system, programming runtime (like Node.js or Python), helper middleware, your application code, and your users' data.",
            "You can think of the three cloud models (**IaaS**, **PaaS**, and **SaaS**) like eating pizza. You can buy raw ingredients and bake at home, order a baked pizza delivered to your table, or walk into a restaurant where everything is prepared and cleaned up for you. Each step trades low-level control for convenience."
          ],
          diagram: {
            title: "Who Manages What Across Cloud Tiers",
            content: `  [ You Manage ]          [ Cloud Provider Manages ]

  On-Premise:  Building -> Hardware -> OS -> Code -> Data   (Nothing managed by vendor)
  IaaS:        OS -> Runtime -> App Code -> Data          | Building, Hardware, Hypervisor
  PaaS:        App Code -> Data                           | Building, Hardware, Hypervisor, OS, Runtime
  SaaS:        Your Account & Content                     | Everything Else (Full Application)`,
            caption: "Moving from IaaS to SaaS reduces your maintenance work while giving the provider more control."
          },
          table: {
            title: "IaaS vs. PaaS vs. SaaS at a Glance",
            headers: ["Model", "What You Handle", "What the Provider Handles", "Common Examples"],
            rows: [
              [
                "IaaS (Infrastructure as a Service)",
                "Operating system updates, security patches, firewall settings, your software, and backups.",
                "Buildings, electricity, cooling, physical disks, network cables, and virtual machine software.",
                "AWS EC2, Google Compute Engine, Azure VMs, DigitalOcean Droplets."
              ],
              [
                "PaaS (Platform as a Service)",
                "Your application source code, settings (environment variables), and database design.",
                "Everything in IaaS plus OS updates, runtime setup (Node.js, Python), and auto-scaling.",
                "Vercel, Heroku, Render, Google App Engine, AWS Elastic Beanstalk."
              ],
              [
                "SaaS (Software as a Service)",
                "Adding your users, setting passwords, and managing your own files or data inside the app.",
                "The entire product—hardware, updates, bug fixes, backups, and uptime.",
                "Gmail, Google Docs, Microsoft 365, Canva, Slack, GitHub."
              ]
            ]
          }
        },
        {
          heading: "2. The Shared Responsibility Model",
          id: "shared-responsibility",
          content: [
            "One of the most common mistakes beginners make in the cloud is assuming, 'Since my app is on AWS or Google Cloud, they handle all the security.' That mistake causes major data leaks every year.",
            "Cloud security works as a partnership called the **Shared Responsibility Model**. Think of renting an apartment in a secure building: the landlord locks the front lobby and fixes broken elevators, while you are still responsible for locking your apartment door and not giving copies of your key to strangers.",
            "• **Security OF the Cloud (The Provider's Job):** Locking physical data centers, guarding server rooms, replacing failing drives, and keeping the core network and virtualization layer safe.",
            "• **Security IN the Cloud (Your Job):** Managing user permissions (**IAM**), setting firewall rules so private databases are not open to the public internet, enabling HTTPS encryption, and keeping passwords or API keys secret."
          ],
          codeSnippet: {
            language: "json",
            code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadOnlyAccessToEditorialAssets",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::production-editorial-assets",
        "arn:aws:s3:::production-editorial-assets/*"
      ]
    }
  ]
}`,
            caption: "An AWS IAM permission rule following 'Least Privilege': this account can read files in one folder, but cannot delete or modify anything."
          },
          keyTakeaways: [
            "Choose **IaaS** when you need full OS control, **PaaS** when you just want to deploy code fast, and **SaaS** when you only need a ready-made tool.",
            "The cloud provider guards the data center ('Security OF the Cloud'), while you guard your own settings, passwords, and permissions ('Security IN the Cloud').",
            "Always follow the Principle of Least Privilege: give every user and app only the minimum permissions needed to do its job."
          ]
        }
      ]
    },
    {
      slug: "deployment-models-public-private-hybrid",
      subjectSlug: "cloud-computing",
      chapterNumber: "03",
      title: "Public, Private, Hybrid & Multi-Cloud Setups",
      subtitle: "Deciding where your infrastructure should live based on cost, privacy, and rules.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Compare the four common ways organizations place their cloud systems—from shared public platforms to private data centers and mixed setups.",
      sections: [
        {
          heading: "1. Choosing Where Your Cloud Runs",
          id: "deployment-topologies",
          content: [
            "Once a team chooses IaaS or PaaS, the next decision is where those servers actually live and who else shares the facility. This choice is called the **deployment model**.",
            "• **Public Cloud:** The hardware belongs to a giant provider like AWS, Microsoft Azure, or Google Cloud, and is shared safely across millions of customers. You get fast setup, global reach, and pay-as-you-go pricing without buying hardware.",
            "• **Private Cloud:** A cloud system built exclusively for one organization. It can live inside the company's own building or in a locked-off section of a vendor facility. Hospitals, defense agencies, and large banks often use this when strict laws forbid sharing infrastructure.",
            "• **Hybrid Cloud:** A bridge connecting an organization's private servers with a public cloud through fast, encrypted private cables or VPN tunnels. A retailer might store sensitive customer payment history in its private vault while bursting website traffic onto public cloud servers during holiday sales.",
            "• **Multi-Cloud:** Deliberately using two or more different public cloud providers together. For instance, a startup might host its main website on AWS while using Google BigQuery for analytics, or avoid putting every egg in one vendor's basket."
          ],
          table: {
            title: "How to Choose a Cloud Deployment Model",
            headers: ["Setup", "How You Pay", "Setup Effort", "Best Fit For"],
            rows: [
              ["Public Cloud", "Pay only for what you use (OpEx)", "Low — ready in minutes", "Startups, SaaS apps, websites, fast-growing products"],
              ["Private Cloud", "High upfront hardware + upkeep", "High — requires in-house admins", "Banks, government agencies, strict privacy regulations"],
              ["Hybrid Cloud", "Mix of owned hardware & cloud bills", "Medium to High", "Older companies moving gradually to the cloud"],
              ["Multi-Cloud", "Separate bills across vendors", "High — needs cross-platform skills", "Teams picking best tools from each vendor or avoiding lock-in"]
            ]
          },
          keyTakeaways: [
            "**Public clouds** give the lowest entry cost and fastest growth path for most software teams.",
            "**Private clouds** maximize isolation for regulated industries at a higher upkeep cost.",
            "**Hybrid** connects existing in-house servers to public clouds; **Multi-cloud** combines multiple public providers."
          ]
        }
      ]
    },
    {
      slug: "virtualization-containers-docker-kubernetes",
      subjectSlug: "cloud-computing",
      chapterNumber: "04",
      title: "Virtual Machines, Docker Containers & Kubernetes",
      subtitle: "How one physical server safely runs dozens of separate apps side by side.",
      readTime: "4 min read",
      difficulty: "Intermediate",
      summary: "Learn how hypervisors slice up physical hardware into virtual machines, why Docker containers became so popular, and what problem Kubernetes solves.",
      sections: [
        {
          heading: "1. Virtual Machines & Hypervisors",
          id: "hypervisors-explained",
          content: [
            "A modern cloud server might have 128 processor cores and 512 gigabytes of memory. Almost no single website needs that whole machine at once. To avoid wasting capacity, cloud providers split one physical computer into many independent **Virtual Machines (VMs)**.",
            "The referee that makes this split possible is called a **Hypervisor** (or Virtual Machine Monitor). It intercepts requests for the CPU, memory, and hard drive so each VM acts as if it owns a complete computer all to itself.",
            "• **Type 1 (Bare-Metal) Hypervisors:** Installed directly on the physical machine without Windows or macOS underneath—for example, KVM (used by AWS and Google Cloud), VMware ESXi, or Microsoft Hyper-V. Because nothing stands in the way, they run very fast and power real data centers.",
            "• **Type 2 (Hosted) Hypervisors:** Installed like a regular desktop program on your laptop—such as VirtualBox or VMware Workstation. These are great for testing Linux on a Windows or Mac laptop, though slower than Type 1."
          ]
        },
        {
          heading: "2. Why Containers Changed Software Deployment",
          id: "containers-vs-vms",
          content: [
            "Virtual machines solved hardware sharing, yet they still carry heavy baggage. Every VM must bundle a full copy of an operating system (often 2GB to 10GB), boot up from scratch like a real PC, and reserve a chunk of RAM even when idle.",
            "**Containers** (popularized by **Docker**) take a lighter approach. Instead of pretending to be an entire separate hardware machine with its own OS, containers share the host computer's single Linux operating system core (its **kernel**), while keeping each app in a locked room.",
            "Two built-in Linux features make containers safe and fast:",
            "• **Namespaces (Privacy Walls):** Give each app its own private list of running programs, file folders, and network ports so one app cannot see or touch another.",
            "• **Control Groups / cgroups (Resource Limits):** Act like circuit breakers that stop one buggy app from hogging 100% of the server's CPU or memory and crashing its neighbors.",
            "Because containers skip booting a whole extra operating system, they shrink from gigabytes down to megabytes and start in less than a second. Once your team runs dozens or hundreds of containers across many machines, an orchestrator like **Kubernetes** steps in to automatically place containers onto healthy servers, restart crashed ones, and balance user traffic."
          ],
          diagram: {
            title: "Virtual Machines vs. Containers on One Server",
            content: `  [ Virtual Machines ]                     [ Docker Containers ]
  +--------+  +--------+                   +--------+  +--------+
  | App A  |  | App B  |                   | App A  |  | App B  |
  | Full   |  | Full   |                   | Libs   |  | Libs   |
  | Guest  |  | Guest  |                   +--------+  +--------+
  |   OS   |  |   OS   |                   |   Container Engine   |
  +--------+  +--------+                   +--------------------+
  |     Hypervisor     |                   |   Shared Host OS   |
  +--------------------+                   +--------------------+
  |  Physical Server   |                   |  Physical Server   |`,
            caption: "VMs run a separate OS for every app; containers share one host OS for faster startup and smaller sizes."
          },
          codeSnippet: {
            language: "dockerfile",
            code: `# Stage 1: Build the Next.js app using full tooling
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Copy only the finished app into a tiny final image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]`,
            caption: "A multi-stage Dockerfile: build tools stay in Stage 1 so the final container shipped to production stays clean and small."
          },
          keyTakeaways: [
            "**Hypervisors** divide one physical computer into multiple isolated Virtual Machines, each with its own full operating system.",
            "**Docker containers** share the host Linux kernel using Namespaces (isolation) and cgroups (CPU/memory limits), making them tiny and instant to launch.",
            "**Kubernetes** manages large fleets of containers automatically—restarting failed apps and spreading work across servers."
          ]
        }
      ]
    },
    {
      slug: "cloud-storage-networking-vpc",
      subjectSlug: "cloud-computing",
      chapterNumber: "05",
      title: "Cloud Storage & Private Networks (VPC)",
      subtitle: "Choosing the right kind of storage and keeping databases hidden inside private subnets.",
      readTime: "3 min read",
      difficulty: "Intermediate",
      summary: "Learn the difference between Block, Object, and File storage, and see how a Virtual Private Cloud shields internal databases from direct internet attacks.",
      sections: [
        {
          heading: "1. Three Types of Cloud Storage: Block, Object & File",
          id: "storage-taxonomy",
          content: [
            "In everyday life, you store different things in different places—keys in your pocket, winter coats in numbered warehouse boxes, and shared forms in an office cabinet. Cloud storage works the same way. Picking the wrong type makes your app slow or drives up costs unnecessarily."
          ],
          table: {
            title: "Block vs. Object vs. File Storage",
            headers: ["Storage Type", "How It Works", "Everyday Comparison", "Best Used For", "Cloud Examples"],
            rows: [
              [
                "Block Storage",
                "Acts like a fast internal SSD plugged directly into one virtual server.",
                "The hard drive inside your personal laptop.",
                "Databases (PostgreSQL, MySQL) and operating systems needing ultra-fast reads and writes.",
                "Amazon EBS, Azure Managed Disks"
              ],
              [
                "Object Storage",
                "Stores each file (an 'object') with a unique web address and description inside a flat bucket.",
                "A valet storage warehouse: hand over a labeled box and get a claim ticket.",
                "Photos, videos, backups, PDFs, and AI training datasets at unlimited scale.",
                "Amazon S3, Google Cloud Storage, Cloudflare R2"
              ],
              [
                "File Storage",
                "Classic shared folders and subfolders that hundreds of servers can open at the same time.",
                "A shared office network drive everyone in a team can open together.",
                "Shared content folders, team assets, and legacy apps expecting regular folder paths.",
                "Amazon EFS, Azure Files"
              ]
            ]
          }
        },
        {
          heading: "2. How a Virtual Private Cloud (VPC) Protects Your Apps",
          id: "vpc-architecture",
          content: [
            "A **Virtual Private Cloud (VPC)** is your own private, fenced-off neighborhood inside a public cloud provider's network. Other companies on the same cloud cannot sniff your internal network traffic unless you explicitly open a door.",
            "To keep sensitive data safe, engineers split a VPC into two kinds of zones—just like a well-designed office building:",
            "• **Public Subnets (The Front Lobby):** Hold tools meant to meet visitors from the internet, such as Load Balancers (traffic directors) and Web Gateways. They connect directly to the public internet through an **Internet Gateway**.",
            "• **Private Subnets (Locked Back Rooms):** Hold your core application servers and customer databases. They have **no direct incoming path** from the public internet, so hackers scanning random IP addresses cannot reach your database directly.",
            "• **NAT Gateways (The Outbound Mail Slot):** Sometimes a database server inside a locked private room needs to reach out to download a security update. A **NAT Gateway** lets private servers send requests *out* to the internet while blocking outsiders from starting connections *in*."
          ],
          diagram: {
            title: "Public vs. Private Subnet Traffic Flow",
            content: `  Internet Users
        |
        v
  [ Internet Gateway ]
        |
        +---> [ Public Subnet ]  (Load Balancer & NAT Gateway)
                    |
                    v  (Allowed internal traffic only)
              [ Private Subnet ] (App Servers & Databases - hidden from public web)`,
            caption: "Users reach the front door in the Public Subnet; databases stay locked inside the Private Subnet."
          },
          keyTakeaways: [
            "Use **Block storage** for high-speed databases, **Object storage** for media and backups, and **File storage** when many servers need shared folders.",
            "A **VPC** isolates your cloud network from every other customer.",
            "Place load balancers in **Public Subnets** and lock your databases inside **Private Subnets**."
          ]
        }
      ]
    },
    {
      slug: "major-platforms-security-future",
      subjectSlug: "cloud-computing",
      chapterNumber: "06",
      title: "AWS vs. Azure vs. GCP & Controlling Cloud Costs",
      subtitle: "Comparing the top cloud providers and preventing surprise monthly bills.",
      readTime: "3 min read",
      difficulty: "Advanced",
      summary: "Understand the real strengths of AWS, Microsoft Azure, and Google Cloud, and learn practical habits for keeping cloud spending under control.",
      sections: [
        {
          heading: "1. Comparing the Big Three Cloud Providers",
          id: "big-three-comparison",
          content: [
            "Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP) all provide the core building blocks—virtual servers, object buckets, private networks, and managed databases. However, each platform has clear strengths depending on what your team is building."
          ],
          table: {
            title: "AWS vs. Azure vs. Google Cloud",
            headers: ["Provider", "Core Strengths", "Well-Known Services", "Who Uses It Most"],
            rows: [
              [
                "Amazon Web Services (AWS)",
                "First major cloud platform; biggest selection of services, tutorials, and global data centers.",
                "EC2 (servers), S3 (storage), Lambda (serverless functions), RDS (databases).",
                "Startups, web companies, and engineering teams wanting maximum service choices."
              ],
              [
                "Microsoft Azure",
                "Connects smoothly with Windows Server, Office 365, and Microsoft enterprise login tools.",
                "Entra ID (login), Azure VMs, Azure OpenAI Service, Azure SQL.",
                "Large established companies, banks, and schools already running Microsoft software."
              ],
              [
                "Google Cloud (GCP)",
                "Fast private fiber network around the globe, standout big-data tools, and strong Kubernetes/AI support.",
                "BigQuery (analytics), Google Kubernetes Engine (GKE), Cloud Run, Vertex AI.",
                "Data teams, AI startups, and engineers running container-based apps."
              ]
            ]
          }
        },
        {
          heading: "2. Keeping Cloud Bills Under Control (FinOps)",
          id: "cloud-finops",
          content: [
            "Because starting a cloud server takes one click or one line of code, forgetting to shut down test machines can quickly turn into a painful bill. Many teams wake up surprised by charges from unused servers, leftover hard drives, or forgotten data transfers.",
            "To prevent bill shock, modern teams practice **FinOps (Financial Operations)**—tracking cloud costs closely right alongside speed and reliability. Here are the simplest habits that save money right away:",
            "• **Set Billing Alerts:** Create automatic email warnings at 50%, 80%, and 100% of your monthly budget before bills spiral.",
            "• **Commit for Steady Workloads:** If a server needs to stay on 24/7 all year, buying a 1-year or 3-year commitment (**Reserved Instances** or **Savings Plans**) often cuts prices by 40% to 65% compared to pay-per-hour rates.",
            "• **Archive Cold Files Automatically:** Move old logs or backups you rarely open from expensive standard S3 storage to low-cost archival storage (**Glacier**) using automatic expiration rules."
          ],
          keyTakeaways: [
            "**AWS** leads in breadth of tools, **Azure** excels for Microsoft-based enterprises, and **GCP** shines in data analytics and container platforms.",
            "**FinOps** helps engineering teams avoid surprise bills through budget alerts, cleaning up idle servers, committing to predictable capacity, and archiving old files."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Virtual Machines vs. Containers vs. Serverless Functions",
      headers: ["Feature", "Virtual Machines (AWS EC2)", "Containers (Docker / Kubernetes)", "Serverless (AWS Lambda)"],
      rows: [
        ["What Is Shared", "Physical hardware via a Hypervisor", "One host operating system kernel", "Everything—you upload just one function"],
        ["Startup Speed", "1 to 5 minutes (full OS boot)", "Under 1 to 2 seconds", "50 to 500 milliseconds"],
        ["Idle Cost", "You pay 24/7 while the VM is on", "High density; multiple apps share one server", "Zero cost when nobody runs the function"],
        ["Your Upkeep", "Must patch the OS and install updates", "Must maintain container images", "Minimal—provider runs and scales it"],
        ["Run Time Limit", "Runs continuously as long as needed", "Runs continuously as needed", "Best for quick jobs (15-minute limit on AWS Lambda)"]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Host a Static Website Safely with Amazon S3 & CloudFront",
      difficulty: "Beginner",
      objective: "Put a basic HTML/CSS website online using S3 storage, speed it up worldwide with a CloudFront CDN, and keep the S3 storage bucket locked from direct public tampering.",
      steps: [
        "Create a private Amazon S3 bucket and upload your `index.html` and stylesheet files.",
        "Keep 'Block All Public Access' turned ON so visitors cannot bypass your CDN.",
        "Create a CloudFront distribution pointing to your S3 bucket as its source (origin).",
        "Turn on Origin Access Control (OAC) in CloudFront so only CloudFront is allowed to read files from the bucket.",
        "Open your new CloudFront HTTPS link in a browser and confirm your page loads quickly."
      ],
      solutionHints: "Remember to set 'Default Root Object' to `index.html` in CloudFront settings; otherwise, visiting the main domain without `/index.html` may return an access denied message."
    },
    {
      title: "Exercise 02: Sketch a Two-Zone Private Cloud Network (VPC)",
      difficulty: "Intermediate",
      objective: "Design a secure network plan using `10.0.0.0/16` so web servers face the public internet while your database stays unreachable from outside.",
      steps: [
        "Allocate a VPC with IP range `10.0.0.0/16` (providing over 65,000 private addresses).",
        "Carve out Public Subnet A (`10.0.1.0/24`) and attach a route to an Internet Gateway (`0.0.0.0/0`).",
        "Carve out Private Subnet A (`10.0.2.0/24`) with no direct path to the Internet Gateway.",
        "Place a NAT Gateway inside Public Subnet A so Private Subnet A can fetch security updates outbound.",
        "Write firewall rules (Security Groups): allow web ports `80` and `443` from anywhere into the web server, and allow database port `5432` ONLY from the web server's Security Group."
      ]
    }
  ],
  faqs: [
    {
      question: "Is the cloud always cheaper than owning physical servers?",
      answer: "No. The cloud saves money when traffic changes quickly, when you are launching something new, or when you want to avoid giant upfront bills. However, if a mature company runs huge, predictable workloads 24/7 with zero growth spikes, owning or leasing dedicated physical hardware can sometimes cost much less over several years."
    },
    {
      question: "What is the difference between High Availability and Disaster Recovery?",
      answer: "High Availability (HA) keeps your app running automatically during everyday problems—like placing backup servers in two nearby buildings so if one power supply dies, traffic shifts instantly. Disaster Recovery (DR) is your emergency plan for rare, massive outages—like an entire city losing power or an earthquake—where you restore copies in another part of the country."
    },
    {
      question: "Why do developers prefer containers over Virtual Machines for smaller services?",
      answer: "Containers share one operating system instead of booting a whole copy for every small service. That makes them much smaller, far faster to start, and guarantees your code behaves the exact same way on your laptop as it does in the cloud."
    }
  ],
  relatedArticleSlugs: ["building-your-first-ai-workflow", "future-of-ai-agents-productivity"],
  externalReferences: [
    { title: "NIST SP 800-145: Official Definition of Cloud Computing", type: "Specification" },
    { title: "AWS Well-Architected Framework", type: "Official Docs" },
    { title: "Google Cloud Architecture Framework", type: "Official Docs" },
  ]
};
