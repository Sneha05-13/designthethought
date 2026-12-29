import { LearnSubject } from "./types";

export const cybersecuritySubject: LearnSubject = {
  slug: "cybersecurity",
  title: "Cybersecurity, Network Defense & Cryptography",
  shortTitle: "Cybersecurity",
  domain: "Computer Science & Systems",
  tagline: "Learn how modern systems stop hackers, how encryption protects secrets, and how to defend apps and networks safely.",
  description: "A practical, start-to-finish introduction to Cybersecurity. Understand the CIA Triad, threat modeling, everyday encryption and password hashing, firewalls and Zero-Trust defense, OWASP web vulnerabilities, and calm incident response.",
  kicker: "Information Security",
  accentColor: "border-l-rose-600 dark:border-l-rose-400",
  badge: "Core Curriculum",
  estimatedPace: "~9 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "The CIA Triad (Confidentiality, Integrity, Availability) and Authentication vs. Authorization",
    "How Symmetric (AES), Asymmetric (RSA/ECC), Hashes (SHA-256), and Digital Signatures protect data",
    "How Firewalls, Intrusion Detection (IDS), VPN tunnels, and Zero-Trust Architecture defend networks",
    "Preventing common app flaws: SQL Injection, XSS, CSRF, broken access control, and credential leaks",
    "Practical Threat Modeling and how security teams handle a real breach",
  ],
  prerequisites: [
    "Everyday understanding of accounts, passwords, Wi-Fi, and web browsers",
    "Basic familiarity with how websites and servers communicate (HTTP and IP basics)",
  ],
  realWorldApplications: [
    {
      domain: "Encrypted Online Payments & Banking",
      application: "Every `https://` lock icon uses TLS certificates and fast encryption so credit card numbers traveling across airport Wi-Fi look like unreadable gibberish to eavesdroppers.",
    },
    {
      domain: "Stopping Ransomware in Hospitals & Offices",
      application: "Layered network walls, Multi-Factor Authentication (MFA), and isolated offline backups ensure one tricked email click cannot freeze an entire organization.",
    },
    {
      domain: "Protecting Cloud Apps & APIs",
      application: "Automated scanners and safe parameterized database queries block bots probing websites for leaked secrets or SQL injection flaws 24/7.",
    },
  ],
  chapters: [
    {
      slug: "cia-triad-cryptography-foundations",
      subjectSlug: "cybersecurity",
      chapterNumber: "01",
      title: "The CIA Triad & Everyday Cryptography",
      subtitle: "The three pillars of information security and how math locks secrets safely.",
      readTime: "3 min read",
      difficulty: "Beginner",
      summary: "Learn what security engineers aim to protect every day, tell Authentication apart from Authorization, and master symmetric keys, public keys, and one-way hashes.",
      sections: [
        {
          heading: "1. The CIA Triad & Who Gets In",
          id: "cia-triad",
          content: [
            "Good cybersecurity is not about memorizing spooky hacker terms. Every rule—from locking your phone screen to securing a power plant—defends three clear goals called the **CIA Triad**:",
            "• **Confidentiality (Privacy):** Keeping private records away from eyes that do not belong there, using encryption, strong logins, and permissions.",
            "• **Integrity (No Silent Changes):** Making sure a file or money transfer was not secretly changed in transit—say stopping an attacker from altering `'Pay $50'` to `'Pay $5,000'`—verified via hashes and digital signatures.",
            "• **Availability (Staying Reachable):** Ensuring authorized users can log in whenever needed, protected by redundant servers and DDoS flood filtering.",
            "Before checking *what* a user can do, systems enforce **Authentication** (*Who are you? Proven by password + Multi-Factor code*) and **Authorization** (*What are you allowed to touch? Proven by role permissions like Viewer vs. Admin*)."
          ]
        },
        {
          heading: "2. Encryption vs. Hashing: Two Very Different Tools",
          id: "encryption-vs-hashing",
          content: [
            "Beginners frequently confuse **Encryption** (reversible with the right key) with **Hashing** (one-way digital fingerprints):",
            "• **Symmetric Encryption (e.g., AES-256):** Uses one shared secret key to scramble and unscramble files—like locking a diary box with one brass key. Extremely fast for hard drives and streaming videos, yet both sides must share that secret key securely first.",
            "• **Asymmetric / Public-Key Encryption (e.g., RSA, Elliptic Curve ECC):** Creates two linked keys—a **Public Key** anyone can use like an open padlock, and a **Private Key** you guard secretly. Anyone can snap your padlock shut on a message; only your Private Key can open it.",
            "• **Cryptographic Hashing (`SHA-256`, `bcrypt`, `Argon2`):** Turns any message or password into a fixed-length scrambled fingerprint. Changing one letter completely alters the fingerprint, and nobody can turn a hash back into the original text. Websites store salted password hashes (**never plain passwords**) so even stolen user tables stay protected."
          ],
          table: {
            title: "Symmetric vs. Asymmetric Encryption vs. Hashing",
            headers: ["Technique", "Reversible?", "Keys Used", "Main Purpose"],
            rows: [
              ["Symmetric (AES)", "Yes (with secret key)", "One shared key", "Fast encryption of disks, files, and HTTPS session traffic."],
              ["Asymmetric (RSA / ECC)", "Yes (with Private Key)", "Public Key + Private Key", "Safely swapping keys over public networks & Digital Signatures."],
              ["Hashing (`SHA-256`, `Argon2`)", "No (one-way only)", "No key (password hashes add a random Salt)", "Checking file tampering & storing passwords safely."]
            ]
          },
          keyTakeaways: [
            "Security defends **Confidentiality**, **Integrity**, and **Availability**.",
            "**Authentication** checks identity; **Authorization** checks what that person is allowed to do.",
            "Use **Encryption** when authorized readers need original data back; use salted **Hashing** for passwords and tamper detection."
          ]
        }
      ]
    },
    {
      slug: "network-defense-zero-trust",
      subjectSlug: "cybersecurity",
      chapterNumber: "02",
      title: "Network Defense & Zero-Trust Architecture",
      subtitle: "Why the old 'castle-and-moat' firewall model broke down, and how modern teams verify every request.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Understand Firewalls, IDS/IPS monitors, VPNs, network segmentation, and the modern shift to Zero-Trust security.",
      sections: [
        {
          heading: "1. Firewalls, Detection & Network Segmentation",
          id: "network-security-controls",
          content: [
            "Computer networks guard their doors using layers of checks—so even if one door gets picked, an attacker runs straight into another locked barrier (**Defense in Depth**):",
            "• **Firewalls:** Traffic guards inspecting incoming and outgoing packets against rules—for example, allowing public visitors onto web ports `80` and `443` while slamming shut database port `5432` or remote admin SSH port `22`.",
            "• **IDS vs. IPS:** An **Intrusion Detection System (IDS)** works like a quiet security camera—spotting suspicious port scans or odd data spikes and alerting admins. An **Intrusion Prevention System (IPS)** acts like an automatic locking gate—actively dropping malicious traffic on the spot.",
            "• **VPNs & Segmentation:** A **VPN** wraps remote traffic inside an encrypted tunnel back to trusted private systems, while **Network Segmentation** separates office guest Wi-Fi completely from internal billing servers."
          ]
        },
        {
          heading: "2. Why 'Castle and Moat' Failed—And How Zero Trust Works",
          id: "zero-trust-model",
          content: [
            "For decades, companies guarded a hard outer firewall perimeter—assuming anything already *inside* the office network was automatically safe. Today, staff work from coffee shops, apps run across multiple clouds, and one phished employee password lets attackers roam sideways across the entire internal network.",
            "**Zero-Trust Architecture** flips that assumption with one clear motto: **Never trust, always verify.** Whether a request arrives from London or from the desk down the hall, every single action must prove device health, strong user identity (MFA), short-lived tokens, and **Least Privilege** access strictly to the exact tool needed."
          ],
          diagram: {
            title: "Castle-and-Moat vs. Zero-Trust Defense",
            content: `  Old Model:  [ Outside Firewall ] --(Once Inside)--> Free access to Mail, DB, Payroll!
  Zero Trust: [ Check Device + MFA + Short Token ] --> Mail ONLY  (DB & Payroll stay locked separately)`,
            caption: "Zero Trust shrinks blast radius by verifying every single connection instead of trusting internal networks blindly."
          },
          keyTakeaways: [
            "Layer controls (**Defense in Depth**): Firewalls filter ports, IDS/IPS watch for attacks, and segmentation limits lateral movement.",
            "**Zero Trust** removes blind internal trust—every request verifies identity, device safety, and minimum required permissions."
          ]
        }
      ]
    },
    {
      slug: "web-application-security-owasp",
      subjectSlug: "cybersecurity",
      chapterNumber: "03",
      title: "Web & Application Security (OWASP Essentials)",
      subtitle: "Seeing how real website breaches happen—and the simple coding habits that stop them cold.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Walk through SQL Injection, Cross-Site Scripting (XSS), CSRF, and Broken Access Control with clear vulnerable vs. safe code examples.",
      sections: [
        {
          heading: "1. Injection & Cross-Site Scripting Explained Simply",
          id: "sqli-and-xss",
          content: [
            "Most web hacks do not rely on Hollywood supercomputers—they exploit simple developer oversights cataloged in the **OWASP Top 10**:",
            "• **SQL Injection (SQLi):** Happens when code glues untrusted user input straight into a database command string. If a login box pastes `user_input` directly, typing `' OR '1'='1` tricks the database into returning every row! Fix: **Always use parameterized queries** or modern ORMs (`Prisma`, `Drizzle`), which treat user input strictly as harmless text data rather than SQL instructions.",
            "• **Cross-Site Scripting (XSS):** Happens when a website displays uncleaned visitor text containing `<script>` tags inside another user's browser—letting hackers steal session cookies or impersonate logged-in accounts. Fix: Escape displayed text automatically (React does this for plain `{text}` expressions), lock auth cookies with **`HttpOnly`**, and avoid unsafe raw HTML injection."
          ],
          codeSnippet: {
            language: "python",
            code: `# DANGEROUS: User text mixed straight into SQL query command
# cursor.execute(f"SELECT * FROM users WHERE email = '{user_email}'")

# SAFE: Parameterized query keeps user text completely separate from SQL logic
cursor.execute(
    "SELECT id, role FROM users WHERE email = %s",
    (user_email,)
)`,
            caption: "Always pass values as bound parameters (`%s` or `?`), never via Python f-strings or JS template strings inside SQL."
          }
        },
        {
          heading: "2. Broken Access Control & CSRF",
          id: "access-control-csrf",
          content: [
            "• **Broken Access Control (IDOR):** Picture opening `/api/orders/104` and changing the URL to `/api/orders/105`—and suddenly seeing someone else's address and receipt! Checking *only* that a user is logged in is not enough; your backend must verify `order.owner_id === current_user.id` on every sensitive request.",
            "• **Cross-Site Request Forgery (CSRF):** Tricks a logged-in user's browser into quietly submitting an unwanted request (like changing an account email) from a sneaky third-party tab. Defend using `SameSite=Lax` or `Strict` cookies plus unpredictable anti-CSRF tokens on state-changing forms."
          ],
          keyTakeaways: [
            "Never build SQL commands by string-concatenating user input—always use **parameterized queries**.",
            "Verify **resource ownership** (`record.userId === loggedInUser.id`) on every server endpoint—never assume a URL ID belongs to the caller."
          ]
        }
      ]
    },
    {
      slug: "threat-modeling-incident-response",
      subjectSlug: "cybersecurity",
      chapterNumber: "04",
      title: "Threat Modeling, Passwords & Incident Response",
      subtitle: "Thinking like a defender before shipping code—and what teams do step by step when an attack hits.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Practice practical Threat Modeling with four simple questions, understand credential hygiene, and walk through the 6 phases of Incident Response.",
      sections: [
        {
          heading: "1. Four Questions for Everyday Threat Modeling",
          id: "threat-modeling-basics",
          content: [
            "You do not need a security team of fifty people to practice **Threat Modeling**. Whenever you design a new feature—say password reset or file uploads—pause for ten minutes and ask four questions (popularized by Adam Shostack):",
            "• **1. What are we building?** Sketch where user inputs enter, where secrets live, and which databases talk.",
            "• **2. What can go wrong?** Could someone upload an executable virus instead of a profile photo? Could bots guess 4-digit PINs 10,000 times a second?",
            "• **3. What are we doing about it?** Enforce file size/type checks on the server, store uploads in isolated object buckets, and add rate-limiting locks.",
            "• **4. Did we do a good enough job?** Review logs, run dependency checks (`npm audit` / Dependabot), and test edge cases before launch."
          ]
        },
        {
          heading: "2. When Something Breaks: The Incident Response Cycle",
          id: "incident-response",
          content: [
            "No defense is 100% unbreakable forever, which is why mature teams follow a calm, practiced **Incident Response** loop instead of panicking:",
            "• **1. Prepare:** Back up databases offline, practice drills, and keep logs centralized so evidence cannot be wiped.",
            "• **2. Detect & Analyze:** Spot strange spikes, leaked API keys, or unauthorized logins early.",
            "• **3. Contain, Eradicate & Recover:** Immediately revoke compromised keys, isolate affected servers (**Contain**), patch the root hole (**Eradicate**), restore clean tested backups (**Recover**), and write an honest post-mortem to prevent repeats."
          ],
          keyTakeaways: [
            "Ask four **Threat Modeling** questions before building any sensitive feature involving logins, money, or uploaded files.",
            "Keep **rate limiting**, **Multi-Factor Authentication (MFA)**, automated dependency updates, and **tested backups** ready before emergencies happen."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Authentication vs. Authorization vs. Encryption",
      headers: ["Concept", "Core Question", "Everyday Example", "Common Mistake"],
      rows: [
        ["Authentication (AuthN)", "'Who are you?'", "Typing your email, password, and 6-digit MFA code.", "Allowing unlimited wrong guesses with zero rate limiting."],
        ["Authorization (AuthZ)", "'Are you allowed to do this?'", "Checking that a student cannot click 'Delete Course' meant for Teachers.", "Checking permissions only in React UI buttons and forgetting backend API checks."],
        ["Encryption", "'Can outsiders read this?'", "Locking network traffic with `https://` TLS.", "Encrypting data well, then accidentally committing the decryption key to public GitHub."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Inspect Real Password Hashing in Python",
      difficulty: "Beginner",
      objective: "See why plain `SHA-256` without a random salt reveals duplicate passwords—and how slow salted hashing protects accounts.",
      steps: [
        "Use Python's built-in `hashlib.sha256()` on the string `'summer2026'` twice and observe that both hashes match identically.",
        "Now add `os.urandom(16)` (a random 16-byte salt) with `hashlib.pbkdf2_hmac('sha256', password, salt, 100000)` twice.",
        "Notice how two users with the exact same password now produce completely different stored outputs, stopping lookup-table attacks."
      ]
    },
    {
      title: "Exercise 02: Run a 4-Question Threat Model on File Uploads",
      difficulty: "Intermediate",
      objective: "Design safe security rules for a user profile avatar upload feature before writing any code.",
      steps: [
        "List 3 bad things an attacker might upload instead of a real JPEG/PNG (such as a huge 5GB file, a disguised `.html` script, or `../../path` filenames).",
        "Write one server-side defense for each threat (max 2MB limit, generate safe UUID filenames, serve user files from a separate isolated storage domain)."
      ]
    }
  ],
  faqs: [
    {
      question: "Is HTTPS enough to make my website completely secure?",
      answer: "No. **HTTPS** encrypts data while it travels between the user's browser and your server so Wi-Fi snoops cannot spy on it. However, HTTPS does *not* stop SQL Injection, weak passwords, broken access control, or vulnerable third-party libraries inside your server code."
    },
    {
      question: "Why are longer passphrases better than short tricky passwords?",
      answer: "An 8-character password with symbols like `P@ssw0rd!` can be guessed fast by modern GPU cracking rigs, whereas a 4-to-5 random word passphrase like `correct-horse-battery-staple` (or a unique random string generated by a password manager) is vastly harder to crack by brute force while avoiding reuse across sites."
    }
  ],
  externalReferences: [
    { title: "OWASP Top 10 Web Application Security Risks", type: "Specification" },
    { title: "NIST Cybersecurity Framework (CSF)", type: "Official Docs" },
    { title: "OWASP Cheat Sheet Series (Auth, SQLi, XSS)", type: "Official Docs" }
  ]
};
