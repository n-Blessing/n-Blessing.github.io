const PROJECTS = [
  {
    id: "project-bedrock",
    category: "cloud",
    categoryLabel: "Cloud & EKS",
    status: "49 / 49 Checks",
    title: "Project Bedrock: 11-Microservice Amazon EKS Capstone",
    summary: "Production-style Google Online Boutique on EKS v1.37 with passwordless GitHub OIDC, Helm, Secrets Manager, and Prometheus/Grafana.",
    problem: "Deploying 11 microservices on EKS with zero static AWS credentials, automated Helm rollouts, and full cluster observability.",
    built: "Rehearsed the Terraform stack locally on the AWS Emulator first, then deployed EKS v1.37 (us-east-1) with 11 scanned ECR repos, ElastiCache Redis, EKS Pod Identity, protected production GitHub Environments, and kube-prometheus-stack.",
    highlights: [
      "Verified all 49 audit checks end-to-end using scoped read-only grader IAM",
      "Zero static AWS keys anywhere: authenticated entirely via GitHub OIDC + EKS Pod Identity",
      "Full Prometheus & Grafana cluster observability plus automated Helm deployments"
    ],
    tags: ["Amazon EKS", "Terraform", "AWS OIDC", "Helm", "Prometheus"],
    links: [
      { label: "GitHub Repo ↗", url: "https://github.com/n-Blessing/project-bedrock" }
    ]
  },
  {
    id: "starttech-platform",
    category: "cloud",
    categoryLabel: "Cloud & EKS",
    status: "Passed (Zero Revisions)",
    title: "StartTech Full-Stack Cloud Platform on AWS",
    summary: "Custom VPC + NAT Gateway, EKS cluster, Kubernetes Ingress ALB, Redis, MongoDB, S3 + CloudFront CDN, and Terraform S3 remote state.",
    problem: "Needed a reproducible multi-tier cloud platform that could be destroyed and cleanly rebuilt on demand without state drift.",
    built: "Architected the full AWS stack in Terraform with S3 remote state, ECR, ElastiCache Redis, MongoDB, CloudFront, and scoped read-only grader IAM, passing official AltSchool grading with zero revision comments.",
    highlights: [
      "Cleanly destroyed and rebuilt across grading windows without state drift",
      "Enforced Ingress-first teardown ordering so ALBs and security groups delete cleanly"
    ],
    tags: ["AWS VPC/EKS", "Terraform", "S3 + CloudFront", "Redis", "MongoDB"],
    links: [
      { label: "Infra Repo ↗", url: "https://github.com/n-Blessing/starttech-infra" },
      { label: "App Repo ↗", url: "https://github.com/n-Blessing/starttech-application" }
    ]
  },
  {
    id: "cs-ops-system",
    category: "product",
    categoryLabel: "Product & UI/UX",
    status: "64 Commits · 2 Teams",
    title: "AI Support Widget, 70/30 Hybrid RAG & Operator Queue",
    summary: "React chat widget, 70/30 semantic + lexical RAG (Gemini + Firestore), and operator escalation console used daily by two operations teams.",
    problem: "When an automated AI assistant cannot answer a question cleanly, it risks hallucinating prices, leaking chunk IDs, or leaving customers stuck without a fast human handoff.",
    built: "Built the React chat widget (dark-mode readability, personalized greetings, 24h session persistence, FAQ menu) and operator escalation dashboard, backed by a TypeScript 70/30 hybrid RAG service (cosine similarity + lexical scoring, threshold gating, chunk-ID leak stripping) on Firestore and Firebase App Hosting.",
    highlights: [
      "70% semantic (gemini-embedding-001) + 30% lexical RAG with chunk-ID regex sanitization & SSRF URL guard",
      "Cut widget polling 70% (3s to 10s), fixed poisoned Firestore write chains, and split embeddings (~$0.30/mo)",
      "64 authored commits & fair longest-waiting operator routing adopted daily across 2 companies"
    ],
    tags: ["TanStack Start", "React 19", "70/30 Hybrid RAG", "Firestore", "Tailwind v4"],
    links: []
  },
  {
    id: "muchtodo-backend",
    category: "cloud",
    categoryLabel: "Cloud & EKS",
    status: "Public Repo + Proof",
    title: "MuchTodo Go Backend Cloud Deployment",
    summary: "Containerized Go backend API deployed on AWS (eu-west-1) behind an Application Load Balancer with Terraform and Docker.",
    problem: "Needed a repeatable, infrastructure-as-code deployment for a containerized Go service with clean public/private network boundaries.",
    built: "Provisioned AWS VPC, security groups, bastion, and ALB routing via Terraform, containerized the Go + MongoDB service with Docker, and verified end-to-end health checks.",
    highlights: [
      "18+ documented verification screenshots covering VPC, security groups, Docker builds & ALB health",
      "Clean Terraform state lifecycle with reproducible apply and destroy verification"
    ],
    tags: ["Go", "Docker", "AWS ALB", "Terraform", "Linux"],
    links: [
      { label: "GitHub Repo ↗", url: "https://github.com/n-Blessing/backend-deployment-assessment" }
    ]
  },
  {
    id: "payments-console",
    category: "product",
    categoryLabel: "Product & UI/UX",
    status: "Shipped to Production",
    title: "Finance Back-Office & Cross-Border Payments Design System",
    summary: "Redesigned Finance/Ops dashboards, reworked invoice PDF layouts, and audited 20+ back-office workflows.",
    problem: "Operations teams were juggling fragmented screens across Customers, Ledger, Fixed FX, Discounts, Invoices, and Renewals with inconsistent UX and PDF overlap bugs.",
    built: "Led the Finance/Ops UI overhaul, reworked invoice PDF layouts (reference formatting, terms spacing, footer overlap), supported cross-border payments local/dev setup, and prototyped 6 cohesive back-office HTML/CSS/JS screens.",
    highlights: [
      "Redesigned Finance/Ops home dashboard & shared UI chrome across core back-office views",
      "Reworked invoice PDF layouts, reference formatting, terms ordering/spacing & footer overlap",
      "Audited 20+ back-office screens & prototyped 6 unified workflows in HTML/CSS/JS"
    ],
    tags: ["React", "TypeScript", "Go", "Design Systems", "UI/UX"],
    links: []
  },
  {
    id: "crew-layover-guide",
    category: "product",
    categoryLabel: "Product & UI/UX",
    status: "Live Site",
    title: "Crew Layover Guide",
    summary: "Designed from a real cabin-crew user need: fast layover tips across 5 cities powered by Astro, React, Sanity CMS, and GROQ.",
    problem: "Cabin crew on tight international turnarounds need instant, structured city essentials rather than ad-heavy travel blogs.",
    built: "Built the frontend in Astro + React + TypeScript with a structured Sanity content model, GROQ queries, editor Studio, and automated GitHub Pages CI/CD.",
    highlights: [
      "Zero-friction city lookup with structured Sanity CMS schemas",
      "Automated build & deploy pipeline on every content or code update"
    ],
    tags: ["Astro", "React", "TypeScript", "Sanity CMS", "GitHub Pages"],
    links: [
      { label: "Live Site ↗", url: "https://n-blessing.github.io/crew-layover-guide/" },
      { label: "GitHub Repo ↗", url: "https://github.com/n-Blessing/crew-layover-guide" }
    ]
  },
  {
    id: "ai-support-agent",
    category: "ai",
    categoryLabel: "AI & Security",
    status: "Live in Production",
    title: "Production AI Customer-Support Agent (Google ADK)",
    summary: "Designed and shipped v1 of a knowledge-grounded AI support agent and audited it against 100 real customer questions.",
    problem: "Support teams needed an AI assistant that answered real billing and product questions accurately instead of guessing.",
    built: "Built v1 through to production (still running on that base architecture), ran a 100-question evaluation against live docs, and closed every flagged documentation gap.",
    highlights: [
      "100 real customer questions audited in ~2 hours to harden grounding docs",
      "Researched & qualified 60 African hosting/cloud companies for an AI follow-up pilot"
    ],
    tags: ["Google ADK", "LLM Evaluation", "Docs Grounding", "Discovery"],
    links: []
  },
  {
    id: "contextguard",
    category: "ai",
    categoryLabel: "AI & Security",
    status: "Deployed to Jira",
    title: "ContextGuard: Jira, Rovo AI & GitHub PR Security Bridge",
    summary: "Atlassian Forge app, Rovo Release Analyst agent, and MCP server verifying Jira acceptance criteria against GitHub PR diffs.",
    problem: "Engineering teams ship PRs with hidden secrets, prompt-injection payloads in untrusted diffs, or unverified Jira acceptance criteria.",
    built: "Built the Forge UI panel, 4 Rovo actions, standalone MCP JSON-RPC server, and bounded GitHub PR diff scanner with redacted secret detection.",
    highlights: [
      "14/14 automated Node tests passing including adversarial nested-ADF & injection checks",
      "Deployed live (3.0.0) with api.github.com egress to Atlassian Jira"
    ],
    tags: ["Atlassian Forge", "Rovo AI", "MCP", "Node.js", "AppSec"],
    links: []
  },
  {
    id: "webmesh-studio",
    category: "ai",
    categoryLabel: "AI & Security",
    status: "Case Study",
    title: "WebMesh Studio: Browser-Native Multi-Agent DAG Runtime",
    summary: "Zero-dependency ES-module agent orchestrator with Kahn's topological sort, Web Worker sandboxing, and live SVG DAG.",
    problem: "Multi-agent demos often hide execution behind opaque backends or execute untrusted steps in the main browser thread.",
    built: "Implemented agent-network manifest discovery, Kahn's topological scheduler, an isolated Web Worker sandbox with 3s timeouts, and an interactive Mesh Lab UI.",
    highlights: [
      "Hardened against prototype pollution, duplicate agent IDs, and unsafe URL schemes",
      "12/12 unit & adversarial tests passing with zero third-party dependencies"
    ],
    tags: ["ES Modules", "Web Workers", "SVG DAG", "Security"],
    links: []
  },
  {
    id: "agenttraceguard-probe",
    category: "ai",
    categoryLabel: "AI & Security",
    status: "Submitted (Apart)",
    title: "AgentTraceGuard & CausalAgentProbe",
    summary: "Tool-call action attribution, causal prompt-injection hijack detection, and active black-box endpoint probing.",
    problem: "Passive timing heuristics fail when autonomous AI agents inject jitter or mimic human cognitive-load delays.",
    built: "Engineered 18-feature multimodal attribution + out-of-scope audit proxy (AgentTraceGuard, 16/16 tests) and active 10-probe black-box classifier (CausalAgentProbe, 9/9 tests).",
    highlights: [
      "0.9944 combined accuracy (1.0000 ROC-AUC) on AgentTraceGuard and 0.9778 accuracy on CausalAgentProbe",
      "Evaluated against 30 real public Hugging Face agent trace sessions"
    ],
    tags: ["Python", "AI Attribution", "Audit Proxy", "Adversarial ML"],
    links: []
  },
  {
    id: "ghost-desk-esports",
    category: "product",
    categoryLabel: "Product & UI/UX",
    status: "Hackathon Builds",
    title: "Ghost Desk & Esports Tactical Workbenches (DraftPulse / SitePulse)",
    summary: "Feature-phone *123# USSD-inspired assistant UI (Kiroween) plus LoL Bo5 Fearless Draft and VALORANT tactical scouting workbenches.",
    problem: "Specialized workflows like USSD feature-phone menus and pro esports draft/map scouting break down when buried in generic SaaS templates.",
    built: "Designed bespoke interactive UIs with strict CSP, 65-champion Bo5 Fearless Draft logic, SVG tactical lane schematics, and Markdown brief exports.",
    highlights: [
      "Ghost Desk published as a public repo (#KiroweenHackathon26)",
      "DraftPulse (11/11 tests) and SitePulse (12/12 tests) verified under adversarial inputs"
    ],
    tags: ["UI/UX Design", "JavaScript", "CSP", "SVG", "Product Design"],
    links: [
      { label: "Ghost Desk Repo ↗", url: "https://github.com/n-Blessing/ghost-desk" }
    ]
  }
];

const FIELD_NOTES = [
  {
    title: "Why Kubernetes Ingress Must Die Before terraform destroy",
    tag: "AWS · EKS · Terraform",
    preview: "Running terraform destroy while the AWS Load Balancer Controller owns an ALB leaves orphaned security groups and stuck VPCs.",
    problem: "EKS teardown hung because AWS wouldn't delete the VPC while Load Balancer Controller security groups and ENIs were still attached.",
    built: "Enforced a strict teardown runbook: delete Kubernetes Ingress resources first, verify ALB deprovisioning, then run terraform destroy across every clean rebuild.",
    highlights: [
      "Used on both StartTech (passed zero revisions) and Project Bedrock (49/49 checks)",
      "Paired with local AWS Emulator dry-runs before touching live AWS resources"
    ]
  },
  {
    title: "Fixing GitHub Actions' Updated AWS OIDC sub Claim",
    tag: "IAM · CI/CD Security",
    preview: "Zero static AWS keys means debugging exact OIDC trust-policy sub claims when GitHub Environments are enabled.",
    problem: "Moving Terraform apply behind a protected production GitHub Environment changes the OIDC sub claim to environment:production, breaking naive trust policies.",
    built: "Updated the IAM OIDC trust policy condition to match repo:<org>/<repo>:environment:production and added manual approval gates before terraform apply.",
    highlights: [
      "Zero long-lived AWS_ACCESS_KEY_ID secrets in any repository",
      "Scoped IAM trust policy validated across automated apply pipelines"
    ]
  },
  {
    title: "Rehearsing 11-Microservice EKS Stacks on an AWS Emulator",
    tag: "Architecture · Reproducibility",
    preview: "Validate Terraform graphs, IAM policies, and Helm wiring locally first so live AWS runs are fast, clean, and deterministic.",
    problem: "Debugging multi-service EKS, Redis, and IAM wiring directly on live AWS slows iteration and risks half-provisioned state.",
    built: "Rehearsed the full Terraform stack on a local AWS Emulator first, then executed clean apply, 49-check verification, and reproducible rebuild cycles.",
    highlights: [
      "49/49 Project Bedrock audit checks verified cleanly",
      "Repeatable infrastructure-as-code across us-east-1 and eu-west-1"
    ]
  },
  {
    title: "Single-Doc Firestore State + Side-Collection Embeddings",
    tag: "TanStack Start · Firestore · RAG",
    preview: "Splitting 7 KB embedding vectors out of the main state doc cut dashboard polling from ~70 reads to 1 read (~$0.30/month).",
    problem: "Polling a per-record Firestore collection burned ~70 reads per cycle, while embedding vectors (~7 KB each) risked hitting the 1 MiB document limit.",
    built: "Stored active tickets and metadata in one cached state document (5s TTL) and moved immutable chunk embeddings into a separate side collection loaded on demand.",
    highlights: [
      "Strict Firestore-only persistence across local dev and prod (zero divergent JSON files)",
      "Email-safe table HTML invoice templates preventing Gmail CSS-variable/flex collapse"
    ]
  }
];

const grid = document.getElementById("project-grid");
const notesGrid = document.getElementById("notes-grid");
const modal = document.getElementById("project-modal");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeBtn = document.getElementById("theme-toggle");

function renderProjects(filter) {
  grid.replaceChildren();
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  visible.forEach((project, idx) => {
    const row = document.createElement("article");
    row.className = "entry-row";
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", `Inspect ${project.title}`);

    const num = document.createElement("div");
    num.className = "entry-num";
    num.textContent = String(idx + 1).padStart(2, "0");

    const main = document.createElement("div");
    main.className = "entry-main";

    const cat = document.createElement("span");
    cat.className = "entry-cat";
    cat.textContent = project.categoryLabel;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.textContent = project.summary;

    const tags = document.createElement("div");
    tags.className = "tag-row";
    for (const t of project.tags) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    }

    main.append(cat, title, summary, tags);

    const status = document.createElement("span");
    status.className = "entry-status";
    status.textContent = project.status;

    row.append(num, main, status);
    row.addEventListener("click", () => openModal({
      categoryLabel: `${project.categoryLabel} · ${project.status}`,
      title: project.title,
      summary: project.summary,
      problem: project.problem,
      built: project.built,
      highlights: project.highlights,
      tags: project.tags,
      links: project.links,
      isProject: true
    }));
    cardKeybind(row);
    grid.appendChild(row);
  });
}

function cardKeybind(el) {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.click();
    }
  });
}

function renderNotes() {
  notesGrid.replaceChildren();
  for (const note of FIELD_NOTES) {
    const card = document.createElement("article");
    card.className = "note-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Read field note: ${note.title}`);

    const tag = document.createElement("span");
    tag.className = "entry-cat";
    tag.textContent = note.tag;

    const title = document.createElement("h3");
    title.textContent = note.title;

    const preview = document.createElement("p");
    preview.textContent = note.preview;

    card.append(tag, title, preview);
    card.addEventListener("click", () => openModal({
      categoryLabel: note.tag,
      title: note.title,
      summary: note.preview,
      problem: note.problem,
      built: note.built,
      highlights: note.highlights,
      tags: ["Field Note", "Production Lesson"],
      links: [],
      isProject: false
    }));
    cardKeybind(card);
    notesGrid.appendChild(card);
  }
}

function openModal(item) {
  document.getElementById("modal-cat").textContent = item.categoryLabel;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-summary").textContent = item.summary;
  document.getElementById("modal-problem").textContent = item.problem;
  document.getElementById("modal-built").textContent = item.built;

  const list = document.getElementById("modal-highlights");
  list.replaceChildren();
  for (const h of item.highlights) {
    const li = document.createElement("li");
    li.textContent = h;
    list.appendChild(li);
  }

  const tags = document.getElementById("modal-tags");
  tags.replaceChildren();
  for (const t of item.tags) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = t;
    tags.appendChild(span);
  }

  const foot = document.getElementById("modal-foot");
  foot.replaceChildren();
  for (const link of item.links) {
    const a = document.createElement("a");
    a.className = "pill-cta";
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = link.label;
    foot.appendChild(a);
  }
  if (item.isProject && item.links.length === 0) {
    const note = document.createElement("p");
    note.className = "modal-private-note";
    note.textContent = "Private / client repository — walkthrough available on a call.";
    foot.appendChild(note);
  }

  modal.showModal();
}

document.getElementById("modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxStage = document.getElementById("lightbox-stage");
const lightboxZoomBtn = document.getElementById("lightbox-zoom");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCaption = document.getElementById("lightbox-caption");

function setLightboxZoom(zoomed) {
  if (!lightboxStage || !lightboxZoomBtn) return;
  lightboxStage.classList.toggle("is-zoomed", zoomed);
  lightboxZoomBtn.classList.toggle("active", zoomed);
  lightboxZoomBtn.setAttribute("aria-pressed", String(zoomed));
  lightboxZoomBtn.textContent = zoomed ? "Fit" : "Zoom 2×";
  if (!zoomed) {
    lightboxStage.scrollTop = 0;
    lightboxStage.scrollLeft = 0;
  }
}

function openLightbox(trigger) {
  if (!lightboxModal || !lightboxImg) return;
  const img = trigger.closest(".proof-card")?.querySelector("img") || trigger.querySelector("img");
  lightboxImg.src = trigger.dataset.full || (img ? img.src : "");
  lightboxImg.alt = img ? img.alt : (trigger.dataset.title || "");
  if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.title || "";
  if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || "";
  setLightboxZoom(false);
  lightboxModal.showModal();
}

document.querySelectorAll(".proof-trigger, .proof-expand-btn").forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger));
});

if (lightboxModal) {
  const closeBtn = document.getElementById("lightbox-close");
  if (closeBtn) closeBtn.addEventListener("click", () => lightboxModal.close());
  if (lightboxZoomBtn) {
    lightboxZoomBtn.addEventListener("click", () => {
      const next = !lightboxStage?.classList.contains("is-zoomed");
      setLightboxZoom(next);
    });
  }
  if (lightboxImg) {
    lightboxImg.addEventListener("click", () => {
      const next = !lightboxStage?.classList.contains("is-zoomed");
      setLightboxZoom(next);
    });
  }
  lightboxModal.addEventListener("close", () => setLightboxZoom(false));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.close();
  });
}

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    for (const b of filterButtons) b.classList.remove("active");
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
}

function applyTheme(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  themeBtn.textContent = isLight ? "Dark" : "Light";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", isLight ? "#ffffff" : "#000000");
}

try {
  if (localStorage.getItem("portfolio-theme-v2") === "light") {
    applyTheme(true);
  }
} catch {
  // Ignore storage restrictions
}

themeBtn.addEventListener("click", () => {
  const isLight = !document.body.classList.contains("light-mode");
  applyTheme(isLight);
  try {
    localStorage.setItem("portfolio-theme-v2", isLight ? "light" : "dark");
  } catch {
    // Ignore storage restrictions
  }
});

async function copyEmail(btn) {
  try {
    await navigator.clipboard.writeText("blessingnmr5@gmail.com");
    if (btn) btn.textContent = "Copied!";
  } catch {
    if (btn) btn.textContent = "blessingnmr5@gmail.com";
  }
  if (btn) {
    setTimeout(() => {
      btn.textContent = "Copy blessingnmr5@gmail.com";
    }, 2000);
  }
}

document.getElementById("copy-email-btn").addEventListener("click", (e) => {
  copyEmail(e.currentTarget);
});

function jumpToTarget(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  const section = target.closest("section.block") || target;
  if (section.classList.contains("is-collapsed")) {
    section.classList.remove("is-collapsed");
    const toggle = section.querySelector(".mobile-collapse-btn");
    if (toggle) {
      toggle.textContent = "−";
      toggle.setAttribute("aria-expanded", "true");
    }
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateLiveClock() {
  const dossierClock = document.getElementById("live-clock");
  const headerClock = document.getElementById("header-clock");
  try {
    const now = new Date();
    const kigaliTime = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Kigali",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
    const kigaliHour = Number(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Kigali",
      hour: "numeric",
      hour12: false
    }).format(now));
    const localOffsetMin = -now.getTimezoneOffset();
    const kigaliOffsetMin = 120;
    const diffHours = Math.round((localOffsetMin - kigaliOffsetMin) / 60);
    const online = kigaliHour >= 8 && kigaliHour < 20;
    const statusText = online ? "Working hours" : "Offline · replies morning";

    let diffLabel = "Same timezone";
    if (diffHours > 0) diffLabel = `${diffHours}h behind you`;
    if (diffHours < 0) diffLabel = `${Math.abs(diffHours)}h ahead of you`;

    if (headerClock) headerClock.textContent = `Kigali ${kigaliTime} · UTC+2`;
    if (dossierClock) dossierClock.textContent = `Kigali ${kigaliTime} · ${diffLabel} · ${statusText}`;
  } catch {
    if (dossierClock) dossierClock.textContent = "Kigali (UTC+2)";
  }
}

function initMobileDashboardAndCollapsibles() {
  const isMobile = () => window.matchMedia("(max-width: 768px)").matches;
  const blocks = document.querySelectorAll("section.block");

  blocks.forEach((sec, idx) => {
    const head = sec.querySelector(".block-head");
    if (!head || head.querySelector(".mobile-collapse-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mobile-collapse-btn";
    btn.setAttribute("aria-label", "Toggle section");
    const startCollapsed = isMobile() && idx > 0;
    if (startCollapsed) sec.classList.add("is-collapsed");
    btn.textContent = startCollapsed ? "+" : "−";
    btn.setAttribute("aria-expanded", String(!startCollapsed));

    btn.addEventListener("click", () => {
      const collapsed = sec.classList.toggle("is-collapsed");
      btn.textContent = collapsed ? "+" : "−";
      btn.setAttribute("aria-expanded", String(!collapsed));
    });

    head.appendChild(btn);
  });

  const dossier = document.querySelector(".dossier-card");
  if (dossier && !dossier.querySelector(".mobile-collapse-btn")) {
    const eyebrow = dossier.querySelector(".eyebrow");
    const nameEl = dossier.querySelector(".dossier-name");
    const headerWrap = document.createElement("div");
    headerWrap.className = "dossier-head-mobile";

    const leftWrap = document.createElement("div");
    if (eyebrow) leftWrap.appendChild(eyebrow);
    if (nameEl) leftWrap.appendChild(nameEl);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mobile-collapse-btn";
    btn.setAttribute("aria-label", "Toggle engineer dossier");
    if (isMobile()) dossier.classList.add("is-collapsed");
    btn.textContent = isMobile() ? "+" : "−";
    btn.setAttribute("aria-expanded", String(!isMobile()));

    btn.addEventListener("click", () => {
      const collapsed = dossier.classList.toggle("is-collapsed");
      btn.textContent = collapsed ? "+" : "−";
      btn.setAttribute("aria-expanded", String(!collapsed));
    });

    headerWrap.append(leftWrap, btn);
    dossier.prepend(headerWrap);
  }

  document.querySelectorAll(".mdash-btn").forEach((btn) => {
    btn.addEventListener("click", () => jumpToTarget(btn.dataset.jump));
  });
}

function initCommandPalette() {
  const cmdModal = document.getElementById("cmd-modal");
  const cmdTrigger = document.getElementById("cmd-trigger");
  const cmdClose = document.getElementById("cmd-close");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  if (!cmdModal || !cmdInput || !cmdList) return;

  const proofItems = Array.from(document.querySelectorAll(".proof-trigger")).map((el) => ({
    group: "Architecture & Proof",
    title: el.dataset.title || "Diagram",
    sub: "Lightbox",
    keywords: `${el.dataset.title || ""} ${el.dataset.caption || ""} diagram proof architecture`,
    run: () => openLightbox(el)
  }));

  const items = [
    {
      group: "Quick Actions",
      title: "Book a Call (Cal.com)",
      sub: "↗",
      keywords: "call meeting schedule contact cal",
      run: () => window.open("https://cal.com/blessing-namara-2o4kmz", "_blank", "noopener,noreferrer")
    },
    {
      group: "Quick Actions",
      title: "Download CV (PDF)",
      sub: "cv.pdf",
      keywords: "resume cv pdf download",
      run: () => {
        const a = document.createElement("a");
        a.href = "cv.pdf";
        a.download = "Blessing_Namara_CV.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    },
    {
      group: "Quick Actions",
      title: "Copy Email Address",
      sub: "blessingnmr5@gmail.com",
      keywords: "email copy contact gmail",
      run: () => copyEmail(document.getElementById("copy-email-btn"))
    },
    {
      group: "Quick Actions",
      title: "Toggle Dark / Light Theme",
      sub: "Theme",
      keywords: "dark light theme mode pitch black",
      run: () => themeBtn.click()
    },
    { group: "Quick Actions", title: "Jump to Selected Work", sub: "#work", keywords: "projects portfolio", run: () => jumpToTarget("#work") },
    { group: "Quick Actions", title: "Jump to Architecture Diagrams", sub: "#proof", keywords: "diagrams proof eks grafana", run: () => jumpToTarget("#proof") },
    { group: "Quick Actions", title: "Jump to Capabilities", sub: "#skills", keywords: "skills stack", run: () => jumpToTarget("#skills") },
    { group: "Quick Actions", title: "Jump to Field Notes", sub: "#field-notes", keywords: "notes war stories", run: () => jumpToTarget("#field-notes") },
    { group: "Quick Actions", title: "Jump to Experience Timeline", sub: "#experience", keywords: "experience education timeline", run: () => jumpToTarget("#experience") },
    ...proofItems,
    ...PROJECTS.map((p) => ({
      group: "Projects",
      title: p.title,
      sub: p.status,
      keywords: `${p.title} ${p.summary} ${p.categoryLabel} ${p.tags.join(" ")}`,
      run: () => openModal({
        categoryLabel: `${p.categoryLabel} · ${p.status}`,
        title: p.title,
        summary: p.summary,
        problem: p.problem,
        built: p.built,
        highlights: p.highlights,
        tags: p.tags,
        links: p.links,
        isProject: true
      })
    })),
    ...FIELD_NOTES.map((n) => ({
      group: "Field Notes",
      title: n.title,
      sub: n.tag,
      keywords: `${n.title} ${n.tag} ${n.preview}`,
      run: () => openModal({
        categoryLabel: n.tag,
        title: n.title,
        summary: n.preview,
        problem: n.problem,
        built: n.built,
        highlights: n.highlights,
        tags: ["Field Note", "Production Lesson"],
        links: [],
        isProject: false
      })
    }))
  ];

  let activeIdx = 0;
  let visibleButtons = [];

  function setActive(nextIdx) {
    if (visibleButtons.length === 0) return;
    activeIdx = (nextIdx + visibleButtons.length) % visibleButtons.length;
    visibleButtons.forEach((b, i) => b.classList.toggle("is-active", i === activeIdx));
    visibleButtons[activeIdx].scrollIntoView({ block: "nearest" });
  }

  function renderCmdList(query) {
    cmdList.replaceChildren();
    visibleButtons = [];
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter((it) => `${it.title} ${it.sub} ${it.keywords}`.toLowerCase().includes(q))
      : items;

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cmd-empty";
      empty.textContent = `No results for "${query}".`;
      cmdList.appendChild(empty);
      return;
    }

    const groups = new Map();
    for (const item of filtered) {
      if (!groups.has(item.group)) groups.set(item.group, []);
      groups.get(item.group).push(item);
    }

    for (const [groupName, groupItems] of groups) {
      const label = document.createElement("div");
      label.className = "cmd-group-label";
      label.textContent = groupName;
      cmdList.appendChild(label);

      for (const item of groupItems) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item";
        btn.setAttribute("role", "option");

        const titleSpan = document.createElement("span");
        titleSpan.textContent = item.title;

        const subSpan = document.createElement("span");
        subSpan.className = "cmd-item-sub";
        subSpan.textContent = item.sub;

        btn.append(titleSpan, subSpan);
        btn.addEventListener("click", () => {
          cmdModal.close();
          item.run();
        });
        cmdList.appendChild(btn);
        visibleButtons.push(btn);
      }
    }
    activeIdx = 0;
    if (visibleButtons[0]) visibleButtons[0].classList.add("is-active");
  }

  function openCmd() {
    cmdInput.value = "";
    renderCmdList("");
    if (!cmdModal.open) cmdModal.showModal();
    requestAnimationFrame(() => cmdInput.focus());
  }

  if (cmdTrigger) cmdTrigger.addEventListener("click", openCmd);
  if (cmdClose) cmdClose.addEventListener("click", () => cmdModal.close());
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) cmdModal.close();
  });

  cmdInput.addEventListener("input", () => renderCmdList(cmdInput.value));
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(activeIdx + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(activeIdx - 1);
    } else if (e.key === "Enter" && visibleButtons[activeIdx]) {
      e.preventDefault();
      visibleButtons[activeIdx].click();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.open) cmdModal.close();
      else openCmd();
    }
  });
}

renderProjects("all");
renderNotes();
initMobileDashboardAndCollapsibles();
updateLiveClock();
setInterval(updateLiveClock, 30000);
initCommandPalette();
