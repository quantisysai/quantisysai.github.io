/** Shared copy used across pages. Business facts live in site.ts. */

export const nav = [
  { href: "/pixelleaf", label: "PixelLeaf Studios" },
  { href: "/enterprise", label: "Enterprise" },
  { href: "/consulting", label: "Consulting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const studioAreas = [
  {
    title: "Digital wellbeing",
    text: "Apps that help people become more intentional about screen time and break habitual scrolling.",
  },
  {
    title: "Learning through play",
    text: "Hands-on experiences that help children explore science, engineering and problem-solving.",
  },
  {
    title: "Everyday productivity",
    text: "Simple, well-crafted tools for everyday tasks and shared moments.",
  },
  {
    title: "Interactive stories & games",
    text: "Creative digital experiences that are fun and worth the time spent.",
  },
];

export const studioPrinciples = [
  {
    title: "Respect attention",
    text: "No dark patterns, endless feeds or manipulative notifications. Apps should leave people better off than they found them.",
  },
  {
    title: "Collect less",
    text: "We only collect data an app genuinely needs to work, and each app has its own clear privacy policy.",
  },
  {
    title: "Design for families",
    text: "Experiences for children are built with parents in mind: age-appropriate and transparent.",
  },
];

export const enterpriseProducts = [
  {
    name: "Agentic Underwriting",
    summary:
      "Specialist AI agents gather their own evidence on each application and return a recommendation for manual review.",
    points: [
      "Built first for merchant underwriting, extensible to other review workflows",
      "Every recommendation comes with the evidence behind it",
      "Deploys inside the institution's own environment and connects to existing underwriting tools by API",
    ],
  },
  {
    name: "Agentic Portfolio Risk Monitoring",
    summary: "AI agents that continuously watch portfolios for emerging credit and fraud risk and flag accounts for review.",
    points: [
      "Continuous monitoring instead of periodic manual sweeps",
      "Clear reasons attached to every flag",
      "Analysts stay in control of every action",
    ],
  },
  {
    name: "Decision Engine",
    summary: "Deploy scoring models and credit and fraud policies as auditable, production decisions.",
    points: [
      "Scoring API and rules engine in one place",
      "Champion-challenger strategies to test changes safely",
      "Less manual rules coding and fewer IT hand-offs",
    ],
  },
];

export const consultingServices = [
  {
    title: "Get through AI governance",
    text: "Prepare AI use cases and vendors for governance review: risk assessments, data-use and safety questions, documentation and approvals.",
  },
  {
    title: "Deploy AI safely",
    text: "Roll out enterprise AI assistants and agents on secure infrastructure, with the controls, monitoring and training to match.",
  },
  {
    title: "Build AI that does real work",
    text: "Predictive models, generative AI and agents that take over manual, multi-step review work, with a person approving every decision.",
  },
  {
    title: "Advise startups",
    text: "Product, technology and AI strategy for founders, and apps built from first prototype to launch.",
  },
];

export const engagementSteps = [
  {
    title: "Understand the challenge",
    text: "Start from the business problem: the decisions involved, the people who make them, the data available and the regulatory constraints.",
  },
  {
    title: "Choose the right approach",
    text: "Match the method to the problem. Sometimes that's a model or an agent; often it's sound data engineering or a clear rule set.",
  },
  {
    title: "Design and validate",
    text: "Build early, test on real data and review results with the people who will use them, covering accuracy, robustness and fairness.",
  },
  {
    title: "Implement and measure",
    text: "Deliver with monitoring, documentation and handover. Agree on success measures up front and track them after launch.",
  },
];
