export type HoldPhase = "Diagnose" | "Stabilize" | "Optimize" | "Exit-Ready";

export type InitiativeStatus =
  | "On Track"
  | "At Risk"
  | "Off Track"
  | "Complete"
  | "Not Started";

export type InitiativeStage =
  | "Diagnose"
  | "Design"
  | "Pilot"
  | "Scale"
  | "Embed";

export type ValueDriver =
  | "Revenue"
  | "Cost"
  | "Working Capital"
  | "Tech & AI"
  | "Org & Talent"
  | "Capital Structure";

export type ValueAtStakeUnit = "EBITDA $M" | "Cash $M" | "Leverage turns";

export type RiskType =
  | "Execution"
  | "Liquidity"
  | "Covenant"
  | "Customer"
  | "Talent"
  | "Market";

export type LiquidityFlag = "Healthy" | "Watch" | "Tight";

export type Org = "Ares" | "Portco" | "Board" | "Advisor";

export type Person = {
  name: string;
  title: string;
  org?: Org;
  company?: "Portco" | "Ares";
};

export type KPI = {
  name: string;
  baseline: number;
  current: number;
  target: number;
  unit: string;
  higherIsBetter?: boolean;
};

export type Risk = {
  description: string;
  type: RiskType;
};

export type Milestone = {
  description: string;
  dueDate: string;
  done?: boolean;
};

export type Initiative = {
  id: string;
  portcoId: string;
  name: string;
  valueDriver: ValueDriver;
  thesisValueAtStake: number;
  valueAtStakeUnit: ValueAtStakeUnit;
  owner: { name: string; title: string; company: "Portco" | "Ares" };
  aresSponsor: string;
  steercoId: string;
  taskForceId: string | null;
  status: InitiativeStatus;
  stage: InitiativeStage;
  startDate: string;
  targetCompletionDate: string;
  lastUpdateDate: string;
  nextMilestone: Milestone;
  pastMilestones: Milestone[];
  kpis: KPI[];
  latestUpdate: string;
  risks: Risk[];
  exitThesisLink: string;
  pillar: string;
};

export type OpenDecision = {
  description: string;
  raisedDate: string;
  owner: string;
  type: "Operating" | "Capital" | "Talent" | "Exit";
};

export type Steerco = {
  id: string;
  portcoId: string;
  name: string;
  cadence: "Weekly" | "Bi-weekly" | "Monthly";
  cadenceNote?: string;
  members: Person[];
  lastMeetingDate: string;
  nextMeetingDate: string;
  openDecisions: OpenDecision[];
};

export type TaskForce = {
  id: string;
  portcoId: string;
  steercoId: string;
  name: string;
  cadence: "Weekly" | "Bi-weekly";
  lead: { name: string; title: string };
  members: Person[];
  workstreams: string[];
};

export type CapStructSnapshot = {
  portcoId: string;
  totalDebt: number;
  netDebt: number;
  netLeverage: number;
  exitLeverageTarget: number;
  revolverCapacity: number;
  revolverDrawn: number;
  covenantType: string;
  covenantHeadroom: string;
  liquidityFlag: LiquidityFlag;
  ltmFcf: number;
  cashOnHand: number;
};

export type BridgeItemStatus = "Realized" | "In-flight" | "Planned";

export type BridgeItem = {
  label: string;
  pillar: string;
  ebitdaContribution: number;
  status: BridgeItemStatus;
};

export type ExitBridge = {
  portcoId: string;
  entryEbitda: number;
  currentEbitda: number;
  exitTargetEbitda: number;
  entryMultiple: number;
  exitMultiple: number;
  items: BridgeItem[];
  impliedExitEV: number;
  impliedMoic: number;
};

export type Portco = {
  id: string;
  name: string;
  shortName: string;
  sector: string;
  situation: string;
  entryDate: string; // ISO
  exitTargetDate: string; // ISO (approx)
  exitTargetLabel: string; // "Q1 2027"
  monthsInHold: number;
  monthsToExit: number;
  totalHoldMonths: number;
  capitalStructure: string;
  entryEbitda: number;
  currentEbitda: number;
  exitTargetEbitda: number;
  entryLeverage: number;
  currentLeverage: number;
  exitTargetLeverage: number;
  exitThesis: string;
  impliedMoic: number;
  holdPhase: HoldPhase;
  thesisPillars: string[];
  aresEquityStake: number;
  boardSeats: string;
  liquidityFlag: LiquidityFlag;
};

export type BenchmarkMetric = {
  metric: string;
  unit: string;
  higherIsBetter: boolean;
  portcoValues: Record<string, number>; // portcoId -> value
  portfolioMedian: number;
  industryBenchmark: number;
  bestInClass: number;
};

export type AIMaturity = "Idea" | "Pilot" | "Scaled" | "Killed";

export type AIUseCase = {
  id: string;
  portcoId: string;
  name: string;
  function: "Sales" | "Ops" | "Finance" | "Service" | "Product";
  maturity: AIMaturity;
  vendor: string;
  owner: string;
  impactEstimate: number; // $M
  description: string;
};
