import { LearnSubject } from "./types";

export const computerNetworksSubject: LearnSubject = {
  slug: "computer-networks",
  title: "Computer Networks & Internet Protocols",
  shortTitle: "Computer Networks",
  domain: "Computer Science & Systems",
  tagline: "Follow how photos, video calls, and webpages break into tiny packets, find routes across continents, and arrive intact.",
  description: "A friendly yet thorough guide to Computer Networks. Learn the OSI and TCP/IP layers, IPv4 subnetting and NAT vs. IPv6, reliable TCP vs. live UDP, and how DNS, BGP routing, HTTP/2, and HTTP/3 (QUIC) run the modern internet.",
  kicker: "Networking & Protocols",
  accentColor: "border-l-cyan-600 dark:border-l-cyan-400",
  badge: "Core Curriculum",
  estimatedPace: "~9 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why networks split jobs across the 7-layer OSI model and 4-layer TCP/IP stack",
    "Local MAC addresses (Switches) vs. global IP addresses (Routers) and Packet Encapsulation",
    "IPv4 addressing, binary subnet masks, CIDR notation (`/24`, `/16`), NAT, and IPv6",
    "Transport layer tradeoffs: TCP reliability (3-way handshake, congestion control) vs. fast UDP",
    "How DNS resolves names, how BGP routes global ISPs, and why HTTP/3 (QUIC) speeds up web apps",
  ],
  prerequisites: [
    "Basic familiarity with home Wi-Fi routers and web browsers",
    "Simple understanding of binary numbers (`0` and `1`) helpful for subnetting",
  ],
  realWorldApplications: [
    {
      domain: "Global Content & Cloud Backbones",
      application: "BGP routers dynamically steer terabits of traffic around broken undersea fiber cables within seconds so websites stay reachable worldwide.",
    },
    {
      domain: "Video Calls, Gaming & Live Sports",
      application: "Zoom, WebRTC, and multiplayer servers rely on UDP so late audio/video packets are skipped cleanly instead of pausing live conversations.",
    },
    {
      domain: "Home Wi-Fi & Mobile Networks",
      application: "Network Address Translation (NAT) lets dozens of phones, TVs, and laptops inside one home share a single public internet address smoothly.",
    },
  ],
  chapters: [
    {
      slug: "osi-model-tcp-ip-stack",
      subjectSlug: "computer-networks",
      chapterNumber: "01",
      title: "The OSI Model, TCP/IP & Packet Encapsulation",
      subtitle: "How messages wrap inside nested layers like envelopes to travel cleanly across copper, Wi-Fi, and fiber.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Demystify the 7-layer OSI reference model and 4-layer TCP/IP stack using the postal analogy, and tell Ethernet switches apart from IP routers.",
      sections: [
        {
          heading: "1. Why Networks Are Built in Layers",
          id: "osi-layers",
          content: [
            "Sending a voice message from a phone on subway Wi-Fi to a server across the ocean requires vastly different skills: radio wave physics, local router handoffs, cross-continent addressing, checking for lost bytes, encrypting secrets, and displaying clean UI.",
            "Rather than bundling all of that into one giant rigid program, engineers split communication into clean **layers**. Each layer solves one focused job—allowing hardware teams to upgrade Wi-Fi 7 chips without breaking existing websites!"
          ],
          table: {
            title: "The 7 OSI Layers Mapped to Everyday TCP/IP",
            headers: ["OSI Layer", "TCP/IP Equivalent", "Main Job", "Real Examples"],
            rows: [
              ["7. Application", "Application", "Gives user programs ready-to-use communication rules.", "HTTP, DNS, SMTP (email), SSH."],
              ["6. Presentation", "Application", "Translates formats, compression, and TLS encryption.", "UTF-8 text, JPEG, TLS/SSL."],
              ["5. Session", "Application", "Opens, tracks, and closes active communication sessions.", "API auth sessions, RPC states."],
              ["4. Transport", "Transport", "Breaks messages into numbered segments & manages ports/delivery.", "TCP (reliable), UDP (fast), QUIC."],
              ["3. Network", "Internet", "Picks global path across networks using **IP addresses**.", "IPv4, IPv6, Routers, ICMP (`ping`)."],
              ["2. Data Link", "Link", "Moves frames between directly connected devices using **MAC addresses**.", "Ethernet, Wi-Fi frames, Switches."],
              ["1. Physical", "Link", "Sends raw `1`s and `0`s as voltage, light flashes, or radio waves.", "Fiber optic glass, Cat6 copper cables."]
            ]
          }
        },
        {
          heading: "2. Switches (MAC) vs. Routers (IP) & Encapsulation",
          id: "encapsulation-devices",
          content: [
            "Notice two addresses every packet uses along its trip:",
            "• **MAC Address (Burned-in Serial Number):** Identifies a physical Wi-Fi or Ethernet card inside your local room or building (`AA:BB:CC:11:22:33`). **Network Switches** read MAC addresses to forward frames only to the exact plugged-in port.",
            "• **IP Address (Global Mailing Address):** Identifies which network and destination server worldwide should receive the packet (`142.250.190.14`). **Routers** read IP addresses to pass packets hop by hop from city to city.",
            "As data heads down the stack (**Encapsulation**), each layer wraps a small header label around the payload—and strips one label off at the destination (**Decapsulation**)."
          ],
          keyTakeaways: [
            "Layered protocols isolate radio/cable physics from software apps so either side can evolve independently.",
            "**Switches** forward locally via hardware **MAC addresses**; **Routers** guide traffic globally via **IP addresses**."
          ]
        }
      ]
    },
    {
      slug: "ip-addressing-subnetting-nat-ipv6",
      subjectSlug: "computer-networks",
      chapterNumber: "02",
      title: "IPv4 Addressing, Subnetting (CIDR), NAT & IPv6",
      subtitle: "How internet addresses split into network neighborhoods, why IPv4 ran out, and how NAT and IPv6 keep us connected.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Read CIDR subnet notation like `/24` confidently without confusing math, understand private vs. public IP ranges, and see why NAT and IPv6 exist.",
      sections: [
        {
          heading: "1. Reading IPv4 & CIDR Subnet Masks Clearly",
          id: "ipv4-cidr-subnetting",
          content: [
            "An **IPv4 address** is 32 bits written as four familiar numbers from `0` to `255` separated by dots—like `192.168.1.25`. Just like a phone number splits into **Area Code** (your neighborhood) and **Subscriber Number** (your house), every IP address splits into a **Network prefix** and a **Host ID**.",
            "**CIDR notation** (`192.168.1.0/24`) tells routers exactly how many bits from the left belong to the shared neighborhood:",
            "• **`/24` (Subnet mask `255.255.255.0`):** The first 24 bits (`192.168.1`) name the neighborhood; the remaining 8 bits (`2⁸ = 256` addresses, minus 2 reserved for network/broadcast = **254 usable devices**) belong to local laptops, phones, and printers.",
            "• **`/16` (Subnet mask `255.255.0.0`):** Leaves 16 host bits (`65,534` usable devices)—commonly used as the outer boundary of an entire AWS or GCP cloud VPC!"
          ]
        },
        {
          heading: "2. Why IPv4 Ran Out: Private IPs, NAT & IPv6",
          id: "nat-and-ipv6",
          content: [
            "32 bits allow roughly **4.3 billion** total IPv4 addresses—far too few for 8+ billion people carrying phones, smartwatches, servers, and thermostats. Two clever solutions prevented the internet from running out of addresses:",
            "• **Private IP Ranges + NAT:** Ranges like `192.168.x.x` and `10.x.x.x` can be reused safely inside millions of separate homes and offices worldwide. Your home router uses **NAT (Network Address Translation)**—sharing *one* public ISP address outward while keeping a quick lookup table matching each return reply to the right phone or laptop inside your living room.",
            "• **IPv6 (128-Bit Future):** Uses massive hexadecimal addresses like `2001:0db8:85a3::8a2e:0370:7334`—creating `3.4 x 10³⁸` addresses so every device on Earth can hold a clean unique global address without complicated NAT translation."
          ],
          keyTakeaways: [
            "In CIDR notation (`/24`), the number counts shared **network bits** from the left; fewer prefix bits mean a larger network.",
            "**NAT** lets whole households share one public IPv4 address using private `192.168.x.x` or `10.x.x.x` addresses; **IPv6** solves the 4.3-billion IPv4 limit permanently."
          ]
        }
      ]
    },
    {
      slug: "transport-layer-tcp-udp-congestion",
      subjectSlug: "computer-networks",
      chapterNumber: "03",
      title: "Transport Layer: TCP Reliability vs. UDP Speed",
      subtitle: "Ports, the 3-way handshake, flow control, and why both careful TCP and fast UDP matter.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn how port numbers separate apps on one server, trace TCP's 3-way handshake and packet recovery, and see why real-time media prefers UDP.",
      sections: [
        {
          heading: "1. Ports & The TCP 3-Way Handshake",
          id: "tcp-handshake-ports",
          content: [
            "If IP addresses deliver mail to the right apartment building, **Port Numbers** (`0–65535`) name the exact apartment door inside that server—for instance, `443` for HTTPS websites, `22` for SSH, and `5432` for PostgreSQL.",
            "**TCP (Transmission Control Protocol)** guarantees that zero bytes go missing or arrive scrambled:",
            "• **1. `SYN`:** Client knocks: *'Hi, let's connect starting at sequence #100.'*",
            "• **2. `SYN-ACK`:** Server replies: *'Got #100! I am ready starting at #500.'*",
            "• **3. `ACK`:** Client confirms: *'Got #500! Sending webpage request now.'*",
            "During transfer, TCP uses **Sliding Windows** (not overloading a weak phone receiver) and **Congestion Control** (backing off smoothly when routers drop packets on crowded links instead of causing traffic gridlock)."
          ]
        },
        {
          heading: "2. Why Live Apps Choose Connectionless UDP",
          id: "udp-tradeoffs",
          content: [
            "**UDP (User Datagram Protocol)** skips handshakes, skips delivery receipts, and skips waiting on re-sent packets. Think of tossing numbered postcards vs. waiting for signed registered mail.",
            "• **Strengths:** Tiny 8-byte header, zero handshake delay, and no **Head-of-Line Blocking** (one lost packet does not stall fresh live audio behind it).",
            "• **Limitations:** Apps using UDP must tolerate small gaps or handle custom retries themselves—which is exactly why Google built **QUIC** on top of UDP to power modern HTTP/3!"
          ],
          keyTakeaways: [
            "**Ports** identify specific running programs on a host (`443` HTTPS, `22` SSH, `53` DNS).",
            "Choose **TCP** for strict exact delivery (web files, APIs, banking); choose **UDP** when instant real-time flow matters most (live voice/video, gaming, DNS queries)."
          ]
        }
      ]
    },
    {
      slug: "application-protocols-dns-http3-routing",
      subjectSlug: "computer-networks",
      chapterNumber: "04",
      title: "DNS, HTTP Evolution (1.1 to HTTP/3) & BGP Routing",
      subtitle: "How browsers find domain names globally, speed up downloads, and route around broken fiber cables.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Follow the hierarchical DNS lookup chain, compare HTTP/1.1, HTTP/2, and HTTP/3 (QUIC), and see how OSPF and BGP connect independent ISPs into one global internet.",
      sections: [
        {
          heading: "1. How DNS Resolves Every Web Address",
          id: "dns-hierarchy",
          content: [
            "Every visit begins with the **Domain Name System (DNS)**. If your laptop cache does not already know the IP for `designthethought.com`, your **Recursive Resolver** (run by your ISP, Cloudflare `1.1.1.1`, or Google `8.8.8.8`) asks a tidy hierarchy:",
            "**1. Root Server** (*'Try `.com` servers at this IP'*) -> **2. Top-Level Domain (`.com`) Server** (*'Try `designthethought.com`'s authoritative DNS host'*) -> **3. Authoritative Name Server** (*'Here is the final IP! Cache it for `TTL` seconds'*)."
          ],
          diagram: {
            title: "Recursive DNS Resolution Chain",
            content: `  Browser -> [ Recursive Resolver ] --(1. Where is .com?)--> [ Root DNS ]
                        |
                        +--(2. Where is site.com?)--> [ .com TLD Server ]
                        |
                        +--(3. Give final IP!)------> [ Authoritative DNS ] --> Returns 76.76.21.21`,
            caption: "Caching results locally (using TTL timers) saves repeating this lookup on every click."
          }
        },
        {
          heading: "2. From HTTP/1.1 to HTTP/3 & Global Routing (OSPF vs. BGP)",
          id: "http-and-bgp",
          content: [
            "• **HTTP/1.1 -> HTTP/2 -> HTTP/3 (QUIC):** Older HTTP/1.1 downloaded images mostly one line at a time per connection. **HTTP/2** added **multiplexing** (streaming dozens of files simultaneously over one shared TCP link). **HTTP/3** switches from TCP to **QUIC over UDP**—shrinking connection setup delay, eliminating TCP head-of-line pauses when one Wi-Fi packet drops, and staying alive seamlessly as your phone switches from home Wi-Fi to 5G!",
            "• **Routing Inside vs. Between Networks:** Inside one company or university campus, **OSPF** calculates the fastest local links automatically. Across the entire planet connecting thousands of independent ISPs, banks, and cloud giants (**Autonomous Systems**), **BGP (Border Gateway Protocol)** acts as the internet's diplomatic highway map—announcing which network owns which IP ranges and re-routing traffic instantly when cables fail."
          ],
          keyTakeaways: [
            "**DNS** converts human names via Root -> TLD -> Authoritative lookups cached by `TTL` timers.",
            "**HTTP/3 (QUIC over UDP)** speeds up unstable wireless browsing compared to TCP-bound HTTP/2.",
            "**OSPF** routes inside one organization; **BGP** stitches thousands of global ISPs together."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "TCP vs. UDP vs. QUIC (HTTP/3)",
      headers: ["Protocol", "Connection Setup", "Packet Recovery", "Common Use Cases"],
      rows: [
        ["TCP", "3-Way Handshake (`SYN`, `SYN-ACK`, `ACK`)", "Built-in ordering & automatic retries", "HTTP/1.1, HTTP/2, SSH, SQL connections, file transfers."],
        ["UDP", "None (stateless, immediate send)", "None (drops late packets silently)", "Live Zoom/WebRTC calls, online games, DNS queries."],
        ["QUIC (over UDP)", "Combined encrypted handshake in 0–1 round trips", "Independent streams without cross-stream stall", "HTTP/3 modern web browsing on mobile & flaky Wi-Fi."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Trace Real Packets & DNS in Your Terminal",
      difficulty: "Beginner",
      objective: "Use free built-in diagnostic tools (`ping`, `nslookup` or `dig`, and `tracert` / `traceroute`) to inspect how packets leave your laptop.",
      steps: [
        "Run `nslookup example.com` (or `dig example.com`) to view the exact IPv4 (`A`) and IPv6 (`AAAA`) records returned by DNS.",
        "Run `ping -n 4 example.com` (Windows) or `ping -c 4 example.com` (Mac/Linux) and read round-trip latency in milliseconds (`ms`).",
        "Run `tracert example.com` (or `traceroute`) to watch each intermediate router hop from your home router toward your ISP and destination."
      ]
    },
    {
      title: "Exercise 02: Calculate Subnet Ranges Manually",
      difficulty: "Intermediate",
      objective: "Practice CIDR reading by breaking `10.0.0.0/22` into smaller `/24` subnets.",
      steps: [
        "Recall a `/24` subnet holds 256 addresses (`10.0.0.0` to `10.0.0.255`).",
        "Check how many `/24` blocks fit inside `10.0.0.0/22` (22 bits -> 24 bits leaves 2 extra network bits = `2² = 4` blocks).",
        "Write out all four `/24` ranges (`10.0.0.0/24` through `10.0.3.0/24`)."
      ]
    }
  ],
  faqs: [
    {
      question: "What is the difference between `ping` latency and internet bandwidth?",
      answer: "Think of a water pipe: **Bandwidth** (say 200 Mbps) is how *wide* the pipe is—great for downloading huge 4K movies fast. **Latency** (say 15 ms ping) is how *fast* the first drop reaches the end—vital for snappy webpages, SSH terminals, and lag-free gaming."
    },
    {
      question: "Why does `localhost` (`127.0.0.1`) always refer to my own computer?",
      answer: "`127.0.0.1` (and `::1` in IPv6) is reserved worldwide as the **loopback address**. Traffic sent there never leaves your network card out to Wi-Fi—your operating system loops it straight back to local apps running on your own machine."
    }
  ],
  externalReferences: [
    { title: "Computer Networking: A Top-Down Approach (Kurose & Ross)", type: "Book" },
    { title: "Cloudflare Learning Center: How DNS, BGP & HTTP/3 Work", type: "Official Docs" },
    { title: "IETF RFC 9114: HTTP/3 Specification", type: "Specification" }
  ]
};
