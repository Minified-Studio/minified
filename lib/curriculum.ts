import type { Series } from "./series";

/**
 * The learning map. The order here IS the study path: work top to bottom inside a
 * domain. Each topic is [slug, title, one-line summary]; use `needs` for a
 * prerequisite in another domain.
 *
 * A topic is "planned" until a lesson is written. To publish one, set its status in
 * `status` below (and later give it a `video`). The build fails on a bad reference.
 */
export type TopicStatus = "planned" | "drafting" | "published";

export type Topic = {
  slug: string;
  title: string;
  summary: string;
  status: TopicStatus;
  /** Prerequisites outside the normal order, as "<domain>/<topic>". */
  needs: string[];
  /** The video that teaches this, from one of the series (Dry Run, Postmortem, ...). */
  video?: { series: Series["slug"]; youtubeId: string };
};

export type Module = { name: string; summary: string; topics: Topic[] };

export type Domain = {
  slug: string;
  name: string;
  summary: string;
  /** Who should start here. */
  startWith: string;
  modules: Module[];
};

type Row = [slug: string, title: string, summary: string, needs?: string[]];

function mod(name: string, summary: string, rows: Row[]) {
  return {
    name,
    summary,
    rows,
  };
}

const sources: {
  slug: string;
  name: string;
  summary: string;
  startWith: string;
  modules: ReturnType<typeof mod>[];
}[] = [
  {
    slug: "cs-core",
    name: "Computer science core",
    summary: "How computers work, and the data structures and algorithms behind every program.",
    startWith: "Start here if you are new, or preparing for coding interviews.",
    modules: [
      mod("How a computer thinks", "What actually happens when code runs.", [
        ["how-computers-work", "How a computer runs your code", "CPU, memory and storage, and what happens between pressing run and seeing a result."],
        ["binary-and-data", "Binary and data representation", "How numbers, text and images become bits."],
        ["programming-basics", "Variables, types and control flow", "The building blocks every language shares."],
        ["functions-and-the-stack", "Functions and the call stack", "How a program remembers where it was."],
        ["compilers-and-interpreters", "Compilers and interpreters", "How source code turns into something a machine can run."],
      ]),
      mod("Measuring code", "How to tell if a solution is any good.", [
        ["big-o", "Big O notation", "Describing how an algorithm slows down as its input grows."],
        ["time-space-tradeoffs", "Time and space trade-offs", "Spending memory to save time, and the other way round."],
      ]),
      mod("Data structures", "The shapes we keep data in.", [
        ["arrays", "Arrays and dynamic arrays", "The simplest structure, and why it is usually the right one."],
        ["linked-lists", "Linked lists", "Data stitched together by pointers, and when that helps."],
        ["stacks-and-queues", "Stacks and queues", "Last in first out, first in first out."],
        ["hash-tables", "Hash tables", "Near-instant lookup by key, and what happens on a collision."],
        ["trees", "Trees and binary trees", "Hierarchies, and how to walk them."],
        ["binary-search-trees", "Binary search trees", "Keeping data ordered so search stays fast."],
        ["heaps", "Heaps and priority queues", "Always having the biggest (or smallest) item at hand."],
        ["graphs", "Graphs", "Things and the connections between them."],
        ["tries", "Tries", "Trees for words, prefixes and autocomplete."],
      ]),
      mod("Algorithms", "The standard moves for solving problems.", [
        ["searching", "Searching and binary search", "Finding things fast in sorted data."],
        ["recursion", "Recursion", "Solving a problem by solving a smaller copy of it."],
        ["sorting", "Sorting", "Merge sort, quicksort and why sorting is everywhere."],
        ["graph-traversal", "Graph traversal: BFS and DFS", "Two ways to explore everything reachable."],
        ["shortest-paths", "Shortest paths", "Dijkstra and the idea behind route finding."],
        ["greedy-and-backtracking", "Greedy algorithms and backtracking", "Making the best local choice, or trying and undoing."],
        ["dynamic-programming", "Dynamic programming", "Remembering sub-answers instead of recomputing them."],
        ["bit-manipulation", "Bit manipulation", "Working directly on the bits of a number."],
      ]),
      mod("How machines run it", "What the operating system does for your program.", [
        ["processes-and-threads", "Processes and threads", "How one machine does many things at once."],
        ["concurrency", "Concurrency and race conditions", "What goes wrong when two things touch the same data."],
        ["memory-management", "Memory: stack, heap and virtual memory", "Where your data lives while the program runs."],
        ["garbage-collection", "Garbage collection and memory safety", "Who frees memory, and what happens when nobody does."],
        ["file-systems", "File systems", "How a disk becomes folders and files."],
      ]),
      mod("Interview craft", "Turning knowledge into a solved problem on the spot.", [
        ["problem-solving", "How to approach a coding problem", "Clarify, example, brute force, improve, test."],
        ["communicating", "Thinking out loud", "Showing your reasoning is half of the interview."],
      ]),
    ],
  },
  {
    slug: "software-engineering",
    name: "Software engineering",
    summary: "The tools and habits that turn code into software other people can rely on.",
    startWith: "Start here once you can write basic programs.",
    modules: [
      mod("Daily tools", "What you use every working day.", [
        ["command-line", "The command line", "Doing things with text instead of clicks."],
        ["git", "Git", "Saving history, working in branches and undoing mistakes."],
        ["pull-requests", "Branches, pull requests and code review", "How teams change the same code safely."],
        ["debugging", "Debugging", "Finding out why it does not do what you meant."],
        ["testing", "Testing", "Unit, integration and why tests exist at all."],
      ]),
      mod("Building services", "How programs talk to each other and keep data.", [
        ["api", "APIs", "How one program asks another to do something."],
        ["json-and-serialization", "JSON and serialization", "Turning data into text that can travel."],
        ["sql-databases", "SQL and relational databases", "Tables, queries and joins."],
        ["indexes-and-transactions", "Indexes and transactions", "Why some queries are fast, and how data stays correct."],
        ["nosql", "NoSQL and when to use it", "Documents, key-value stores and the trade-offs."],
        ["caching", "Caching", "Keeping answers close so you do not recompute them."],
        ["queues-and-async", "Queues and async work", "Doing slow things later, without making the user wait."],
        ["idempotence", "Idempotence and retries", "Making it safe to try the same thing twice."],
        ["rate-limiting", "Rate limiting", "Protecting a service from too many requests."],
      ]),
      mod("Shipping it", "Getting code from your laptop to users.", [
        ["docker", "Docker and containers", "Packaging an app with everything it needs."],
        ["ci-cd", "CI/CD", "Testing and releasing automatically."],
        ["cloud-basics", "Cloud basics", "Renting servers, storage and services by the hour."],
        ["kubernetes", "Kubernetes", "Running many containers across many machines."],
        ["observability", "Logs, metrics and traces", "Seeing what a running system is doing."],
      ]),
      mod("Designing systems", "Thinking about software at scale.", [
        ["monolith-vs-microservices", "Monoliths and microservices", "One big program or many small ones."],
        ["scalability", "Scalability", "What changes when ten users become ten million."],
        ["consistency-and-cap", "Consistency, availability and the CAP theorem", "What you give up when data lives on many machines.", ["networking/how-the-internet-works"]],
        ["system-design", "How to approach a system design problem", "A repeatable way to design something big on a whiteboard."],
        ["design-patterns", "Design patterns and clean code", "Reusable shapes for organizing code."],
        ["webassembly", "WebAssembly", "Running fast, portable code in the browser and beyond."],
      ]),
    ],
  },
  {
    slug: "networking",
    name: "Networking",
    summary: "How data gets from one machine to another, and what the web is built on.",
    startWith: "Start here to understand what happens when you open a website.",
    modules: [
      mod("How the internet works", "The big picture before the details.", [
        ["how-the-internet-works", "How the internet works", "Devices, networks and the path a request takes."],
        ["ip-addresses", "IP addresses", "How every device on a network gets found."],
        ["packets-and-routing", "Packets and routing", "Why data is cut into pieces and how it finds its way."],
        ["network-models", "The OSI and TCP/IP models", "A layered way to think about networks."],
      ]),
      mod("Moving data reliably", "The transport layer.", [
        ["tcp", "TCP", "Making an unreliable network behave reliably."],
        ["udp", "UDP", "Fast and careless, and why that is sometimes right."],
        ["ports-and-sockets", "Ports and sockets", "How one machine tells programs apart."],
      ]),
      mod("The web", "What happens when you open a website.", [
        ["dns", "DNS", "Turning a name into an address."],
        ["http", "HTTP", "The language browsers and servers speak."],
        ["tls", "TLS and HTTPS", "How a connection becomes private and trusted."],
        ["cookies-and-sessions", "Cookies and sessions", "How a website remembers you."],
        ["http2-and-http3", "HTTP/2, HTTP/3 and QUIC", "Why the web protocol keeps changing."],
        ["websockets", "WebSockets", "Two-way, live connections."],
        ["cdn", "CDNs", "Serving content from somewhere near you."],
        ["load-balancers", "Load balancers and reverse proxies", "Spreading traffic across many servers."],
      ]),
      mod("Local networks", "What happens inside your home or office.", [
        ["ethernet-and-wifi", "Ethernet and Wi-Fi", "How devices join a local network."],
        ["dhcp-and-nat", "DHCP and NAT", "How devices get addresses and share one public one."],
        ["subnetting", "Subnets", "Dividing a network into smaller ones."],
        ["firewalls", "Firewalls", "Deciding which traffic gets through."],
        ["vpn", "VPNs", "A private tunnel across a public network."],
      ]),
      mod("Looking inside", "Seeing the network for yourself.", [
        ["network-troubleshooting", "ping, traceroute and curl", "The three commands that answer most questions."],
        ["packet-capture", "Packet capture with Wireshark", "Reading real traffic."],
      ]),
    ],
  },
  {
    slug: "ai-ml",
    name: "AI and machine learning",
    summary: "From how a model learns to how language models and agents work.",
    startWith: "Start here to go from \"what is machine learning\" to building with models.",
    modules: [
      mod("Machine learning basics", "The ideas everything else rests on.", [
        ["what-is-ml", "What machine learning is", "Programs that learn rules from examples."],
        ["data-and-features", "Data, features and labels", "What a model actually looks at."],
        ["supervised-and-unsupervised", "Supervised and unsupervised learning", "Learning with answers, and without them."],
        ["training-and-inference", "Training and inference", "Learning once, answering many times."],
        ["overfitting", "Overfitting and evaluation", "How to tell learning from memorizing."],
        ["linear-regression", "Linear regression", "The simplest model, and the template for the rest."],
        ["gradient-descent", "Gradient descent", "How a model improves itself, one step at a time."],
      ]),
      mod("Neural networks", "Models built from layers of simple units.", [
        ["neural-networks", "Neural networks", "Neurons, layers and weights."],
        ["backpropagation", "Backpropagation", "How the error flows back to fix the weights."],
        ["cnn-and-vision", "Convolutional networks and vision", "How models learn to see."],
        ["sequence-models", "Sequence models", "Handling text and time, before transformers."],
        ["gpus", "GPUs and why AI needs them", "Why graphics hardware trains models."],
      ]),
      mod("Language models", "How a model reads and writes text.", [
        ["tokenization", "Tokenization", "Cutting text into pieces a model can use."],
        ["embeddings", "Embeddings", "Turning meaning into numbers."],
        ["attention", "Attention", "How a model decides what to look at."],
        ["transformers", "Transformers", "The architecture behind modern language models."],
        ["pretraining-and-scaling", "Pretraining and scaling", "Where a language model's knowledge comes from."],
        ["sampling-temperature", "Sampling and temperature", "Why the same prompt can give different answers."],
        ["hallucination", "Hallucination", "Why models state false things confidently."],
      ]),
      mod("Building with models", "Putting a model to work.", [
        ["prompting", "Prompting", "Getting reliable behavior from instructions and examples."],
        ["rag", "Retrieval-augmented generation (RAG)", "Giving a model your own documents to answer from."],
        ["vector-databases", "Vector databases", "Searching by meaning instead of keywords."],
        ["fine-tuning", "Fine-tuning", "Adjusting a model for your task."],
        ["quantization", "Quantization", "Shrinking a model so it fits on smaller hardware."],
        ["kv-cache", "The KV cache", "Why generation gets faster by remembering."],
        ["distillation", "Distillation", "Teaching a small model from a big one."],
        ["tool-calling", "Tool calling", "Letting a model use software."],
        ["ai-agents", "AI agents", "Models that plan, act and check their own work."],
        ["llm-evaluation", "Evaluating language models", "Measuring a model beyond \"it seems fine\"."],
      ]),
      mod("Beyond the basics", "Ideas that show up in the news.", [
        ["mixture-of-experts", "Mixture of experts", "Using only part of a model for each request."],
        ["speculative-decoding", "Speculative decoding", "Guessing ahead to generate faster."],
        ["reinforcement-learning", "Reinforcement learning", "Learning from reward instead of examples."],
        ["diffusion-models", "Diffusion models", "How image and video generators work."],
        ["local-models", "Running models locally", "What it takes to run a model on your own machine."],
      ]),
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    summary: "How systems get attacked, and how to build and run them so they hold up.",
    startWith: "Start here to understand the news about breaches and what to do about them.",
    modules: [
      mod("Foundations", "The way security people think.", [
        ["cia-triad", "Confidentiality, integrity and availability", "The three things security protects.", ["networking/how-the-internet-works"]],
        ["threat-modeling", "Threat modeling", "Asking who would attack, how, and what they would get."],
        ["attack-surface", "Attack surface and least privilege", "Fewer doors, and fewer keys."],
      ]),
      mod("Identity and access", "Proving who you are.", [
        ["passwords-and-hashing", "Passwords and hashing", "How passwords should be stored, and how they get cracked."],
        ["mfa", "Multi-factor authentication", "Why a second proof matters."],
        ["oauth", "OAuth and single sign-on", "Logging in with another service, safely."],
        ["jwt", "JSON Web Tokens", "A signed note that says who you are."],
        ["phishing", "Phishing and social engineering", "Attacks on people, not machines."],
      ]),
      mod("Cryptography basics", "The tools underneath.", [
        ["symmetric-and-asymmetric", "Symmetric and asymmetric encryption", "One shared key, or a public and private pair."],
        ["hashing-and-signatures", "Hashing and digital signatures", "Proving data was not changed, and who sent it."],
        ["certificates-and-pki", "Certificates and PKI", "How we know a key belongs to who it claims.", ["networking/tls"]],
      ]),
      mod("Application security", "How web apps get broken.", [
        ["owasp-top-10", "The OWASP Top 10", "The most common ways web apps fail."],
        ["sql-injection", "SQL injection", "Tricking a database into running an attacker's query."],
        ["xss-and-csrf", "XSS and CSRF", "Making a browser act for the attacker."],
        ["secrets-management", "Secrets management", "Keeping keys and passwords out of code."],
        ["supply-chain-attacks", "Supply chain attacks", "Attacking the software you depend on."],
        ["prompt-injection", "Prompt injection", "Tricking an AI model with text.", ["ai-ml/tool-calling"]],
      ]),
      mod("Attacks and defense", "What happens on real systems.", [
        ["malware-and-ransomware", "Malware and ransomware", "What they do and how they spread."],
        ["vulnerabilities-and-cves", "Vulnerabilities, CVEs and zero-days", "How flaws are found, named and patched."],
        ["privilege-escalation", "Privilege escalation and lateral movement", "What an attacker does after getting in."],
        ["network-security", "Network security", "Segmentation, monitoring and intrusion detection.", ["networking/firewalls"]],
      ]),
      mod("Response", "When something has gone wrong.", [
        ["incident-response", "Incident response", "Contain, investigate, recover."],
        ["logging-and-detection", "Logging and detection", "Seeing an attack while it is happening."],
        ["reading-a-postmortem", "Reading a postmortem", "Learning from other people's incidents."],
      ]),
    ],
  },
];

/** Topics with a written lesson or one in progress. Everything else is "planned". */
const status: Record<string, TopicStatus> = {
  "networking/tls": "drafting",
};

export const domains: Domain[] = sources.map((d) => ({
  slug: d.slug,
  name: d.name,
  summary: d.summary,
  startWith: d.startWith,
  modules: d.modules.map((m) => ({
    name: m.name,
    summary: m.summary,
    topics: m.rows.map(([slug, title, summary, needs]) => ({
      slug,
      title,
      summary,
      needs: needs ?? [],
      status: status[`${d.slug}/${slug}`] ?? "planned",
    })),
  })),
}));

/* A bad entry stops the build instead of reaching the site. */
const known = new Set<string>();
for (const d of domains) {
  for (const t of d.modules.flatMap((m) => m.topics)) {
    const key = `${d.slug}/${t.slug}`;
    if (known.has(key)) throw new Error(`Duplicate topic: ${key}`);
    known.add(key);
  }
}
for (const [key, s] of Object.entries(status)) {
  if (!known.has(key)) throw new Error(`Status set for an unknown topic: ${key}`);
  if (!["planned", "drafting", "published"].includes(s)) throw new Error(`Bad status: ${key}`);
}
for (const d of domains) {
  for (const t of d.modules.flatMap((m) => m.topics)) {
    for (const need of t.needs) {
      if (!known.has(need)) throw new Error(`${d.slug}/${t.slug} needs unknown topic ${need}`);
    }
  }
}

export function getDomain(slug: string) {
  return domains.find((d) => d.slug === slug);
}

/** Every topic of a domain in study order, with its module and position. */
export function domainTopics(domain: Domain) {
  return domain.modules
    .flatMap((m) => m.topics.map((topic) => ({ topic, module: m })))
    .map((entry, i) => ({ ...entry, number: i + 1 }));
}

export function getTopic(domainSlug: string, topicSlug: string) {
  const domain = getDomain(domainSlug);
  if (!domain) return undefined;
  const list = domainTopics(domain);
  const index = list.findIndex((e) => e.topic.slug === topicSlug);
  if (index === -1) return undefined;
  return { domain, ...list[index], previous: list[index - 1]?.topic, next: list[index + 1]?.topic };
}

export function topicRef(ref: string) {
  const [d, t] = ref.split("/");
  const found = getTopic(d, t);
  return found && { domain: found.domain, topic: found.topic };
}

export function domainProgress(domain: Domain) {
  const list = domainTopics(domain);
  return {
    total: list.length,
    published: list.filter((e) => e.topic.status === "published").length,
    drafting: list.filter((e) => e.topic.status === "drafting").length,
  };
}

export const statusLabel: Record<TopicStatus, string> = {
  planned: "Planned",
  drafting: "In progress",
  published: "Lesson ready",
};
