import type {
  Portco,
  Initiative,
  Steerco,
  TaskForce,
  CapStructSnapshot,
  ExitBridge,
  BenchmarkMetric,
  AIUseCase,
} from "./types";

// Stable "today" for the demo. All relative dates calibrated against this.
export const DEMO_TODAY = "2025-11-15";

// ---------------------------------------------------------------------------
// Portfolio Companies
// ---------------------------------------------------------------------------

export const portcos: Portco[] = [
  {
    id: "meridian",
    name: "Meridian Industrial Holdings",
    shortName: "Meridian",
    sector: "Industrial Distribution — HVAC",
    situation:
      "Q3 2024 covenant breach. Ares converted second-lien convertible position to 62% equity in out-of-court restructuring. Ares-installed Chairman; two Ares board seats.",
    entryDate: "2025-01-20",
    exitTargetDate: "2027-02-15",
    exitTargetLabel: "Q1 2027",
    monthsInHold: 10,
    monthsToExit: 14,
    totalHoldMonths: 24,
    capitalStructure:
      "$185M term loan (refi'd), $40M revolver undrawn, Ares 62% equity post-conversion",
    entryEbitda: 42,
    currentEbitda: 48,
    exitTargetEbitda: 72,
    entryLeverage: 5.8,
    currentLeverage: 4.4,
    exitTargetLeverage: 3.0,
    exitThesis:
      "Strategic sale to industrial roll-up at ~8.5x EBITDA → $610M EV → ~$340M equity proceeds → 2.4x MOIC on converted position",
    impliedMoic: 2.4,
    holdPhase: "Optimize",
    aresEquityStake: 62,
    boardSeats: "2 of 5 (Ares-installed Chair)",
    liquidityFlag: "Healthy",
    thesisPillars: [
      "Pricing discipline & sales productivity",
      "Working capital release",
      "ERP modernization & data foundation",
      "Footprint rationalization",
    ],
  },
  {
    id: "carta",
    name: "Carta Health Services",
    shortName: "Carta",
    sector: "Multi-site Outpatient Infusion",
    situation:
      "Stressed refinancing mid-2024. Ares converted bridge convertible to 70% equity. CEO replaced at month 3. Two Ares board seats plus independent Chairman.",
    entryDate: "2024-08-19",
    exitTargetDate: "2026-09-30",
    exitTargetLabel: "Q3 2026",
    monthsInHold: 15,
    monthsToExit: 10,
    totalHoldMonths: 25,
    capitalStructure:
      "$145M term loan, $25M revolver ($12M drawn), Ares 70% equity post-conversion",
    entryEbitda: 31,
    currentEbitda: 29,
    exitTargetEbitda: 52,
    entryLeverage: 6.1,
    currentLeverage: 5.4,
    exitTargetLeverage: 3.5,
    exitThesis:
      "Refinancing + minority recap to PE sponsor at ~6.5x → $340M EV → 1.8x MOIC. Path narrow; depends on H1 2026 stabilization.",
    impliedMoic: 1.8,
    holdPhase: "Stabilize",
    aresEquityStake: 70,
    boardSeats: "2 of 5 + independent Chair",
    liquidityFlag: "Tight",
    thesisPillars: [
      "Same-site revenue recovery",
      "Clinical labor productivity",
      "Payor mix optimization",
      "Site portfolio rationalization (4 closures)",
    ],
  },
  {
    id: "vertex",
    name: "Vertex Software Group",
    shortName: "Vertex",
    sector: "Vertical SaaS — Field Service Mgmt",
    situation:
      "Pre-packaged Chapter 11 late 2024. Ares converted first-lien position to 78% equity; right-sized capital structure. Three Ares board seats including Chairman.",
    entryDate: "2025-04-14",
    exitTargetDate: "2027-12-15",
    exitTargetLabel: "Q4 2027",
    monthsInHold: 7,
    monthsToExit: 25,
    totalHoldMonths: 32,
    capitalStructure:
      "$80M term loan (right-sized in pre-pack), $15M revolver undrawn, Ares 78% equity",
    entryEbitda: 18,
    currentEbitda: 24,
    exitTargetEbitda: 48,
    entryLeverage: 6.4,
    currentLeverage: 3.3,
    exitTargetLeverage: 1.8,
    exitThesis:
      "Strategic sale to vertical SaaS platform consolidator at ~14x EBITDA → $670M EV → 3.1x MOIC. Pre-pack acceleration created early Optimize entry.",
    impliedMoic: 3.1,
    holdPhase: "Optimize",
    aresEquityStake: 78,
    boardSeats: "3 of 5 (Ares Chair)",
    liquidityFlag: "Healthy",
    thesisPillars: [
      "GTM rebuild & NRR expansion",
      "AI-native product roadmap",
      "R&D rationalization",
      "Pricing & packaging overhaul",
    ],
  },
];

// ---------------------------------------------------------------------------
// Steercos
// ---------------------------------------------------------------------------

export const steercos: Steerco[] = [
  {
    id: "stc-meridian",
    portcoId: "meridian",
    name: "Meridian Value Creation Steerco",
    cadence: "Bi-weekly",
    cadenceNote: "Cadence stepped down from weekly at month 6 post-Stabilize",
    members: [
      { name: "Sarah Kim", title: "Managing Director", org: "Ares" },
      { name: "Marcus Reeves", title: "Principal", org: "Ares" },
      { name: "Daniel Cho", title: "Operating Partner", org: "Ares" },
      { name: "Robert Hartley", title: "Chairman", org: "Board" },
      { name: "Anna Vasquez", title: "CEO", org: "Portco" },
      { name: "Jim Calloway", title: "CFO", org: "Portco" },
      { name: "Priya Shah", title: "COO", org: "Portco" },
    ],
    lastMeetingDate: "2025-11-05",
    nextMeetingDate: "2025-11-19",
    openDecisions: [
      {
        description:
          "Approve $4.5M ERP capex Phase 2 — pulls forward FY26 roadmap by one quarter",
        raisedDate: "2025-11-05",
        owner: "Jim Calloway",
        type: "Capital",
      },
      {
        description:
          "Sign off on Western DC closure plan; severance & lease termination $1.8M",
        raisedDate: "2025-10-22",
        owner: "Priya Shah",
        type: "Operating",
      },
      {
        description:
          "Refinance term loan in Q2 2026 vs. hold until exit — review with Capital Markets",
        raisedDate: "2025-10-15",
        owner: "Sarah Kim",
        type: "Exit",
      },
    ],
  },
  {
    id: "stc-carta",
    portcoId: "carta",
    name: "Carta Stabilization Steerco",
    cadence: "Weekly",
    cadenceNote: "Weekly cadence held — covenant headroom remains tight",
    members: [
      { name: "Lauren Pierce", title: "Managing Director", org: "Ares" },
      { name: "Marcus Reeves", title: "Principal", org: "Ares" },
      { name: "Ines Petrov", title: "Operating Partner", org: "Ares" },
      { name: "Dr. Steven Okafor", title: "Independent Chair", org: "Board" },
      { name: "Diane Voss", title: "CEO (Ares-installed)", org: "Portco" },
      { name: "Andre Bellamy", title: "CFO", org: "Portco" },
      { name: "Dr. Renée Holt", title: "Chief Medical Officer", org: "Portco" },
      { name: "Kalman & Co.", title: "Turnaround Advisor", org: "Advisor" },
    ],
    lastMeetingDate: "2025-11-10",
    nextMeetingDate: "2025-11-17",
    openDecisions: [
      {
        description:
          "Approve covenant waiver request — preemptive ask to lender group ahead of Q4 close",
        raisedDate: "2025-10-29",
        owner: "Andre Bellamy",
        type: "Capital",
      },
      {
        description:
          "Final go/no-go on Riverside site closure (4th of 4) — patient transition complete",
        raisedDate: "2025-11-03",
        owner: "Diane Voss",
        type: "Operating",
      },
      {
        description:
          "Hire interim Chief Revenue Officer — payor contracting capability gap",
        raisedDate: "2025-10-08",
        owner: "Lauren Pierce",
        type: "Talent",
      },
      {
        description:
          "Equity cure mechanism — pre-position $8M from Ares fund vs. revolver draw",
        raisedDate: "2025-11-12",
        owner: "Lauren Pierce",
        type: "Capital",
      },
    ],
  },
  {
    id: "stc-vertex",
    portcoId: "vertex",
    name: "Vertex Value Creation Steerco",
    cadence: "Bi-weekly",
    members: [
      { name: "Henry Tanaka", title: "Managing Director", org: "Ares" },
      { name: "Joel Bressler", title: "Principal", org: "Ares" },
      { name: "Maya Iyer", title: "Operating Partner — Tech", org: "Ares" },
      { name: "Henry Tanaka", title: "Chairman (Ares)", org: "Board" },
      { name: "Patrick O'Connell", title: "CEO", org: "Portco" },
      { name: "Sofia Rinaldi", title: "CFO", org: "Portco" },
      { name: "Wei Zhang", title: "CTO", org: "Portco" },
    ],
    lastMeetingDate: "2025-11-06",
    nextMeetingDate: "2025-11-20",
    openDecisions: [
      {
        description:
          "Approve PLG pivot Phase 2 funding — $2.2M additional for self-serve onboarding",
        raisedDate: "2025-11-06",
        owner: "Patrick O'Connell",
        type: "Operating",
      },
      {
        description:
          "R&D headcount reduction — 22 roles concentrated in legacy mobile",
        raisedDate: "2025-10-28",
        owner: "Wei Zhang",
        type: "Talent",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Task Forces
// ---------------------------------------------------------------------------

export const taskForces: TaskForce[] = [
  // Meridian
  {
    id: "tf-meridian-pricing",
    portcoId: "meridian",
    steercoId: "stc-meridian",
    name: "Pricing & Commercial Task Force",
    cadence: "Weekly",
    lead: { name: "Daniel Cho", title: "Operating Partner — Ares" },
    members: [
      { name: "Anna Vasquez", title: "CEO" },
      { name: "Ed Rivera", title: "VP Sales" },
      { name: "Tina Marx", title: "Director Pricing" },
      { name: "Bain & Co.", title: "Pricing Advisor" },
    ],
    workstreams: [
      "Dynamic pricing engine rollout",
      "Sales comp redesign",
      "Strategic account program",
    ],
  },
  {
    id: "tf-meridian-wc",
    portcoId: "meridian",
    steercoId: "stc-meridian",
    name: "Working Capital Task Force",
    cadence: "Weekly",
    lead: { name: "Jim Calloway", title: "CFO" },
    members: [
      { name: "Marcus Reeves", title: "Principal — Ares" },
      { name: "Laila Banerjee", title: "Treasury Director" },
      { name: "Ramon Diaz", title: "Procurement Director" },
    ],
    workstreams: [
      "DSO reduction & collections discipline",
      "Supplier terms extension",
      "Inventory turn improvement",
    ],
  },
  {
    id: "tf-meridian-erp",
    portcoId: "meridian",
    steercoId: "stc-meridian",
    name: "ERP & Data Task Force",
    cadence: "Bi-weekly",
    lead: { name: "Priya Shah", title: "COO" },
    members: [
      { name: "Marc Tilden", title: "CIO" },
      { name: "Deloitte", title: "Implementation Partner" },
      { name: "Joel Bressler", title: "Principal — Ares" },
    ],
    workstreams: [
      "Oracle Fusion implementation",
      "Master data cleanup",
      "Sales analytics layer",
    ],
  },

  // Carta
  {
    id: "tf-carta-labor",
    portcoId: "carta",
    steercoId: "stc-carta",
    name: "Clinical Labor Task Force",
    cadence: "Weekly",
    lead: { name: "Ines Petrov", title: "Operating Partner — Ares" },
    members: [
      { name: "Dr. Renée Holt", title: "CMO" },
      { name: "Carmen Lopez", title: "VP Clinical Ops" },
      { name: "Kalman & Co.", title: "Advisor" },
    ],
    workstreams: [
      "Nurse scheduling optimization",
      "Float pool redesign",
      "Travel nurse phase-down",
    ],
  },
  {
    id: "tf-carta-portfolio",
    portcoId: "carta",
    steercoId: "stc-carta",
    name: "Site Portfolio Task Force",
    cadence: "Weekly",
    lead: { name: "Diane Voss", title: "CEO" },
    members: [
      { name: "Andre Bellamy", title: "CFO" },
      { name: "Lauren Pierce", title: "MD — Ares" },
      { name: "Jordan Ng", title: "VP Real Estate" },
    ],
    workstreams: [
      "Site closure execution (4 sites)",
      "Patient transition planning",
      "Lease termination negotiation",
    ],
  },
  {
    id: "tf-carta-payor",
    portcoId: "carta",
    steercoId: "stc-carta",
    name: "Payor & Revenue Cycle Task Force",
    cadence: "Bi-weekly",
    lead: { name: "Andre Bellamy", title: "CFO" },
    members: [
      { name: "Marcus Reeves", title: "Principal — Ares" },
      { name: "Brent Holloway", title: "VP Revenue Cycle" },
      { name: "Open Role", title: "Interim CRO" },
    ],
    workstreams: [
      "Top-10 payor contract renegotiation",
      "Denials management",
      "Charge capture remediation",
    ],
  },

  // Vertex
  {
    id: "tf-vertex-gtm",
    portcoId: "vertex",
    steercoId: "stc-vertex",
    name: "GTM Transformation Task Force",
    cadence: "Weekly",
    lead: { name: "Joel Bressler", title: "Principal — Ares" },
    members: [
      { name: "Patrick O'Connell", title: "CEO" },
      { name: "Rita Soto", title: "CRO" },
      { name: "Vector Partners", title: "GTM Advisor" },
    ],
    workstreams: [
      "Sales-led to product-led motion",
      "Pricing & packaging overhaul",
      "Customer success rebuild",
    ],
  },
  {
    id: "tf-vertex-product",
    portcoId: "vertex",
    steercoId: "stc-vertex",
    name: "Product & R&D Task Force",
    cadence: "Bi-weekly",
    lead: { name: "Maya Iyer", title: "Operating Partner — Ares" },
    members: [
      { name: "Wei Zhang", title: "CTO" },
      { name: "Lena Park", title: "VP Product" },
      { name: "Kara Mendez", title: "Head of AI" },
    ],
    workstreams: [
      "AI-native roadmap",
      "Legacy mobile sunset",
      "R&D footprint rationalization",
    ],
  },
  {
    id: "tf-vertex-exit",
    portcoId: "vertex",
    steercoId: "stc-vertex",
    name: "Exit Readiness Task Force",
    cadence: "Bi-weekly",
    lead: { name: "Sofia Rinaldi", title: "CFO" },
    members: [
      { name: "Henry Tanaka", title: "MD — Ares" },
      { name: "EY", title: "QofE Advisor" },
    ],
    workstreams: [
      "Vendor data room build",
      "Quality of Earnings preparation",
      "Management succession plan",
    ],
  },
];

// ---------------------------------------------------------------------------
// Initiatives — ~22 across portcos
// ---------------------------------------------------------------------------

export const initiatives: Initiative[] = [
  // ---------------- Meridian (8) ----------------
  {
    id: "init-mer-01",
    portcoId: "meridian",
    name: "Dynamic pricing engine rollout",
    valueDriver: "Revenue",
    thesisValueAtStake: 4.2,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Tina Marx", title: "Director, Pricing", company: "Portco" },
    aresSponsor: "Daniel Cho",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-pricing",
    status: "On Track",
    stage: "Pilot",
    startDate: "2025-04-01",
    targetCompletionDate: "2026-03-31",
    lastUpdateDate: "2025-11-11",
    nextMilestone: {
      description: "Phase 2 rollout to South & West regions (1,200 SKUs)",
      dueDate: "2025-12-15",
    },
    pastMilestones: [
      { description: "Pricing diagnostic complete — 18% margin leakage identified", dueDate: "2025-05-20", done: true },
      { description: "Pilot launched in Midwest region (450 SKUs)", dueDate: "2025-08-12", done: true },
      { description: "Sales comp redesign approved", dueDate: "2025-10-01", done: true },
    ],
    kpis: [
      { name: "Gross margin %", baseline: 28.1, current: 29.4, target: 31.5, unit: "%", higherIsBetter: true },
      { name: "Price realization vs. list", baseline: 87.2, current: 90.1, target: 93.5, unit: "%", higherIsBetter: true },
      { name: "Pilot SKU coverage", baseline: 0, current: 36, target: 100, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Midwest pilot exceeded plan — 140bps GM lift vs. 90bps modeled. Phase 2 launch on track for Dec 15. Sales pushback on transactional pricing constraints addressed in revised comp.",
    risks: [
      { description: "Sales force retention risk through comp transition", type: "Talent" },
      { description: "Top-10 customer pricing renegotiation could compress 1H26", type: "Customer" },
    ],
    exitThesisLink:
      "Drives gross margin to ~31%, the floor strategic buyers will model in a base case for industrial distribution.",
    pillar: "Pricing discipline & sales productivity",
  },
  {
    id: "init-mer-02",
    portcoId: "meridian",
    name: "DSO reduction & supplier terms extension",
    valueDriver: "Working Capital",
    thesisValueAtStake: 11.0,
    valueAtStakeUnit: "Cash $M",
    owner: { name: "Laila Banerjee", title: "Treasury Director", company: "Portco" },
    aresSponsor: "Marcus Reeves",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-wc",
    status: "At Risk",
    stage: "Scale",
    startDate: "2025-03-10",
    targetCompletionDate: "2026-02-28",
    lastUpdateDate: "2025-11-04",
    nextMilestone: {
      description: "Top-20 supplier net-60 terms agreed (currently 9 of 20)",
      dueDate: "2025-12-31",
    },
    pastMilestones: [
      { description: "Collections process redesigned; 4 FTEs added", dueDate: "2025-05-15", done: true },
      { description: "Customer credit policy tightened", dueDate: "2025-07-01", done: true },
    ],
    kpis: [
      { name: "DSO (days)", baseline: 58, current: 52, target: 45, unit: "days", higherIsBetter: false },
      { name: "DPO (days)", baseline: 32, current: 38, target: 52, unit: "days", higherIsBetter: true },
      { name: "Cash released YTD", baseline: 0, current: 6.4, target: 11.0, unit: "$M", higherIsBetter: true },
    ],
    latestUpdate:
      "Supplier negotiations slower than planned — 9 of 20 closed vs. 14 target. Two strategic suppliers pushing back on terms in exchange for volume guarantees we are not prepared to give pre-exit.",
    risks: [
      { description: "Supplier pushback risks underdelivering $4M of $11M target", type: "Execution" },
      { description: "Tightened credit policy already losing 2 mid-tier accounts", type: "Customer" },
    ],
    exitThesisLink:
      "Releases $11M cash by exit — funds the optional dividend recap that lifts MOIC by 0.2x ahead of sale.",
    pillar: "Working capital release",
  },
  {
    id: "init-mer-03",
    portcoId: "meridian",
    name: "Oracle Fusion ERP implementation",
    valueDriver: "Tech & AI",
    thesisValueAtStake: 3.5,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Marc Tilden", title: "CIO", company: "Portco" },
    aresSponsor: "Joel Bressler",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-erp",
    status: "On Track",
    stage: "Design",
    startDate: "2025-06-15",
    targetCompletionDate: "2026-09-30",
    lastUpdateDate: "2025-11-08",
    nextMilestone: {
      description: "Phase 1 design sign-off (Finance, Procurement modules)",
      dueDate: "2025-12-20",
    },
    pastMilestones: [
      { description: "Vendor selection — Oracle over SAP", dueDate: "2025-07-10", done: true },
      { description: "Implementation partner selected (Deloitte)", dueDate: "2025-08-05", done: true },
    ],
    kpis: [
      { name: "Implementation phases complete", baseline: 0, current: 1, target: 4, unit: "phases", higherIsBetter: true },
      { name: "Master data records cleansed", baseline: 0, current: 22, target: 100, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Phase 1 design tracking; Deloitte resourcing fully in place. Master data cleanup is the long pole — adding two analysts.",
    risks: [
      { description: "Capex extension to $4.5M pending steerco approval", type: "Execution" },
    ],
    exitThesisLink:
      "Modern data foundation is table stakes for strategic buyer diligence; underpins exit data room quality.",
    pillar: "ERP modernization & data foundation",
  },
  {
    id: "init-mer-04",
    portcoId: "meridian",
    name: "DC footprint rationalization — close Reno, consolidate Phoenix",
    valueDriver: "Cost",
    thesisValueAtStake: 5.8,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Priya Shah", title: "COO", company: "Portco" },
    aresSponsor: "Daniel Cho",
    steercoId: "stc-meridian",
    taskForceId: null,
    status: "On Track",
    stage: "Design",
    startDate: "2025-09-01",
    targetCompletionDate: "2026-06-30",
    lastUpdateDate: "2025-11-07",
    nextMilestone: {
      description: "Network design final, severance & lease term costs board-approved",
      dueDate: "2025-12-05",
    },
    pastMilestones: [
      { description: "Network modeling complete — 11% cost-to-serve savings identified", dueDate: "2025-10-15", done: true },
    ],
    kpis: [
      { name: "DCs (count)", baseline: 9, current: 9, target: 7, unit: "DCs", higherIsBetter: false },
      { name: "Cost-to-serve % of revenue", baseline: 8.4, current: 8.2, target: 7.0, unit: "%", higherIsBetter: false },
    ],
    latestUpdate:
      "Western DC closure plan ready for steerco. $1.8M one-time cost (severance + lease term), 14-month payback.",
    risks: [
      { description: "West coast service-level risk during transition", type: "Execution" },
    ],
    exitThesisLink:
      "Lifts run-rate EBITDA by $5.8M and demonstrates operational discipline to buyers post-deal close.",
    pillar: "Footprint rationalization",
  },
  {
    id: "init-mer-05",
    portcoId: "meridian",
    name: "Sales comp redesign & territory rebalance",
    valueDriver: "Org & Talent",
    thesisValueAtStake: 2.4,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Ed Rivera", title: "VP Sales", company: "Portco" },
    aresSponsor: "Daniel Cho",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-pricing",
    status: "Complete",
    stage: "Embed",
    startDate: "2025-05-01",
    targetCompletionDate: "2025-10-31",
    lastUpdateDate: "2025-11-01",
    nextMilestone: {
      description: "Q4 comp run review — measure realization vs. design",
      dueDate: "2026-01-15",
    },
    pastMilestones: [
      { description: "Plan design approved", dueDate: "2025-07-15", done: true },
      { description: "Territory rebalance complete", dueDate: "2025-09-01", done: true },
      { description: "Plans rolled out — 94% acceptance", dueDate: "2025-10-31", done: true },
    ],
    kpis: [
      { name: "Rep attainment to quota", baseline: 62, current: 71, target: 75, unit: "%", higherIsBetter: true },
      { name: "Voluntary attrition (YTD)", baseline: 18, current: 14, target: 12, unit: "%", higherIsBetter: false },
    ],
    latestUpdate:
      "Live in field. Early Q4 indicators favorable; full quarter measurement Jan 15.",
    risks: [],
    exitThesisLink:
      "Embedded high-performance comp model is a positive signal to buyers and supports underwriting forward sales productivity.",
    pillar: "Pricing discipline & sales productivity",
  },
  {
    id: "init-mer-06",
    portcoId: "meridian",
    name: "Term loan refinancing — Q2 2026 window",
    valueDriver: "Capital Structure",
    thesisValueAtStake: 0.6,
    valueAtStakeUnit: "Leverage turns",
    owner: { name: "Jim Calloway", title: "CFO", company: "Portco" },
    aresSponsor: "Sarah Kim",
    steercoId: "stc-meridian",
    taskForceId: null,
    status: "Not Started",
    stage: "Diagnose",
    startDate: "2025-12-01",
    targetCompletionDate: "2026-06-30",
    lastUpdateDate: "2025-11-12",
    nextMilestone: {
      description: "Capital markets pitch deck and lender list finalized",
      dueDate: "2025-12-20",
    },
    pastMilestones: [],
    kpis: [
      { name: "Net leverage at refi", baseline: 4.4, current: 4.4, target: 3.8, unit: "x", higherIsBetter: false },
      { name: "Coupon (term loan)", baseline: 9.5, current: 9.5, target: 7.5, unit: "%", higherIsBetter: false },
    ],
    latestUpdate:
      "Steerco discussing whether to refi in Q2 2026 vs. hold to exit. Capital markets indicates 200bps coupon savings achievable at current leverage.",
    risks: [
      { description: "Spread environment could widen ahead of Q2 launch", type: "Market" },
    ],
    exitThesisLink:
      "Refi at 3.8x adds $4-5M annual interest savings, supports cleaner exit cap structure narrative.",
    pillar: "Working capital release",
  },
  {
    id: "init-mer-07",
    portcoId: "meridian",
    name: "Strategic accounts program — top 25 customers",
    valueDriver: "Revenue",
    thesisValueAtStake: 3.1,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Ed Rivera", title: "VP Sales", company: "Portco" },
    aresSponsor: "Daniel Cho",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-pricing",
    status: "On Track",
    stage: "Scale",
    startDate: "2025-06-01",
    targetCompletionDate: "2026-04-30",
    lastUpdateDate: "2025-11-10",
    nextMilestone: {
      description: "Q4 QBRs complete with top 10 (8 of 10 done)",
      dueDate: "2025-12-15",
    },
    pastMilestones: [
      { description: "Strategic account team launched (6 reps)", dueDate: "2025-08-15", done: true },
      { description: "Account plans built for top 25", dueDate: "2025-10-01", done: true },
    ],
    kpis: [
      { name: "Top-25 revenue YoY", baseline: 0, current: 6.4, target: 9.0, unit: "%", higherIsBetter: true },
      { name: "Win rate, strategic deals", baseline: 28, current: 34, target: 40, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Top-25 cohort up 6.4% YoY vs. -1% balance of book. Two competitive displacements closed in Q3.",
    risks: [],
    exitThesisLink:
      "Demonstrates pricing power and customer concentration improvement; central to the value-added distributor story.",
    pillar: "Pricing discipline & sales productivity",
  },
  {
    id: "init-mer-08",
    portcoId: "meridian",
    name: "Inventory SKU rationalization",
    valueDriver: "Working Capital",
    thesisValueAtStake: 4.5,
    valueAtStakeUnit: "Cash $M",
    owner: { name: "Ramon Diaz", title: "Procurement Director", company: "Portco" },
    aresSponsor: "Marcus Reeves",
    steercoId: "stc-meridian",
    taskForceId: "tf-meridian-wc",
    status: "On Track",
    stage: "Pilot",
    startDate: "2025-08-01",
    targetCompletionDate: "2026-05-31",
    lastUpdateDate: "2025-11-09",
    nextMilestone: {
      description: "Tail SKU elimination (Phase 1: 2,400 SKUs) executed",
      dueDate: "2026-01-31",
    },
    pastMilestones: [
      { description: "ABC/XYZ analysis; D-class identified (3,800 SKUs, 4% rev)", dueDate: "2025-09-30", done: true },
    ],
    kpis: [
      { name: "Inventory turns", baseline: 4.2, current: 4.6, target: 5.8, unit: "x", higherIsBetter: true },
      { name: "SKU count", baseline: 18400, current: 18400, target: 14600, unit: "SKUs", higherIsBetter: false },
    ],
    latestUpdate:
      "Phase 1 SKU eliminations planned for Jan; customer notifications going out December.",
    risks: [
      { description: "Limited customer-specific SKU resistance expected", type: "Customer" },
    ],
    exitThesisLink:
      "Tightens working capital and lifts service level; pairs with DSO/DPO program to deliver the $11M cash unlock.",
    pillar: "Working capital release",
  },

  // ---------------- Carta (8) ----------------
  {
    id: "init-car-01",
    portcoId: "carta",
    name: "Clinical labor scheduling optimization",
    valueDriver: "Cost",
    thesisValueAtStake: 3.8,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Carmen Lopez", title: "VP Clinical Ops", company: "Portco" },
    aresSponsor: "Ines Petrov",
    steercoId: "stc-carta",
    taskForceId: "tf-carta-labor",
    status: "Off Track",
    stage: "Design",
    startDate: "2025-05-12",
    targetCompletionDate: "2026-04-30",
    lastUpdateDate: "2025-10-24",
    nextMilestone: {
      description: "Scheduling software vendor decision (slipped twice)",
      dueDate: "2025-12-01",
    },
    pastMilestones: [
      { description: "Labor diagnostic complete — 14% productivity gap", dueDate: "2025-07-10", done: true },
    ],
    kpis: [
      { name: "Nurse hours per chair-day", baseline: 4.9, current: 4.8, target: 4.0, unit: "hrs", higherIsBetter: false },
      { name: "Travel nurse % of hours", baseline: 22, current: 19, target: 8, unit: "%", higherIsBetter: false },
      { name: "Float pool utilization", baseline: 41, current: 44, target: 75, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Vendor selection slipped again — clinical leadership disagreement on workflow constraints. Ines Petrov stepping in to drive resolution next week.",
    risks: [
      { description: "Open Director of Workforce Planning role unfilled 90+ days", type: "Talent" },
      { description: "Workflow change risks RN attrition if not handled with care", type: "Talent" },
    ],
    exitThesisLink:
      "Closing the labor productivity gap is the largest single EBITDA lever to hit the $52M exit target.",
    pillar: "Clinical labor productivity",
  },
  {
    id: "init-car-02",
    portcoId: "carta",
    name: "Underperforming site closure — 4 sites",
    valueDriver: "Cost",
    thesisValueAtStake: 4.5,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Jordan Ng", title: "VP Real Estate", company: "Portco" },
    aresSponsor: "Lauren Pierce",
    steercoId: "stc-carta",
    taskForceId: "tf-carta-portfolio",
    status: "On Track",
    stage: "Scale",
    startDate: "2025-03-01",
    targetCompletionDate: "2026-01-31",
    lastUpdateDate: "2025-11-10",
    nextMilestone: {
      description: "Riverside (site 4 of 4) — final patient transition & close",
      dueDate: "2025-12-31",
    },
    pastMilestones: [
      { description: "Site selection — 4 sites identified (Riverside, Lakeside, Mesa, Salem)", dueDate: "2025-04-15", done: true },
      { description: "Lakeside closed; 87% patient retention to neighbor site", dueDate: "2025-08-31", done: true },
      { description: "Mesa closed; 79% patient retention", dueDate: "2025-09-30", done: true },
      { description: "Salem closed; 84% patient retention", dueDate: "2025-10-31", done: true },
    ],
    kpis: [
      { name: "Sites closed", baseline: 0, current: 3, target: 4, unit: "sites", higherIsBetter: true },
      { name: "Patient retention to neighbor sites", baseline: 0, current: 83, target: 80, unit: "%", higherIsBetter: true },
      { name: "Annualized cost savings", baseline: 0, current: 3.2, target: 4.5, unit: "$M", higherIsBetter: true },
    ],
    latestUpdate:
      "Three sites closed; retention rate beating plan at 83% (vs. 80% target). Riverside on track for year-end close.",
    risks: [
      { description: "Closure cash costs ($2.4M total) tightening liquidity through Q1", type: "Liquidity" },
    ],
    exitThesisLink:
      "Removes drag on same-site comps and demonstrates portfolio discipline that buyers will reward in multiple.",
    pillar: "Site portfolio rationalization (4 closures)",
  },
  {
    id: "init-car-03",
    portcoId: "carta",
    name: "Revolver paydown via WC release",
    valueDriver: "Capital Structure",
    thesisValueAtStake: 0.4,
    valueAtStakeUnit: "Leverage turns",
    owner: { name: "Andre Bellamy", title: "CFO", company: "Portco" },
    aresSponsor: "Lauren Pierce",
    steercoId: "stc-carta",
    taskForceId: null,
    status: "At Risk",
    stage: "Pilot",
    startDate: "2025-06-01",
    targetCompletionDate: "2026-03-31",
    lastUpdateDate: "2025-11-12",
    nextMilestone: {
      description: "Reduce revolver draw to $7M ($5M paydown from WC release)",
      dueDate: "2026-01-31",
    },
    pastMilestones: [
      { description: "13-week cash forecast cadence established", dueDate: "2025-06-30", done: true },
    ],
    kpis: [
      { name: "Revolver drawn ($M)", baseline: 14.0, current: 12.0, target: 5.0, unit: "$M", higherIsBetter: false },
      { name: "FCCR coverage", baseline: 1.18, current: 1.15, target: 1.35, unit: "x", higherIsBetter: true },
    ],
    latestUpdate:
      "Headroom narrowed to 1.15x vs. 1.10x springing covenant. Preemptive waiver request being drafted; equity cure mechanism pre-positioned.",
    risks: [
      { description: "Springing covenant trips at 35% revolver draw — currently 48%", type: "Covenant" },
      { description: "Site closure cash costs delay paydown by ~6 weeks", type: "Liquidity" },
    ],
    exitThesisLink:
      "Restores covenant headroom before refi conversations; precondition for the minority recap path to exit.",
    pillar: "Site portfolio rationalization (4 closures)",
  },
  {
    id: "init-car-04",
    portcoId: "carta",
    name: "Top-10 payor contract renegotiation",
    valueDriver: "Revenue",
    thesisValueAtStake: 5.2,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Brent Holloway", title: "VP Revenue Cycle", company: "Portco" },
    aresSponsor: "Marcus Reeves",
    steercoId: "stc-carta",
    taskForceId: "tf-carta-payor",
    status: "At Risk",
    stage: "Pilot",
    startDate: "2025-07-15",
    targetCompletionDate: "2026-06-30",
    lastUpdateDate: "2025-11-08",
    nextMilestone: {
      description: "Anthem amendment signed (Q1 2026 rate uplift)",
      dueDate: "2026-01-31",
    },
    pastMilestones: [
      { description: "Rate benchmarking vs. MedPAC complete", dueDate: "2025-09-15", done: true },
      { description: "United amendment signed — 4.2% rate uplift", dueDate: "2025-10-30", done: true },
    ],
    kpis: [
      { name: "Top-10 payors renegotiated", baseline: 0, current: 1, target: 10, unit: "payors", higherIsBetter: true },
      { name: "Weighted avg rate uplift", baseline: 0, current: 0.4, target: 3.5, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "United landed 4.2%. Anthem in active dialogue but pushing back; interim CRO hire is the unlock for the remaining 8.",
    risks: [
      { description: "CRO role open — gating progress on 8 of 10 contracts", type: "Talent" },
      { description: "Payor consolidation reduces leverage in 2 markets", type: "Market" },
    ],
    exitThesisLink:
      "Rate uplift is the highest-confidence path to the $52M exit EBITDA; without it, the recap multiple compresses.",
    pillar: "Payor mix optimization",
  },
  {
    id: "init-car-05",
    portcoId: "carta",
    name: "Same-site visit volume recovery",
    valueDriver: "Revenue",
    thesisValueAtStake: 3.6,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Dr. Renée Holt", title: "CMO", company: "Portco" },
    aresSponsor: "Ines Petrov",
    steercoId: "stc-carta",
    taskForceId: null,
    status: "At Risk",
    stage: "Scale",
    startDate: "2025-04-01",
    targetCompletionDate: "2026-04-30",
    lastUpdateDate: "2025-11-06",
    nextMilestone: {
      description: "Referring physician outreach program — 200 visits complete",
      dueDate: "2025-12-31",
    },
    pastMilestones: [
      { description: "Outreach team launched (4 liaisons)", dueDate: "2025-06-01", done: true },
      { description: "Scheduling/intake friction audit", dueDate: "2025-08-15", done: true },
    ],
    kpis: [
      { name: "Same-site visits YoY", baseline: -3.4, current: -1.8, target: 4.0, unit: "%", higherIsBetter: true },
      { name: "New patient starts / mo", baseline: 142, current: 158, target: 195, unit: "starts", higherIsBetter: true },
    ],
    latestUpdate:
      "Improvement trajectory positive but slower than plan. Two large referrer relationships disrupted by closure announcements — recovering.",
    risks: [
      { description: "Volume risk in markets adjacent to closed sites", type: "Customer" },
    ],
    exitThesisLink:
      "Returning same-site comps to positive territory is the headline metric in the recap story — buyers will not pay premium for a declining same-site curve.",
    pillar: "Same-site revenue recovery",
  },
  {
    id: "init-car-06",
    portcoId: "carta",
    name: "Denials management & charge capture remediation",
    valueDriver: "Revenue",
    thesisValueAtStake: 2.1,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Brent Holloway", title: "VP Revenue Cycle", company: "Portco" },
    aresSponsor: "Marcus Reeves",
    steercoId: "stc-carta",
    taskForceId: "tf-carta-payor",
    status: "On Track",
    stage: "Scale",
    startDate: "2025-06-01",
    targetCompletionDate: "2026-02-28",
    lastUpdateDate: "2025-11-11",
    nextMilestone: {
      description: "Denials rate <6% sustained for 3 months",
      dueDate: "2026-01-31",
    },
    pastMilestones: [
      { description: "Charge capture audit — 2.1% leakage identified", dueDate: "2025-07-30", done: true },
      { description: "Denials playbook deployed", dueDate: "2025-09-15", done: true },
    ],
    kpis: [
      { name: "Denials rate", baseline: 9.4, current: 7.1, target: 5.5, unit: "%", higherIsBetter: false },
      { name: "Net revenue capture", baseline: 96.4, current: 98.1, target: 99.2, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Tracking ahead of plan; one of the few green workstreams. Denials at 7.1% vs. 9.4% baseline.",
    risks: [],
    exitThesisLink:
      "Clean revenue cycle metrics are diligence priority #1 for healthcare services buyers; underwrites multiple.",
    pillar: "Payor mix optimization",
  },
  {
    id: "init-car-07",
    portcoId: "carta",
    name: "Interim CRO hire & permanent search",
    valueDriver: "Org & Talent",
    thesisValueAtStake: 0,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Diane Voss", title: "CEO", company: "Portco" },
    aresSponsor: "Lauren Pierce",
    steercoId: "stc-carta",
    taskForceId: null,
    status: "Off Track",
    stage: "Diagnose",
    startDate: "2025-08-15",
    targetCompletionDate: "2025-12-31",
    lastUpdateDate: "2025-10-30",
    nextMilestone: {
      description: "Interim CRO start date",
      dueDate: "2025-12-01",
    },
    pastMilestones: [
      { description: "Spec finalized; retained search firm engaged (Heidrick)", dueDate: "2025-09-15", done: true },
    ],
    kpis: [
      { name: "Days role open", baseline: 0, current: 92, target: 120, unit: "days", higherIsBetter: false },
    ],
    latestUpdate:
      "Lead candidate withdrew week of Nov 3 — searching for replacement. Considering elevating internal SVP into interim role while search continues.",
    risks: [
      { description: "Open role gates payor renegotiation progress", type: "Talent" },
    ],
    exitThesisLink:
      "Strong commercial leadership is required for the management presentation in the recap process.",
    pillar: "Payor mix optimization",
  },
  {
    id: "init-car-08",
    portcoId: "carta",
    name: "Patient self-scheduling digital front door",
    valueDriver: "Tech & AI",
    thesisValueAtStake: 1.1,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Carmen Lopez", title: "VP Clinical Ops", company: "Portco" },
    aresSponsor: "Ines Petrov",
    steercoId: "stc-carta",
    taskForceId: null,
    status: "Not Started",
    stage: "Diagnose",
    startDate: "2025-12-01",
    targetCompletionDate: "2026-06-30",
    lastUpdateDate: "2025-11-01",
    nextMilestone: {
      description: "Vendor shortlist (Phreesia, Solv, Notable)",
      dueDate: "2026-01-15",
    },
    pastMilestones: [],
    kpis: [
      { name: "Online scheduling adoption", baseline: 0, current: 0, target: 35, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Sequencing this behind site closures and labor scheduling work. Diagnose phase kicks off December.",
    risks: [],
    exitThesisLink:
      "Modernizes the patient experience narrative for buyers — incremental, not central.",
    pillar: "Same-site revenue recovery",
  },

  // ---------------- Vertex (7) ----------------
  {
    id: "init-ver-01",
    portcoId: "vertex",
    name: "AI-assisted customer support deflection",
    valueDriver: "Tech & AI",
    thesisValueAtStake: 2.1,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Kara Mendez", title: "Head of AI", company: "Portco" },
    aresSponsor: "Maya Iyer",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-product",
    status: "On Track",
    stage: "Pilot",
    startDate: "2025-06-15",
    targetCompletionDate: "2026-03-31",
    lastUpdateDate: "2025-11-11",
    nextMilestone: {
      description: "Production rollout to top 200 accounts",
      dueDate: "2026-01-15",
    },
    pastMilestones: [
      { description: "Vendor selected (Decagon); pilot scoped", dueDate: "2025-08-01", done: true },
      { description: "Pilot deployed to 30 accounts — 38% deflection", dueDate: "2025-10-15", done: true },
    ],
    kpis: [
      { name: "Ticket deflection rate", baseline: 0, current: 38, target: 50, unit: "%", higherIsBetter: true },
      { name: "Support headcount", baseline: 42, current: 42, target: 28, unit: "FTE", higherIsBetter: false },
      { name: "CSAT (deflected tickets)", baseline: 0, current: 4.3, target: 4.2, unit: "/5", higherIsBetter: true },
    ],
    latestUpdate:
      "Deflection beating target at 38% (vs. 30% modeled). CSAT actually higher than human-handled. Approved to scale to top-200 accounts.",
    risks: [
      { description: "Support team morale during rightsizing", type: "Talent" },
    ],
    exitThesisLink:
      "Lifts gross margin and is a flagship reference point for the AI-native narrative buyers will pay a multiple premium for.",
    pillar: "AI-native product roadmap",
  },
  {
    id: "init-ver-02",
    portcoId: "vertex",
    name: "Sales-led to product-led motion",
    valueDriver: "Revenue",
    thesisValueAtStake: 6.8,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Rita Soto", title: "CRO", company: "Portco" },
    aresSponsor: "Joel Bressler",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-gtm",
    status: "At Risk",
    stage: "Design",
    startDate: "2025-07-01",
    targetCompletionDate: "2026-09-30",
    lastUpdateDate: "2025-11-04",
    nextMilestone: {
      description: "Self-serve onboarding launched for SMB tier",
      dueDate: "2026-02-28",
    },
    pastMilestones: [
      { description: "PLG diagnostic; ICP segmentation", dueDate: "2025-08-15", done: true },
      { description: "Free trial flow designed", dueDate: "2025-10-15", done: true },
    ],
    kpis: [
      { name: "SMB self-serve conversion", baseline: 0, current: 0, target: 14, unit: "%", higherIsBetter: true },
      { name: "Sales cycle (mid-market)", baseline: 94, current: 89, target: 60, unit: "days", higherIsBetter: false },
      { name: "CAC payback (months)", baseline: 22, current: 19, target: 12, unit: "mo", higherIsBetter: false },
    ],
    latestUpdate:
      "Product engineering capacity constrained by AI roadmap. PLG launch likely slips 4-6 weeks — requesting Phase 2 funding in next steerco.",
    risks: [
      { description: "Engineering capacity tradeoff against AI product roadmap", type: "Execution" },
      { description: "Sales org change management risk in mid-market", type: "Talent" },
    ],
    exitThesisLink:
      "PLG efficient growth motion is what unlocks the 14x exit multiple — without it, the comp set is sales-led SaaS at 8-10x.",
    pillar: "GTM rebuild & NRR expansion",
  },
  {
    id: "init-ver-03",
    portcoId: "vertex",
    name: "Pricing & packaging overhaul",
    valueDriver: "Revenue",
    thesisValueAtStake: 4.3,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Lena Park", title: "VP Product", company: "Portco" },
    aresSponsor: "Joel Bressler",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-gtm",
    status: "On Track",
    stage: "Scale",
    startDate: "2025-05-15",
    targetCompletionDate: "2026-01-31",
    lastUpdateDate: "2025-11-09",
    nextMilestone: {
      description: "New 3-tier packaging live for all new logos",
      dueDate: "2025-12-15",
    },
    pastMilestones: [
      { description: "Willingness-to-pay research complete", dueDate: "2025-07-15", done: true },
      { description: "Good-Better-Best framework approved", dueDate: "2025-09-01", done: true },
      { description: "AI features priced as Best-tier add-on", dueDate: "2025-10-15", done: true },
    ],
    kpis: [
      { name: "ARPU (new logos)", baseline: 18.4, current: 22.1, target: 26.0, unit: "$K", higherIsBetter: true },
      { name: "Best-tier mix (new logos)", baseline: 0, current: 18, target: 35, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "ARPU up 20% on new logos already. AI add-on attach beating plan.",
    risks: [],
    exitThesisLink:
      "ARPU expansion compounds with NRR to drive the per-customer revenue growth comp buyers anchor on.",
    pillar: "Pricing & packaging overhaul",
  },
  {
    id: "init-ver-04",
    portcoId: "vertex",
    name: "R&D rationalization — legacy mobile sunset",
    valueDriver: "Cost",
    thesisValueAtStake: 3.6,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Wei Zhang", title: "CTO", company: "Portco" },
    aresSponsor: "Maya Iyer",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-product",
    status: "On Track",
    stage: "Pilot",
    startDate: "2025-08-01",
    targetCompletionDate: "2026-04-30",
    lastUpdateDate: "2025-11-07",
    nextMilestone: {
      description: "Legacy mobile EOL notice to remaining 140 accounts",
      dueDate: "2025-12-15",
    },
    pastMilestones: [
      { description: "Customer migration plan; 320 of 460 accounts migrated", dueDate: "2025-10-31", done: true },
    ],
    kpis: [
      { name: "R&D headcount", baseline: 118, current: 118, target: 96, unit: "FTE", higherIsBetter: false },
      { name: "Legacy mobile accounts", baseline: 460, current: 140, target: 0, unit: "accts", higherIsBetter: false },
      { name: "R&D as % of revenue", baseline: 28, current: 27, target: 22, unit: "%", higherIsBetter: false },
    ],
    latestUpdate:
      "Customer migration ahead of plan. 22-role headcount reduction concentrated in legacy mobile — pending steerco approval.",
    risks: [
      { description: "Churn risk in legacy mobile cohort during EOL", type: "Customer" },
    ],
    exitThesisLink:
      "Rationalized R&D and modern stack reduces buyer integration risk; supports gross margin >75%.",
    pillar: "R&D rationalization",
  },
  {
    id: "init-ver-05",
    portcoId: "vertex",
    name: "Customer success rebuild — NRR program",
    valueDriver: "Revenue",
    thesisValueAtStake: 3.4,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Rita Soto", title: "CRO", company: "Portco" },
    aresSponsor: "Joel Bressler",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-gtm",
    status: "On Track",
    stage: "Scale",
    startDate: "2025-05-01",
    targetCompletionDate: "2026-05-31",
    lastUpdateDate: "2025-11-10",
    nextMilestone: {
      description: "Q4 NRR cohort read (full quarter at expansion motion)",
      dueDate: "2026-01-20",
    },
    pastMilestones: [
      { description: "CS team rebuilt — 12 hires", dueDate: "2025-08-15", done: true },
      { description: "Expansion plays operationalized for top 200", dueDate: "2025-10-01", done: true },
    ],
    kpis: [
      { name: "Net Revenue Retention", baseline: 96, current: 104, target: 112, unit: "%", higherIsBetter: true },
      { name: "Gross logo churn (annualized)", baseline: 11, current: 8, target: 6, unit: "%", higherIsBetter: false },
    ],
    latestUpdate:
      "NRR at 104%, on path to 112% by exit. Two enterprise expansions closed in Q4.",
    risks: [],
    exitThesisLink:
      "NRR > 110% is the threshold for SaaS comp-set premium multiples — central to the 14x exit thesis.",
    pillar: "GTM rebuild & NRR expansion",
  },
  {
    id: "init-ver-06",
    portcoId: "vertex",
    name: "AI-native product roadmap — Phase 1",
    valueDriver: "Tech & AI",
    thesisValueAtStake: 5.5,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Lena Park", title: "VP Product", company: "Portco" },
    aresSponsor: "Maya Iyer",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-product",
    status: "On Track",
    stage: "Design",
    startDate: "2025-07-15",
    targetCompletionDate: "2026-12-31",
    lastUpdateDate: "2025-11-09",
    nextMilestone: {
      description: "AI Dispatch Copilot — beta with 25 customers",
      dueDate: "2026-02-15",
    },
    pastMilestones: [
      { description: "Architecture review; embeddings + LLM provider selected", dueDate: "2025-09-15", done: true },
      { description: "AI Dispatch Copilot design partner cohort recruited", dueDate: "2025-10-30", done: true },
    ],
    kpis: [
      { name: "AI features in production", baseline: 1, current: 3, target: 8, unit: "features", higherIsBetter: true },
      { name: "AI-feature ARR attach (new logos)", baseline: 0, current: 18, target: 50, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Three AI features live (support deflection, scheduling assist, smart estimates). Dispatch Copilot beta on track.",
    risks: [
      { description: "AI roadmap competing with PLG buildout for engineering capacity", type: "Execution" },
    ],
    exitThesisLink:
      "AI-native positioning is the differentiator that supports the 14x platform multiple in the consolidator buyer set.",
    pillar: "AI-native product roadmap",
  },
  {
    id: "init-ver-07",
    portcoId: "vertex",
    name: "Vendor data room build & QofE prep",
    valueDriver: "Org & Talent",
    thesisValueAtStake: 0,
    valueAtStakeUnit: "EBITDA $M",
    owner: { name: "Sofia Rinaldi", title: "CFO", company: "Portco" },
    aresSponsor: "Henry Tanaka",
    steercoId: "stc-vertex",
    taskForceId: "tf-vertex-exit",
    status: "On Track",
    stage: "Design",
    startDate: "2025-10-01",
    targetCompletionDate: "2026-12-31",
    lastUpdateDate: "2025-11-08",
    nextMilestone: {
      description: "QofE engagement kickoff with EY",
      dueDate: "2026-01-15",
    },
    pastMilestones: [
      { description: "QofE advisor selected (EY)", dueDate: "2025-10-25", done: true },
    ],
    kpis: [
      { name: "Data room population", baseline: 0, current: 8, target: 100, unit: "%", higherIsBetter: true },
    ],
    latestUpdate:
      "Starting exit-prep workstream 18 months ahead of process — high-quality vendor data room is the differentiator in a competitive auction.",
    risks: [],
    exitThesisLink:
      "Direct enabler of the exit process; sequenced early so first-round bid quality is not compromised by data gaps.",
    pillar: "GTM rebuild & NRR expansion",
  },
];

// ---------------------------------------------------------------------------
// Capital Structure Snapshots
// ---------------------------------------------------------------------------

export const capStructs: CapStructSnapshot[] = [
  {
    portcoId: "meridian",
    totalDebt: 185,
    netDebt: 211,
    netLeverage: 4.4,
    exitLeverageTarget: 3.0,
    revolverCapacity: 40,
    revolverDrawn: 0,
    covenantType: "Springing 1.10x FCCR if revolver >35% drawn",
    covenantHeadroom: "1.34x actual vs. 1.10x required (24bps headroom)",
    liquidityFlag: "Healthy",
    ltmFcf: 31,
    cashOnHand: 18,
  },
  {
    portcoId: "carta",
    totalDebt: 157,
    netDebt: 156,
    netLeverage: 5.4,
    exitLeverageTarget: 3.5,
    revolverCapacity: 25,
    revolverDrawn: 12,
    covenantType: "Springing 1.10x FCCR if revolver >35% drawn (currently 48% — covenant LIVE)",
    covenantHeadroom: "1.15x actual vs. 1.10x required (5bps headroom — Tight)",
    liquidityFlag: "Tight",
    ltmFcf: 9,
    cashOnHand: 4,
  },
  {
    portcoId: "vertex",
    totalDebt: 80,
    netDebt: 79,
    netLeverage: 3.3,
    exitLeverageTarget: 1.8,
    revolverCapacity: 15,
    revolverDrawn: 0,
    covenantType: "Maintenance 4.5x net leverage; min liquidity $10M",
    covenantHeadroom: "3.3x actual vs. 4.5x covenant (1.2 turns headroom)",
    liquidityFlag: "Healthy",
    ltmFcf: 18,
    cashOnHand: 22,
  },
];

// ---------------------------------------------------------------------------
// Exit Value Bridges
// ---------------------------------------------------------------------------

export const exitBridges: ExitBridge[] = [
  {
    portcoId: "meridian",
    entryEbitda: 42,
    currentEbitda: 48,
    exitTargetEbitda: 72,
    entryMultiple: 6.5,
    exitMultiple: 8.5,
    impliedExitEV: 612,
    impliedMoic: 2.4,
    items: [
      { label: "Sales comp & territory (realized)", pillar: "Pricing discipline & sales productivity", ebitdaContribution: 2.4, status: "Realized" },
      { label: "Pricing engine — Phase 1", pillar: "Pricing discipline & sales productivity", ebitdaContribution: 3.6, status: "Realized" },
      { label: "Strategic accounts program", pillar: "Pricing discipline & sales productivity", ebitdaContribution: 3.1, status: "In-flight" },
      { label: "Pricing engine — Phase 2", pillar: "Pricing discipline & sales productivity", ebitdaContribution: 4.2, status: "In-flight" },
      { label: "DC footprint rationalization", pillar: "Footprint rationalization", ebitdaContribution: 5.8, status: "In-flight" },
      { label: "ERP / data productivity", pillar: "ERP modernization & data foundation", ebitdaContribution: 3.5, status: "Planned" },
      { label: "Inventory optimization (cost-of-goods)", pillar: "Working capital release", ebitdaContribution: 1.4, status: "Planned" },
    ],
  },
  {
    portcoId: "carta",
    entryEbitda: 31,
    currentEbitda: 29,
    exitTargetEbitda: 52,
    entryMultiple: 7.0,
    exitMultiple: 6.5,
    impliedExitEV: 338,
    impliedMoic: 1.8,
    items: [
      { label: "Same-site volume recovery (Q3)", pillar: "Same-site revenue recovery", ebitdaContribution: 1.2, status: "Realized" },
      { label: "Site closures — 3 of 4 (realized)", pillar: "Site portfolio rationalization (4 closures)", ebitdaContribution: 3.2, status: "Realized" },
      { label: "United contract uplift", pillar: "Payor mix optimization", ebitdaContribution: 0.9, status: "Realized" },
      { label: "Riverside closure", pillar: "Site portfolio rationalization (4 closures)", ebitdaContribution: 1.3, status: "In-flight" },
      { label: "Denials & charge capture", pillar: "Payor mix optimization", ebitdaContribution: 2.1, status: "In-flight" },
      { label: "Top-10 payor renegotiation", pillar: "Payor mix optimization", ebitdaContribution: 5.2, status: "In-flight" },
      { label: "Same-site recovery (run-rate)", pillar: "Same-site revenue recovery", ebitdaContribution: 3.6, status: "Planned" },
      { label: "Clinical labor optimization", pillar: "Clinical labor productivity", ebitdaContribution: 3.8, status: "Planned" },
      { label: "Digital front door", pillar: "Same-site revenue recovery", ebitdaContribution: 1.1, status: "Planned" },
      { label: "Other / contingency", pillar: "Same-site revenue recovery", ebitdaContribution: -0.4, status: "Planned" },
    ],
  },
  {
    portcoId: "vertex",
    entryEbitda: 18,
    currentEbitda: 24,
    exitTargetEbitda: 48,
    entryMultiple: 9.0,
    exitMultiple: 14.0,
    impliedExitEV: 672,
    impliedMoic: 3.1,
    items: [
      { label: "Cost rebase (realized in pre-pack)", pillar: "R&D rationalization", ebitdaContribution: 4.0, status: "Realized" },
      { label: "Pricing & packaging — Phase 1", pillar: "Pricing & packaging overhaul", ebitdaContribution: 2.0, status: "Realized" },
      { label: "Pricing & packaging — Phase 2", pillar: "Pricing & packaging overhaul", ebitdaContribution: 4.3, status: "In-flight" },
      { label: "AI customer support deflection", pillar: "AI-native product roadmap", ebitdaContribution: 2.1, status: "In-flight" },
      { label: "Customer success / NRR expansion", pillar: "GTM rebuild & NRR expansion", ebitdaContribution: 3.4, status: "In-flight" },
      { label: "R&D — legacy mobile sunset", pillar: "R&D rationalization", ebitdaContribution: 3.6, status: "In-flight" },
      { label: "Sales-led → PLG motion", pillar: "GTM rebuild & NRR expansion", ebitdaContribution: 6.8, status: "Planned" },
      { label: "AI roadmap Phase 1 (run-rate)", pillar: "AI-native product roadmap", ebitdaContribution: 5.5, status: "Planned" },
      { label: "Other (services/PS)", pillar: "GTM rebuild & NRR expansion", ebitdaContribution: -3.7, status: "Planned" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Benchmarks
// ---------------------------------------------------------------------------

export const benchmarks: BenchmarkMetric[] = [
  {
    metric: "Gross margin",
    unit: "%",
    higherIsBetter: true,
    portcoValues: { meridian: 29.4, carta: 64.2, vertex: 71.8 },
    portfolioMedian: 64.2,
    industryBenchmark: 30.5, // industry-mixed; demo
    bestInClass: 78.5,
  },
  {
    metric: "SG&A % of revenue",
    unit: "%",
    higherIsBetter: false,
    portcoValues: { meridian: 18.2, carta: 26.8, vertex: 41.0 },
    portfolioMedian: 26.8,
    industryBenchmark: 24.0,
    bestInClass: 18.0,
  },
  {
    metric: "DSO",
    unit: "days",
    higherIsBetter: false,
    portcoValues: { meridian: 52, carta: 61, vertex: 38 },
    portfolioMedian: 52,
    industryBenchmark: 48,
    bestInClass: 32,
  },
  {
    metric: "Revenue per FTE",
    unit: "$K",
    higherIsBetter: true,
    portcoValues: { meridian: 412, carta: 198, vertex: 285 },
    portfolioMedian: 285,
    industryBenchmark: 240,
    bestInClass: 480,
  },
  {
    metric: "IT spend % of revenue",
    unit: "%",
    higherIsBetter: false,
    portcoValues: { meridian: 1.4, carta: 2.1, vertex: 27.0 },
    portfolioMedian: 2.1,
    industryBenchmark: 2.0,
    bestInClass: 1.2,
  },
  {
    metric: "AI maturity score",
    unit: "/5",
    higherIsBetter: true,
    portcoValues: { meridian: 2.0, carta: 1.5, vertex: 4.0 },
    portfolioMedian: 2.0,
    industryBenchmark: 2.2,
    bestInClass: 4.5,
  },
];

// ---------------------------------------------------------------------------
// AI Use Cases
// ---------------------------------------------------------------------------

export const aiUseCases: AIUseCase[] = [
  {
    id: "ai-01",
    portcoId: "vertex",
    name: "AI customer support deflection",
    function: "Service",
    maturity: "Pilot",
    vendor: "Decagon",
    owner: "Kara Mendez",
    impactEstimate: 2.1,
    description: "LLM front-line agent resolving 38% of inbound tickets without human escalation.",
  },
  {
    id: "ai-02",
    portcoId: "vertex",
    name: "AI Dispatch Copilot",
    function: "Product",
    maturity: "Pilot",
    vendor: "In-house (OpenAI)",
    owner: "Lena Park",
    impactEstimate: 4.5,
    description: "Native AI feature optimizing tech routing — basis for Best-tier upsell.",
  },
  {
    id: "ai-03",
    portcoId: "vertex",
    name: "Smart Estimates",
    function: "Product",
    maturity: "Scaled",
    vendor: "In-house",
    owner: "Lena Park",
    impactEstimate: 1.0,
    description: "Auto-generated job estimates from photo + customer notes.",
  },
  {
    id: "ai-04",
    portcoId: "vertex",
    name: "Sales call summarization & coaching",
    function: "Sales",
    maturity: "Scaled",
    vendor: "Gong",
    owner: "Rita Soto",
    impactEstimate: 0.8,
    description: "Auto-summarized calls + AI-coached rep feedback embedded in pipeline reviews.",
  },
  {
    id: "ai-05",
    portcoId: "meridian",
    name: "Dynamic pricing engine",
    function: "Sales",
    maturity: "Pilot",
    vendor: "PROS",
    owner: "Tina Marx",
    impactEstimate: 4.2,
    description: "AI-driven SKU-level price recommendations for sales reps at quote time.",
  },
  {
    id: "ai-06",
    portcoId: "meridian",
    name: "Demand forecasting",
    function: "Ops",
    maturity: "Pilot",
    vendor: "o9 Solutions",
    owner: "Ramon Diaz",
    impactEstimate: 1.8,
    description: "ML-based demand forecast feeding inventory plan; piloted in 2 DCs.",
  },
  {
    id: "ai-07",
    portcoId: "meridian",
    name: "AP invoice processing automation",
    function: "Finance",
    maturity: "Scaled",
    vendor: "Stampli",
    owner: "Jim Calloway",
    impactEstimate: 0.4,
    description: "OCR + LLM-based three-way match. 78% straight-through processing.",
  },
  {
    id: "ai-08",
    portcoId: "meridian",
    name: "Quote response time optimizer",
    function: "Sales",
    maturity: "Idea",
    vendor: "TBD",
    owner: "Ed Rivera",
    impactEstimate: 0.6,
    description: "Triage incoming quote requests; auto-respond to standard SKUs.",
  },
  {
    id: "ai-09",
    portcoId: "carta",
    name: "Denials prediction & prevention",
    function: "Finance",
    maturity: "Pilot",
    vendor: "Waystar",
    owner: "Brent Holloway",
    impactEstimate: 1.2,
    description: "ML scores claims at submission for denial risk; auto-flags for pre-billing fix.",
  },
  {
    id: "ai-10",
    portcoId: "carta",
    name: "Patient outreach & no-show prediction",
    function: "Service",
    maturity: "Idea",
    vendor: "TBD",
    owner: "Carmen Lopez",
    impactEstimate: 0.5,
    description: "Identify high no-show risk visits; targeted reminder cadence.",
  },
  {
    id: "ai-11",
    portcoId: "carta",
    name: "Nurse scheduling optimizer",
    function: "Ops",
    maturity: "Killed",
    vendor: "QGenda",
    owner: "Carmen Lopez",
    impactEstimate: 0,
    description: "POC abandoned — workflow constraints not met; rebooting with different vendor.",
  },
  {
    id: "ai-12",
    portcoId: "carta",
    name: "Coding assist (medical)",
    function: "Finance",
    maturity: "Idea",
    vendor: "TBD",
    owner: "Brent Holloway",
    impactEstimate: 0.8,
    description: "LLM-assisted medical coding to reduce coder hours and lift charge capture.",
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getPortco(id: string) {
  return portcos.find((p) => p.id === id);
}
export function getSteerco(id: string) {
  return steercos.find((s) => s.id === id);
}
export function getTaskForce(id: string | null) {
  if (!id) return null;
  return taskForces.find((t) => t.id === id) ?? null;
}
export function initiativesByPortco(portcoId: string) {
  return initiatives.filter((i) => i.portcoId === portcoId);
}
export function getCapStruct(portcoId: string) {
  return capStructs.find((c) => c.portcoId === portcoId);
}
export function getExitBridge(portcoId: string) {
  return exitBridges.find((b) => b.portcoId === portcoId);
}
