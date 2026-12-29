import type { FamilyKey } from "@/lib/site";

/** One page per area of expertise, aimed at people searching for that skill. */
export type Capability = {
  slug: string; family: FamilyKey;
  title: string; metaTitle: string; description: string;
  intro: string;
  forWhom: string;
  situations: string[];
  deliver: { title: string; text: string }[];
  tools: string[];
  projects: string[];
  services: string[];
  subject: string; cta: string;
};

export const CAPABILITIES: Capability[] = [
  {
    slug: "data-analysis", family: "analysis",
    title: "Data analysis", metaTitle: "Data analysis consultant (Python, SQL, R, Excel)",
    description: "Data cleaning, statistical analysis, and clear reports for organizations that need answers from their own data. English and French.",
    intro: "You have the data. We check it, analyze it, and give you an answer you can explain to someone else.",
    forWhom: "Companies, NGOs, and public institutions that need an analyst for a question, a report, or a season of work.",
    situations: ["Your files disagree and nobody knows which figure is right", "A donor, a board, or a regulator is waiting for a report", "You ran a survey and need the results analyzed properly", "Your team spends days on a spreadsheet that could take minutes"],
    deliver: [
      { title: "A data check", text: "Missing values, duplicates, and conflicting records, listed with what we did about each." },
      { title: "The analysis", text: "Statistics suited to your question, with the uncertainty stated." },
      { title: "A written report", text: "Findings first, then the charts and tables that support them." },
      { title: "The working files", text: "Clean data and scripts, so the analysis can be repeated." },
    ],
    tools: ["Python", "SQL", "R", "Excel", "Power Query"],
    projects: ["customer-returns-analysis", "africa-ai-governance-index-central-africa", "strategy-project-documents-icfesw"],
    services: ["analytics-reporting", "climate-agricultural-risk-analytics"],
    subject: "Data analysis inquiry", cta: "Ask about data analysis",
  },
  {
    slug: "business-intelligence", family: "analysis",
    title: "Business intelligence", metaTitle: "Business intelligence and dashboards (Power BI, Tableau)",
    description: "Dashboards and automated reports in Power BI, Tableau, and Excel for finance, operations, and program teams.",
    intro: "Dashboards your managers open every week, built on figures they agree with.",
    forWhom: "Finance, operations, and program teams that report the same figures every week or month.",
    situations: ["Each department reports a different number for the same thing", "Monthly reports are rebuilt by hand", "A dashboard exists, but nobody trusts it", "Managers wait days for a simple figure"],
    deliver: [
      { title: "Agreed definitions", text: "One written meaning for each indicator, approved before we build anything." },
      { title: "A connected data source", text: "Figures drawn from your systems, with checks when something looks wrong." },
      { title: "The dashboard", text: "In Power BI, Tableau, or Excel, designed around the decisions you make." },
      { title: "Training", text: "Your team learns to update it, question it, and extend it." },
    ],
    tools: ["Power BI", "Tableau", "Excel", "Power Query", "SQL", "Streamlit"],
    projects: ["customer-returns-analysis", "ai-reliability-evaluation", "africa-ai-governance-index-central-africa"],
    services: ["analytics-reporting"],
    subject: "Business intelligence inquiry", cta: "Ask about a dashboard",
  },
  {
    slug: "data-engineering", family: "engineering",
    title: "Data engineering", metaTitle: "Data engineering consultant (Python, SQL, ETL, APIs)",
    description: "Data pipelines, databases, migrations, and API integration, with quality checks and documentation your team can maintain.",
    intro: "We move data from where it is created to where it is needed, and check it on the way.",
    forWhom: "Organizations replacing spreadsheets, joining several systems, or moving to a new one.",
    situations: ["The same data is typed into several systems", "You are changing software and cannot lose your history", "An API is available, but nothing uses it yet", "Errors are found only after the report is sent"],
    deliver: [
      { title: "A map of your data", text: "Where each figure comes from, who changes it, and where it goes." },
      { title: "Working pipelines", text: "Scheduled jobs that collect, clean, and load your data." },
      { title: "Quality checks", text: "Automatic tests and totals compared with the source, so problems show up early." },
      { title: "Documentation", text: "Instructions clear enough for a new colleague to follow." },
    ],
    tools: ["Python", "SQL", "PostgreSQL", "SQLite", "Snowflake", "Azure", "REST APIs", "Docker"],
    projects: ["tender-screening-tool", "africa-ai-policy-lab-platform", "acousmac-decision-support"],
    services: ["data-engineering-migration"],
    subject: "Data engineering inquiry", cta: "Ask about a data system",
  },
  {
    slug: "ai-automation", family: "engineering",
    title: "Workflow and AI automation", metaTitle: "Workflow automation and AI agents",
    description: "Automated workflows and AI agents for repetitive work such as collecting, screening, sorting, and reporting, with human review where it matters.",
    intro: "Some work is repetitive but still needs judgment. We automate the repetition and leave the judgment to your team.",
    forWhom: "Teams that spend hours each week searching, sorting, copying, or summarizing.",
    situations: ["Someone checks the same websites or inboxes every morning", "Documents are sorted and summarized by hand", "Information is copied from email into a spreadsheet", "You tried an AI tool and could not rely on its answers"],
    deliver: [
      { title: "A clear task", text: "We write down what the automation does, what it must never do, and who approves the result." },
      { title: "A working automation", text: "Scripts, scheduled jobs, or an AI agent connected to the tools you use." },
      { title: "A test on real cases", text: "We compare its output with your team's own decisions before it goes live." },
      { title: "Controls", text: "Logs, limits, and a way to stop it." },
    ],
    tools: ["Python", "AI agents", "Google Sheets API", "Scheduled workflows", "SQLite"],
    projects: ["tender-screening-tool", "weekly-opportunity-monitoring", "ai-reliability-evaluation"],
    services: ["data-engineering-migration"],
    subject: "Automation inquiry", cta: "Ask about automation",
  },
  {
    slug: "machine-learning", family: "ai",
    title: "Machine learning", metaTitle: "Machine learning and AI evaluation consultant",
    description: "Predictive models, evaluation of language models, and model monitoring, tested on data the model has never seen.",
    intro: "A model is useful when you know how often it is wrong. We build and test models with that question in mind.",
    forWhom: "Technology companies, research teams, and organizations deciding whether to rely on a model.",
    situations: ["You have historical data and want to predict what comes next", "A supplier claims high accuracy and you want it checked", "Your model worked last year and seems worse now", "You need to know which AI answers a person should review"],
    deliver: [
      { title: "A simple baseline", text: "A basic method to beat, so you can see whether machine learning adds anything." },
      { title: "The model", text: "Trained and tested on separate data, with reproducible code." },
      { title: "An evaluation report", text: "Where it works, where it fails, and how sure we are." },
      { title: "Monitoring", text: "Checks that tell you when the model needs attention." },
    ],
    tools: ["Python", "scikit-learn", "PyTorch", "TensorFlow", "FastAPI", "Docker"],
    projects: ["ai-reliability-evaluation", "agricultural-early-warning-lake-chad", "customer-returns-analysis"],
    services: ["calibrated-surrogate-models", "ai-act-evidence-lab"],
    subject: "Machine learning inquiry", cta: "Ask about machine learning",
  },
  {
    slug: "scientific-computing", family: "ai",
    title: "Scientific computing", metaTitle: "Scientific computing and physics-informed AI",
    description: "Simulation, optimization, and physics-informed machine learning for engineering and research teams, with stated uncertainty.",
    intro: "Our specialist field: models that respect the physics, run fast, and report their own uncertainty.",
    forWhom: "Engineering companies, laboratories, and research groups working with physical systems.",
    situations: ["Each simulation takes hours and you need thousands", "Tests are too expensive to cover every option", "You must justify a design choice with a margin of error", "Simulation and measurement disagree"],
    deliver: [
      { title: "A fast model", text: "A stand-in for your slow simulation, trained on your own runs or measurements." },
      { title: "Error ranges", text: "An interval around each prediction, checked against data held back for testing." },
      { title: "Better designs", text: "A search across your options within your manufacturing limits." },
      { title: "Reproducible code", text: "Scripts and settings your engineers can run again." },
    ],
    tools: ["MATLAB", "COMSOL", "Python", "Gaussian processes", "Conformal prediction", "Bayesian optimization"],
    projects: ["acoustic-modeling-research", "acousmac-decision-support", "agricultural-early-warning-lake-chad"],
    services: ["calibrated-surrogate-models", "industrial-ai-process-modelling", "measurement-experiment-design"],
    subject: "Scientific computing inquiry", cta: "Ask about a modeling question",
  },
  {
    slug: "ai-governance", family: "governance",
    title: "AI governance", metaTitle: "AI governance, readiness, and evaluation consultant",
    description: "AI readiness assessments, governance reviews, institutional diagnostics, and training for ministries, international organizations, and companies.",
    intro: "Rules for AI work when people can apply them. We assess where you stand and help you set rules your staff can follow.",
    forWhom: "Ministries, regulators, international organizations, NGOs, and companies in regulated markets.",
    situations: ["Staff already use AI tools and there is no policy", "You are about to buy an AI system and need the right questions", "A partner or funder asks how you manage AI risk", "You need comparable evidence across countries or institutions"],
    deliver: [
      { title: "An assessment", text: "Your current practice compared with the laws and standards that apply to you." },
      { title: "A ranked list of gaps", text: "What to fix first, who should own it, and what it involves." },
      { title: "Policies and tools", text: "Short documents, checklists, and registers written for the people who will use them." },
      { title: "Training", text: "Sessions for leaders and staff, in English or French." },
    ],
    tools: ["Governance indicators", "Institutional diagnostics", "EU AI Act", "NIST AI RMF", "African Union frameworks"],
    projects: ["africa-ai-governance-index-central-africa", "institutional-audit-university-institute", "ai-reliability-evaluation"],
    services: ["ai-governance-advisory", "institutional-diagnostics-evaluation", "data-protection-ai-readiness-sprint", "ai-act-evidence-lab", "physiq-academy"],
    subject: "AI governance inquiry", cta: "Ask about AI governance",
  },
];
