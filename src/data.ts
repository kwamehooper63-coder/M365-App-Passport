/* ------------------------------------------------------------------ */
/*  M365 App Passport — planning document content                      */
/* ------------------------------------------------------------------ */

export type FieldStatus = "verified" | "attested" | "computed" | "scheduled";

export interface PassportEvent {
  t: string;
  actor: string;
  text: string;
}

export interface PassportField {
  id: string;
  name: string;
  cluster: string;
  status: FieldStatus;
  sample: string;
  note: string;
  events: PassportEvent[];
}

export const PASSPORT_CLUSTERS = [
  "Identity",
  "Ownership",
  "Source chain",
  "Evidence",
  "Governance",
  "Lifecycle",
] as const;

export const PASSPORT_FIELDS: PassportField[] = [
  {
    id: "app-id",
    name: "Application ID",
    cluster: "Identity",
    status: "verified",
    sample: "app-0042 · expense-approvals-webpart@2.3.1",
    note: "Stable registry identifier issued when the passport is opened. Never reused, even if the app is retired.",
    events: [
      { t: "2025-11-04 09:12", actor: "registry", text: "Passport opened · ID app-0042 allocated" },
      { t: "2025-11-04 09:12", actor: "registry", text: "Workload tag set: SPFx · SharePoint Online" },
    ],
  },
  {
    id: "biz-owner",
    name: "Business owner",
    cluster: "Ownership",
    status: "attested",
    sample: "M. Adeyemi — Finance Operations Lead",
    note: "Accountable person for the business purpose. Self-attested in the MVP; verified once HR/Entra directory sync lands.",
    events: [{ t: "2025-11-04 09:15", actor: "m.adeyemi", text: "Ownership accepted (self-attested)" }],
  },
  {
    id: "tech-owner",
    name: "Technical owner",
    cluster: "Ownership",
    status: "attested",
    sample: "J. Kaur — M365 Platform Engineer",
    note: "Responsible for builds, dependencies and remediation. Attested at intake, re-confirmed at every recertification.",
    events: [{ t: "2025-11-04 09:16", actor: "j.kaur", text: "Technical ownership accepted (self-attested)" }],
  },
  {
    id: "purpose",
    name: "Business purpose",
    cluster: "Ownership",
    status: "attested",
    sample: "Expense approval from Teams for items >£500; routes to cost-centre owners.",
    note: "Plain-language justification. Auditors read this first — it must survive the person who wrote it.",
    events: [{ t: "2025-11-04 09:17", actor: "m.adeyemi", text: "Purpose statement recorded" }],
  },
  {
    id: "repo",
    name: "Repository",
    cluster: "Source chain",
    status: "verified",
    sample: "contoso-dev/expense-approvals · default branch protected",
    note: "Linked via read-only source-control connector. The link is verified; the code itself is never copied.",
    events: [
      { t: "2025-11-05 10:02", actor: "connector", text: "Repository linked · scope: metadata:read" },
      { t: "2025-11-05 10:02", actor: "connector", text: "Branch protection confirmed on main" },
    ],
  },
  {
    id: "commit",
    name: "Commit SHA",
    cluster: "Source chain",
    status: "verified",
    sample: "7c41f0e9d31b44ac9f02e6c8b5a17d23e88c41f0",
    note: "Exact commit the package was built from, pulled from CI metadata — not typed in by a human.",
    events: [{ t: "2026-01-18 14:02", actor: "ci/pipeline", text: "Commit 7c41f0e recorded from build metadata" }],
  },
  {
    id: "build-env",
    name: "Build environment",
    cluster: "Source chain",
    status: "verified",
    sample: "node 20.11 · pnpm 9.1 · @microsoft/spfx 1.19 · runner: hosted-linux",
    note: "Toolchain pinned in the build log. Reproducibility questions get answered from this line, not from memory.",
    events: [{ t: "2026-01-18 14:02", actor: "ci/pipeline", text: "Build manifest ingested from pipeline log" }],
  },
  {
    id: "sbom",
    name: "Dependencies / SBOM",
    cluster: "Source chain",
    status: "verified",
    sample: "CycloneDX 1.5 · 142 components · 0 critical · 2 medium (patch plan attached)",
    note: "SBOM attached at build time and hashed into the passport event stream.",
    events: [
      { t: "2026-01-18 14:03", actor: "ci/pipeline", text: "SBOM attached · sha256:b771e0… " },
      { t: "2026-01-18 14:03", actor: "policy", text: "2 medium findings · exception EX-011 referenced" },
    ],
  },
  {
    id: "pkg-sha",
    name: "Package SHA-256",
    cluster: "Source chain",
    status: "computed",
    sample: "9f3a2c8841d7e0b5c6a2f4e8d1093b7ac5e6f208d14b39c7a8e5f1d02c6b94e3",
    note: "Fingerprint computed from the deployed .sppkg artefact itself. This is the fact everything else hangs from.",
    events: [{ t: "2026-01-18 14:05", actor: "fingerprint", text: "SHA-256 computed over expense-approvals.sppkg (1.8 MB)" }],
  },
  {
    id: "perms",
    name: "Requested permissions",
    cluster: "Evidence",
    status: "verified",
    sample: "Sites.Read.All · User.Read · approval scopes (2 Graph, 1 SPO)",
    note: "Read from the package manifest and diffed against the tenant's granted set. Drift raises an event.",
    events: [{ t: "2026-01-18 14:06", actor: "policy", text: "Permission delta: no change since last review" }],
  },
  {
    id: "sec-evidence",
    name: "Security test evidence",
    cluster: "Evidence",
    status: "verified",
    sample: "SAST run #441 · dependency scan · pen-test summary 2025-12 (link + hash)",
    note: "Pipeline-produced evidence is verified; uploaded PDFs are hashed but labelled by source.",
    events: [{ t: "2026-01-18 14:07", actor: "ci/pipeline", text: "SAST evidence ingested · run #441 · 0 high" }],
  },
  {
    id: "a11y-evidence",
    name: "Accessibility test evidence",
    cluster: "Evidence",
    status: "attested",
    sample: "WCAG 2.2 AA self-check · axe report 2026-01 · 3 minor issues tracked",
    note: "Supplier-attested in the MVP. Clearly badged as attested until an automated checker is wired in.",
    events: [{ t: "2026-01-20 11:30", actor: "j.kaur", text: "Accessibility report uploaded · hashed (self-attested)" }],
  },
  {
    id: "approvals",
    name: "Approvals",
    cluster: "Governance",
    status: "verified",
    sample: "A-118 · change board 2026-01-22 · signed by 2 of 3 required roles",
    note: "Approval runs through Teams + Power Automate; the decision event lands in the append-only stream.",
    events: [
      { t: "2026-01-22 16:41", actor: "power-automate", text: "A-118 approved · flow run 0851ac…" },
      { t: "2026-01-22 16:41", actor: "change-board", text: "Co-signature: platform lead" },
    ],
  },
  {
    id: "exceptions",
    name: "Exceptions",
    cluster: "Governance",
    status: "verified",
    sample: "EX-011 · medium CVE on transitive dep · expires 2026-03-31 · owner: j.kaur",
    note: "Every deviation from policy gets a numbered, expiring exception — never a verbal agreement.",
    events: [{ t: "2026-01-18 14:08", actor: "policy", text: "EX-011 raised · review-by date set" }],
  },
  {
    id: "deployments",
    name: "Deployment records",
    cluster: "Lifecycle",
    status: "verified",
    sample: "prod tenant · app catalog 2026-01-23 · 2,140 sites · last deploy hash match ✓",
    note: "Tenant deployment metadata confirms the package actually in production matches the fingerprint.",
    events: [{ t: "2026-01-23 09:00", actor: "tenant-sync", text: "Deployed package SHA matches passport fingerprint" }],
  },
  {
    id: "last-review",
    name: "Last review",
    cluster: "Lifecycle",
    status: "computed",
    sample: "2026-05-12 · quarterly recertification · no drift detected",
    note: "Computed from the most recent completed recertification event.",
    events: [{ t: "2026-05-12 10:20", actor: "policy", text: "Recertification closed · status: verified" }],
  },
  {
    id: "next-review",
    name: "Next review",
    cluster: "Lifecycle",
    status: "scheduled",
    sample: "2026-08-14 · reminder at T-30 / T-7 / overdue",
    note: "Expiry engine schedules reminders into Teams. An overdue passport visibly degrades to 'review due'.",
    events: [{ t: "2026-05-12 10:20", actor: "policy", text: "Next review scheduled · cadence: quarterly" }],
  },
];

/* ---------------- registry sample ---------------- */

export type RegistryStatus = "verified" | "attested" | "due" | "exception";

export interface RegistryApp {
  id: string;
  name: string;
  owner: string;
  dept: string;
  workload: string;
  sha: string;
  perms: number;
  lastReview: string;
  nextReview: string;
  status: RegistryStatus;
}

export const REGISTRY_APPS: RegistryApp[] = [
  {
    id: "app-0042",
    name: "expense-approvals-webpart",
    owner: "M. Adeyemi",
    dept: "Finance",
    workload: "SPFx 1.19",
    sha: "9f3a2c8841d7",
    perms: 3,
    lastReview: "2026-05-12",
    nextReview: "2026-08-14",
    status: "verified",
  },
  {
    id: "app-0017",
    name: "visitor-checkin-teams",
    owner: "R. Osei",
    dept: "Facilities",
    workload: "SPFx 1.18",
    sha: "41b09e2c77aa",
    perms: 4,
    lastReview: "2026-02-02",
    nextReview: "2026-06-02",
    status: "due",
  },
  {
    id: "app-0063",
    name: "hr-onboarding-viva",
    owner: "S. Lindqvist",
    dept: "HR",
    workload: "SPFx 1.19",
    sha: "c8d51f903be2",
    perms: 5,
    lastReview: "2026-04-28",
    nextReview: "2026-07-28",
    status: "attested",
  },
  {
    id: "app-0008",
    name: "site-provisioning-ext",
    owner: "J. Kaur",
    dept: "IT Platform",
    workload: "SPFx 1.19",
    sha: "02ee7b41d90c",
    perms: 6,
    lastReview: "2026-05-30",
    nextReview: "2026-08-30",
    status: "verified",
  },
  {
    id: "app-0051",
    name: "contractor-timesheet-spfx",
    owner: "P. Duarte",
    dept: "Procurement",
    workload: "SPFx 1.17",
    sha: "77a1c0de5f38",
    perms: 7,
    lastReview: "2026-01-19",
    nextReview: "2026-04-19",
    status: "exception",
  },
  {
    id: "app-0029",
    name: "inventory-lookup-app",
    owner: "T. Brandt",
    dept: "Operations",
    workload: "SPFx 1.18",
    sha: "e3f90b641c7d",
    perms: 2,
    lastReview: "2026-05-05",
    nextReview: "2026-08-05",
    status: "verified",
  },
  {
    id: "app-0071",
    name: "comms-banner-webpart",
    owner: "L. Moreau",
    dept: "Comms",
    workload: "SPFx 1.19",
    sha: "b1c448e70a92",
    perms: 1,
    lastReview: "2026-03-11",
    nextReview: "2026-06-11",
    status: "attested",
  },
];

/* ---------------- event ticker ---------------- */

export const TICKER_EVENTS: string[] = [
  "14:02:11 +00 · SHA-256 match · expense-approvals@2.3.1 · package ⇄ fingerprint",
  "SBOM attached · 142 components · 0 critical · 2 medium",
  "Approval A-118 signed · Teams · change-board co-signature",
  "Recertification scheduled · visitor-checkin-teams · T-30d reminder",
  "Commit 7c41f0e linked · contoso-dev/expense-approvals · branch protected",
  "Permission delta · Sites.Read.All unchanged · no drift",
  "Accessibility evidence uploaded · WCAG 2.2 AA · hashed · self-attested",
  "Build manifest pinned · node 20.11 · pnpm 9.1 · SPFx 1.19",
  "Exception EX-011 expires 2026-03-31 · owner j.kaur · Power Automate chase sent",
  "Deployed hash verified in prod tenant · 2,140 sites · match ✓",
];

/* ---------------- pains / concept ---------------- */

export const PAIN_POINTS = [
  {
    n: "01",
    tag: "UNPROVEN",
    title: "No one can prove which source produced a deployed package.",
    body: "The .sppkg in the app catalog and the commit in the repository are connected by trust and tribal knowledge — nothing verifiable.",
  },
  {
    n: "02",
    tag: "SILOED",
    title: "Ownership, security, accessibility and deployment evidence live in separate systems.",
    body: "A ticket here, a wiki page there, a PDF in a channel. Reconstructing the story for one app takes days.",
  },
  {
    n: "03",
    tag: "AI RISK",
    title: "AI-assisted development multiplies provenance questions.",
    body: "When code is generated, 'who approved this, from what source, with what review?' becomes a standing auditor question.",
  },
  {
    n: "04",
    tag: "AUDIT GAP",
    title: "Auditors and admins need a stable lifecycle record.",
    body: "Customisations drift: owners leave, permissions widen, reviews lapse. There is no single record that survives the turnover.",
  },
];

/* ---------------- MVP scope ---------------- */

export interface ScopeItem {
  title: string;
  body: string;
  tier: "proof" | "mvp";
}

export const SCOPE_ITEMS: ScopeItem[] = [
  { title: "Application / passport registry", body: "One record per customisation, opened once, never reused.", tier: "proof" },
  { title: "Owner & business purpose records", body: "Accountable people and the plain-language 'why'.", tier: "proof" },
  { title: "Repository & commit link", body: "Read-only connector metadata — the code is referenced, not copied.", tier: "proof" },
  { title: "SHA-256 artefact fingerprint", body: "The deployed package hashed; the fact everything else hangs from.", tier: "proof" },
  { title: "Permission record", body: "Requested vs granted, diffed at every review.", tier: "proof" },
  { title: "QR / deep-link passport view & export", body: "A stable, shareable passport surface — PDF and JSON.", tier: "proof" },
  { title: "Dependency / SBOM attachment", body: "CycloneDX from the build pipeline, hashed into the stream.", tier: "mvp" },
  { title: "Security / accessibility / build evidence", body: "Pipeline evidence verified; uploads hashed and badged by source.", tier: "mvp" },
  { title: "Approval & exception history", body: "Teams + Power Automate decisions and numbered, expiring exceptions.", tier: "mvp" },
  { title: "Review expiry & recertification", body: "Expiry engine with T-30 / T-7 / overdue reminders.", tier: "mvp" },
];

/* ---------------- architecture ---------------- */

export const PIPELINE_NODES = [
  { n: "01", title: "Source / CI evidence", body: "Repo, commit, build manifest from the pipeline — never typed in." },
  { n: "02", title: "Package fingerprint", body: "SHA-256 over the deployed artefact; SBOM hashed alongside." },
  { n: "03", title: "Passport event model", body: "Append-only events; corrections append, they never overwrite." },
  { n: "04", title: "Evidence store", body: "Hashed references to reports, scans and approval artefacts." },
  { n: "05", title: "Policy / expiry engine", body: "Versioned rules, permission diffs, review scheduling." },
  { n: "06", title: "Admin dashboard + API", body: "Searchable registry, passport view, export, audit trail." },
  { n: "07", title: "Teams / Power Automate", body: "Approvals, recertification chases, overdue escalations." },
];

export const INTEGRATIONS = [
  {
    icon: "sharepoint",
    title: "SharePoint Online / SPFx",
    body: "Administration surface where appropriate — app catalog and site metadata.",
  },
  {
    icon: "graph",
    title: "Microsoft Graph & SharePoint APIs",
    body: "Least-privilege scopes; read-only where the passport only needs to look.",
  },
  {
    icon: "list",
    title: "SharePoint lists",
    body: "Lean MVP configuration and evidence storage where suitable — no server required on day one.",
  },
  {
    icon: "teams",
    title: "Teams notifications",
    body: "Approval requests, review reminders and overdue escalations where people already work.",
  },
  {
    icon: "flow",
    title: "Power Automate workflows",
    body: "Optional integration point for approvals and recertification without custom backend code.",
  },
  {
    icon: "azure",
    title: "Azure-hosted services at GA",
    body: "Introduced only when multi-tenancy, background jobs or secure secret storage justify them.",
  },
];

/* ---------------- monetisation ---------------- */

export interface PriceRow {
  model: string;
  price: string;
  cadence: string;
  note: string;
  lo: number;
  hi: number;
  kind: "monthly" | "yearly";
}

export const PRICE_ROWS: PriceRow[] = [
  {
    model: "Team subscription",
    price: "£199–£499",
    cadence: "/ month",
    note: "Registry, passports and review engine for one platform team.",
    lo: 199,
    hi: 499,
    kind: "monthly",
  },
  {
    model: "Enterprise",
    price: "£8k–£25k",
    cadence: "/ year",
    note: "Multi-team estates, policy versioning, SSO, audit export.",
    lo: 8000,
    hi: 25000,
    kind: "yearly",
  },
  {
    model: "Per-certified application",
    price: "£100–£500",
    cadence: "/ app / year",
    note: "Suits MSPs certifying customer apps at handover.",
    lo: 100,
    hi: 500,
    kind: "yearly",
  },
  {
    model: "Estate Guardian bundle",
    price: "Premium tier",
    cadence: "bundled",
    note: "Provenance layer sold beneath Estate Guardian & Assurance Gate.",
    lo: 0,
    hi: 0,
    kind: "yearly",
  },
];

/* ---------------- timeline ---------------- */

export const TIMELINE = [
  {
    span: "6–8 weeks",
    title: "MVP",
    body: "SPFx-only registry with fingerprinting, evidence capture and the passport view.",
    cost: "£8k–£20k equivalent effort",
  },
  {
    span: "3–5 months",
    title: "Mature SPFx version",
    body: "Policy engine, expiry reminders, Teams/Power Automate approval loops, exports.",
    cost: "Funded by early subscriptions",
  },
  {
    span: "9–18 months",
    title: "Cross-workload",
    body: "Extend credibly across Power Platform, Teams apps and agents — adapters behind one event schema.",
    cost: "GA economics · Azure services",
  },
];

/* ---------------- 90-day plan ---------------- */

export interface Phase {
  id: string;
  days: string;
  title: string;
  goal: string;
  items: string[];
  measure: string;
}

export const PHASES: Phase[] = [
  {
    id: "p1",
    days: "Days 1–30",
    title: "Validate & build the seed",
    goal: "Prove the offer is wanted and that one passport can be built honestly.",
    items: [
      "Validate the offer with 8–10 platform-team conversations",
      "Build lab fixtures: 5 realistic SPFx estates with known provenance",
      "Ship the smallest working assessment engine (fingerprint + field record)",
      "Open one real passport end-to-end, manual ingestion welcome",
      "Draft the £5k-proof and MVP pricing one-pager",
    ],
    measure: "Signal: would 2–3 teams pay for the MVP?",
  },
  {
    id: "p2",
    days: "Days 31–60",
    title: "Run it on ourselves",
    goal: "Turn the engine into evidence you can show a customer.",
    items: [
      "Run an internal assessment across the lab fixtures",
      "Improve evidence quality: verified vs self-attested badging",
      "Create the customer-facing assessment report template",
      "Publish the landing page with the passport specimen",
      "Wire Teams notification + Power Automate approval prototype",
    ],
    measure: "Signal: can a stranger read the report without a walkthrough?",
  },
  {
    id: "p3",
    days: "Days 61–90",
    title: "Get paid, measure, then automate",
    goal: "Design-partner revenue before any speculative engineering.",
    items: [
      "Secure 2–3 paid or design-partner engagements",
      "Measure manual effort per passport — hours, not vibes",
      "Automate only the repeated, high-value steps",
      "Collect the versioned rules and mappings that become the IP",
      "Decide GA scope: stay SPFx-deep or open the Power Platform adapter",
    ],
    measure: "Signal: delivery hours per passport trending down?",
  },
];

/* ---------------- KPIs ---------------- */

export interface Kpi {
  label: string;
  value: string;
  unit: string;
  delta: string;
  up: boolean;
  spark: number[];
  span: string;
  note: string;
}

export const KPIS: Kpi[] = [
  {
    label: "Paid assessments / pilots",
    value: "3",
    unit: "engagements",
    delta: "target by day 90",
    up: true,
    spark: [0, 0, 1, 1, 1, 2, 2, 3],
    span: "col-span-2",
    note: "Design partners convert first — they already felt the handover pain.",
  },
  {
    label: "Assessment → subscription",
    value: "40",
    unit: "% conversion",
    delta: "indicative",
    up: true,
    spark: [10, 14, 18, 22, 28, 31, 36, 40],
    span: "col-span-1",
    note: "The assessment is the wedge; the registry is the product.",
  },
  {
    label: "False-positive / indeterminate",
    value: "8",
    unit: "% of findings",
    delta: "lower is better",
    up: false,
    spark: [30, 26, 24, 19, 16, 13, 10, 8],
    span: "col-span-1",
    note: "Conservative findings build the trust scoring can't.",
  },
  {
    label: "Delivery hours / assessment",
    value: "6.5",
    unit: "hours",
    delta: "▼ from 14h manual",
    up: false,
    spark: [14, 13, 12, 11, 9.5, 8.4, 7.2, 6.5],
    span: "col-span-1",
    note: "The number that decides what to automate next.",
  },
  {
    label: "Monthly recurring revenue",
    value: "£4.2k",
    unit: "MRR",
    delta: "indicative path",
    up: true,
    spark: [0, 0.2, 0.6, 1.1, 1.8, 2.6, 3.4, 4.2],
    span: "col-span-2",
    note: "Team subscriptions first; enterprise lags by a quarter.",
  },
  {
    label: "Remediation revenue",
    value: "£9k",
    unit: "generated",
    delta: "partner-delivered",
    up: true,
    spark: [0, 0, 1, 2, 3.5, 5, 7, 9],
    span: "col-span-1",
    note: "Findings create work — delivered by partners, not by us.",
  },
  {
    label: "Apps under assurance",
    value: "38",
    unit: "passports",
    delta: "across 3 estates",
    up: true,
    spark: [2, 5, 9, 14, 19, 26, 31, 38],
    span: "col-span-1",
    note: "Every passport is a renewal anchor.",
  },
  {
    label: "Estates onboarded",
    value: "3",
    unit: "tenants",
    delta: "2 MSP · 1 enterprise",
    up: true,
    spark: [0, 1, 1, 1, 2, 2, 3, 3],
    span: "col-span-1",
    note: "MSPs bring portfolios, not single apps.",
  },
];

/* ---------------- defensibility & risks ---------------- */

export const DEFENSIBILITY = [
  {
    title: "Versioned rules & evidence models",
    body: "Accumulated from real customer estates — every assessment makes the next one sharper and harder to replicate.",
  },
  {
    title: "Platform-change mapping",
    body: "Domain-specific mappings between Microsoft platform changes and what they mean for application evidence.",
  },
  {
    title: "Reusable assurance assets",
    body: "Test fixtures, migration patterns, scoring methodology and provenance data that compound across engagements.",
  },
  {
    title: "Trust as a moat",
    body: "Explainable, conservative findings beat opaque AI scoring — auditors can defend what they can read.",
  },
];

export interface RiskRow {
  id: string;
  risk: string;
  control: string;
}

export const RISKS: RiskRow[] = [
  {
    id: "R-01",
    risk: "Calling records immutable when the underlying storage is not.",
    control: "Label honestly: 'append-only, integrity-checked'. Reserve the word immutable for when it is true.",
  },
  {
    id: "R-02",
    risk: "Source-control connector permissions scare security teams.",
    control: "Read-only scopes, metadata only, customer-held secrets. The code is referenced, never copied.",
  },
  {
    id: "R-03",
    risk: "Handling proprietary source metadata.",
    control: "Hash and reference rather than store; customer-controlled retention and purge on demand.",
  },
  {
    id: "R-04",
    risk: "Supporting too many M365 workload types too early.",
    control: "SPFx only until GA. Workload adapters live behind one stable passport event schema.",
  },
];
