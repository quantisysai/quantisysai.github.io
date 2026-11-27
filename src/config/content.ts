/** Shared marketing copy used across pages. */
import type { IconName } from "../components/Icon.astro";

export interface Capability {
  icon: IconName;
  title: string;
  text: string;
}

export const capabilities: Capability[] = [
  {
    icon: "cpu",
    title: "Artificial Intelligence",
    text: "Machine learning and generative AI applied to real workflows, with the evaluation, monitoring and governance needed to run them responsibly.",
  },
  {
    icon: "chart",
    title: "Advanced Analytics",
    text: "Statistical modeling, forecasting and decision analysis that turn complex data into clear, defensible answers.",
  },
  {
    icon: "shield",
    title: "Financial Services & Risk",
    text: "Risk, underwriting, fraud and customer analytics built for regulated environments where accuracy and explainability matter.",
  },
  {
    icon: "pulse",
    title: "Healthcare Analytics",
    text: "Risk stratification, population health and operational analytics designed around clinical context and data privacy.",
  },
  {
    icon: "workflow",
    title: "Intelligent Automation",
    text: "Automating repetitive, rules-heavy work such as reconciliations, reviews and reporting so teams can focus on judgment.",
  },
  {
    icon: "code",
    title: "Software Product Engineering",
    text: "Design and development of web and mobile software, from first prototype to a dependable, maintainable product.",
  },
];

export const engagementSteps = [
  {
    title: "Understand the challenge",
    short: "Start from the business problem, the decisions involved and the constraints that matter.",
    long: "Every engagement begins with the business problem rather than the technology. We work to understand the decisions involved, the people who make them, the data available and the regulatory or operational constraints that shape what a good answer looks like.",
  },
  {
    title: "Choose the right approach",
    short: "Select the analytical method and technology that fit — which is not always the newest one.",
    long: "We match the method to the problem. Sometimes that is a machine learning model or a generative AI workflow; often it is sound data engineering, a well-designed rule set or a clear analysis. The goal is the simplest approach that reliably works.",
  },
  {
    title: "Design and validate",
    short: "Prototype quickly, test against real data and confirm the solution works before scaling it.",
    long: "We build early, test against real data and review results with the people who will use them. Validation covers accuracy, robustness, fairness where relevant, and whether the output actually changes a decision for the better.",
  },
  {
    title: "Implement and measure",
    short: "Put it into production with monitoring, documentation and clear measures of success.",
    long: "Solutions are delivered with the monitoring, documentation and handover needed to run them in production. We agree on how success will be measured up front, and track it after launch.",
  },
];

export const principles = [
  {
    title: "Technology should solve meaningful problems.",
    text: "We start with the problem worth solving, not the tool we want to use.",
  },
  {
    title: "Intelligence should translate into practical outcomes.",
    text: "A model or an insight only matters when it improves a real decision or experience.",
  },
  {
    title: "Software should be intuitive and thoughtfully designed.",
    text: "Good engineering is invisible to the people using it. Good design respects their time.",
  },
  {
    title: "Innovation should be responsible and sustainable.",
    text: "We build with privacy, transparency and long-term maintainability in mind from the start.",
  },
];
