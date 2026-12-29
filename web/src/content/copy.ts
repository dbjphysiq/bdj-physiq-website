import { DOWNLOADS, type FamilyKey } from "@/lib/site";

/**
 * Page copy for the homepage, the hire page, the contact page, the menu and the
 * footer, in English and French. Both languages share the same page components,
 * so a new entry must be written in both.
 */
export type Lang = "en" | "fr";
type Item = { title: string; text: string };
type NavLink = { href: string; label: string };

export type Copy = {
  nav: NavLink[];
  contactLink: NavLink;
  otherLang: { href: string; label: string; aria: string };
  menu: [open: string, close: string];
  home: {
    title: string; intro: string; about: string;
    primary: NavLink; secondary: NavLink; photoRole: string;
    founderTitle: string; founderText: string[]; qualificationsTitle: string; qualifications: string[];
    achievementsTitle: string; achievements: string[]; founderLink: NavLink;
    servicesTitle: string; servicesIntro: string; servicesLink: NavLink;
    workTitle: string; workIntro: string; workLink: NavLink;
    engageTitle: string; engageIntro: string;
    specialistTitle: string; specialistText: string[]; specialistLink: NavLink; chartLabel: string; chartNote: string;
    workingTitle: string; working: Item[];
    closing: { title: string; text: string; link: NavLink }[];
  };
  families: Record<FamilyKey, { title: string; intro: string; items: string[]; links: NavLink[] }>;
  supporting: { title: string; intro: string; items: Item[] };
  engagements: { name: string; use: string; time: string }[];
  engagementsHead: [string, string, string];
  engagementsNote: string;
  hire: {
    name: string; title: string; intro: string; actions: { cv: string; interview: string; github: string; linkedin: string };
    interviewSubject: string; interviewLines: string[];
    openTitle: string; open: Item[];
    offerTitle: string; offer: Item[];
    toolsTitle: string; toolsIntro: string; toolsHead: [string, string, string]; tools: { area: string; tools: string; proof: string; href?: string }[];
    samplesTitle: string; samplesIntro: string; samples: { title: string; text: string; href: string; label: string }[];
    experienceTitle: string; experience: { role: string; org: string; dates: string; text: string }[]; experienceLink: NavLink;
    educationTitle: string; education: string[]; honorsTitle: string; honors: string[];
    practicalTitle: string; practical: Item[];
    downloadsTitle: string; downloadsIntro: string; downloads: { title: string; text: string; href: string }[];
    closeTitle: string; closeText: string;
  };
  contact: {
    title: string; intro: string;
    routes: { id: string; title: string; text: string; subject: string; lines: string[]; button: string }[];
    direct: { email: string; phone: string; base: string; hours: string; hoursText: string };
    nextTitle: string; next: Item[];
  };
  footer: { company: string; services: string; contact: string; tagline: string; hours: string; links: NavLink[]; serviceLinks: NavLink[]; legal: NavLink[] };
};

const GH = "https://github.com/bdjjo";

const en: Copy = {
  nav: [
    { href: "/services", label: "Services" },
    { href: "/our-work", label: "Our Work" },
    { href: "/hire-daliwa", label: "Hire Dr. Daliwa Joseph" },
    { href: "/about", label: "About DBJ" },
    { href: "/insights", label: "Insights & Research" },
  ],
  contactLink: { href: "/contact", label: "Contact" },
  otherLang: { href: "/fr", label: "FR", aria: "Version française" },
  menu: ["Menu", "Close"],
  home: {
    title: "Data engineering, analytics, and artificial intelligence",
    intro: "We help organizations build reliable data systems, automate workflows, improve reporting, and implement AI solutions.",
    about: "DBJ PhysIQ Technologies is a founder-led consultancy based in Cameroon, delivering services in English and French.",
    primary: { href: "/contact", label: "Discuss a project" },
    secondary: { href: "/hire-daliwa", label: "Hire Dr. Daliwa Joseph" },
    photoRole: "Founder and Managing Director",
    founderTitle: "You work directly with the founder",
    founderText: [
      "Dr. Daliwa Joseph Bainamndi leads every engagement. He trained as a physicist, then in artificial intelligence and data science, and has applied both to AI policy, institutional audits, agriculture, and engineering research.",
      "The person who scopes your project is the person who builds it, explains it, and hands it over.",
    ],
    qualificationsTitle: "Qualifications",
    qualifications: [
      "PhD in Physics, University of Ngaoundéré",
      "MSc in AI and Data Science with Distinction, University of Hull (Chevening Scholar)",
      "Fulbright Visiting Researcher, University of Missouri",
      "Associate Researcher, LOMC, a joint CNRS research unit in France",
    ],
    achievementsTitle: "Selected achievements",
    achievements: [
      "Led the Central Africa chapter of the 2026 Africa AI Governance Index, scoring 80 indicators in each of nine countries",
      "First author of three peer-reviewed papers, including one in the Journal of the Acoustical Society of America",
      "Wrote the curriculum and led the program that trained 180 girls and young women in AI and agricultural technology",
    ],
    founderLink: { href: "/hire-daliwa", label: "See his full profile" },
    servicesTitle: "What we do",
    servicesIntro: "Four areas of work. Most projects start in one and draw on another.",
    servicesLink: { href: "/services", label: "See all services" },
    workTitle: "Selected work",
    workIntro: "Work our founder carried out personally or through the organizations named.",
    workLink: { href: "/our-work", label: "See all our work" },
    engageTitle: "Ways to work with us",
    engageIntro: "Start with a small task or a larger project. We agree the scope, the date, and the cost with you before any work begins.",
    specialistTitle: "Physics-informed AI for engineering",
    specialistText: [
      "Some engineering questions cannot be answered with data alone. Tests are expensive, records are short, or conditions keep changing.",
      "We combine physical laws with your measurements to build fast models that also report how uncertain each prediction is. The method behind this work is published and peer-reviewed.",
    ],
    specialistLink: { href: "/calibrated-surrogates", label: "Read about the method" },
    chartLabel: "Example forecast",
    chartNote: "The shaded band shows where the true value is expected to fall. It widens further into the future, and narrows when new measurements arrive.",
    workingTitle: "Working with us from abroad",
    working: [
      { title: "Shared working hours", text: "Cameroon is on UTC+1 all year. We share the European working day, and our afternoons overlap with mornings on the US East Coast." },
      { title: "A registered company", text: "Contracts and invoices come from DBJ PhysIQ Technologies SARL, registered in Cameroon under OHADA business law." },
      { title: "Your data, your rules", text: "We agree where your data will be stored and who can see it before work begins." },
      { title: "A complete handover", text: "You receive the code, the instructions, the test results, and the training your team needs to run it." },
    ],
    closing: [
      { title: "You have a project", text: "Tell us what you want to improve and when you need it. We will reply with questions or a proposed next step.", link: { href: "/contact#project", label: "Discuss a project" } },
      { title: "You are recruiting", text: "Read Dr. Bainamndi's profile, download his CV, and invite him to an interview.", link: { href: "/hire-daliwa", label: "Hire Dr. Daliwa Joseph" } },
    ],
  },
  families: {
    analysis: {
      title: "Data Analysis and Business Intelligence",
      intro: "Clear answers from the data you already hold, in reports your managers can use.",
      items: ["Data cleaning and validation", "Statistical analysis and forecasting", "Excel and Power Query automation", "Power BI and Tableau dashboards", "Management and donor reporting"],
      links: [{ href: "/data-analysis", label: "Data analysis" }, { href: "/business-intelligence", label: "Business intelligence" }],
    },
    engineering: {
      title: "Data Engineering and Automation",
      intro: "Data that arrives on time, in one place, and correct, with less manual work.",
      items: ["ETL pipelines in Python and SQL", "Databases and data migration", "API integration", "Workflow automation", "Data quality checks"],
      links: [{ href: "/data-engineering", label: "Data engineering" }, { href: "/ai-automation", label: "Workflow and AI automation" }],
    },
    ai: {
      title: "Artificial Intelligence and Machine Learning",
      intro: "Models and AI tools tested on your own data before you rely on them.",
      items: ["Predictive modeling", "AI agents", "Evaluation of language models", "Model monitoring", "Scientific computing and physics-informed AI"],
      links: [{ href: "/machine-learning", label: "Machine learning" }, { href: "/scientific-computing", label: "Scientific computing" }],
    },
    governance: {
      title: "AI Governance, Research and Evaluation",
      intro: "Evidence and practical rules for institutions that buy, use, or oversee AI.",
      items: ["AI readiness and governance assessments", "Institutional diagnostics", "Monitoring and evaluation", "Policy and applied research", "Training"],
      links: [{ href: "/ai-governance", label: "AI governance" }],
    },
  },
  supporting: {
    title: "Supporting services",
    intro: "We also take on the writing and publishing work that often surrounds a data or AI project.",
    items: [
      { title: "Writing and editing", text: "Reports, policy briefs, and technical documents." },
      { title: "Translation", text: "Between English and French, by someone who understands the technical content." },
      { title: "Proposals and tenders", text: "Technical proposals, budgets, and supporting documents." },
      { title: "Websites", text: "Design, development, and maintenance of sites your team can update." },
    ],
  },
  engagements: [
    { name: "Quick data check or correction", use: "A spreadsheet that no longer adds up, a dataset to clean, a figure to verify", time: "1 to 2 working days" },
    { name: "Statistical analysis and report", use: "A question to answer from data you already have", time: "2 to 7 working days" },
    { name: "Dashboard or automated workflow", use: "A report or task your team repeats every week or month", time: "1 to 3 weeks" },
    { name: "Technical pilot", use: "A new system or model to test before you commit to it", time: "4 to 8 weeks" },
    { name: "Expert assignment", use: "A study, evaluation, or advisory mission, remote or on site", time: "An agreed number of days" },
    { name: "Monthly technical support", use: "Regular maintenance, reporting, or advice", time: "Fixed-term agreement" },
    { name: "Employment", use: "A data or AI role in your own team", time: "Full-time or fixed-term" },
  ],
  engagementsHead: ["Engagement", "When it fits", "Usual duration"],
  engagementsNote: "Durations are typical. They start once we have your data and an agreed scope. We discuss the cost with you by phone or email.",
  hire: {
    name: "Daliwa Joseph Bainamndi, PhD",
    title: "Data Analyst, Data Engineer, Data Scientist, and AI Consultant",
    intro: "I build data pipelines, analytical tools, and AI systems that help organizations make informed decisions and automate routine work. My experience combines hands-on technical work, scientific research, institutional assessment, and program delivery.",
    actions: { cv: "Download my CV", interview: "Request an interview", github: "GitHub", linkedin: "LinkedIn" },
    interviewSubject: "Interview request: Dr. Daliwa Joseph Bainamndi",
    interviewLines: ["Organization", "Role", "Contract type and location", "Proposed dates and time zone"],
    openTitle: "What I am looking for",
    open: [
      { title: "Employment", text: "Full-time and fixed-term roles, remote or international." },
      { title: "Consulting", text: "Independent assignments and technical advice, by the day or by deliverable." },
      { title: "Partnerships", text: "Subcontracting, joint delivery, and research collaborations." },
    ],
    offerTitle: "What I bring to a team",
    offer: [
      { title: "Analysis people can act on", text: "I check the data first, choose the method that fits the question, and write up the answer in plain language, with its limits." },
      { title: "Tools that keep running", text: "I built bidscout, a Python tool that collects, checks, and scores tender notices for Lawyers Hub and updates a shared tracker." },
      { title: "AI tested before it is trusted", text: "I measure where models fail. My public studies cover financial question answering, expert review of AI output, and safety classifiers." },
      { title: "Work across languages and sectors", text: "I have worked in English and French with a policy lab, a foundation, a ministry agency, universities, and an NGO I co-founded." },
    ],
    toolsTitle: "Technical skills",
    toolsIntro: "Each area includes a place where you can see the skill in use.",
    toolsHead: ["Area", "Tools and methods", "Where to see it"],
    tools: [
      { area: "Data analysis", tools: "Python, SQL, R, Excel, Power Query", proof: "Customer and returns analysis", href: "/our-work/customer-returns-analysis" },
      { area: "Business intelligence", tools: "Power BI, Tableau, Streamlit", proof: "Financial AI audit dashboard", href: `${GH}/financial-ai-reliability-audit` },
      { area: "Data engineering", tools: "ETL, SQLite, PostgreSQL, Snowflake, Azure, APIs", proof: "bidscout", href: "/our-work/tender-screening-tool" },
      { area: "Machine learning", tools: "scikit-learn, PyTorch, TensorFlow", proof: "Language model projects in PyTorch", href: `${GH}/ai-engineering-projects` },
      { area: "Automation", tools: "AI agents, Google Sheets API, scheduled workflows", proof: "Weekly opportunity monitoring", href: "/our-work/weekly-opportunity-monitoring" },
      { area: "Development", tools: "Git, Docker, Next.js, TypeScript, Vercel", proof: "Africa AI Policy Lab platform", href: "/our-work/africa-ai-policy-lab-platform" },
      { area: "Scientific computing", tools: "MATLAB, COMSOL, numerical optimization", proof: "Acoustic modeling research", href: "/our-work/acoustic-modeling-research" },
    ],
    samplesTitle: "Code and reports you can open",
    samplesIntro: "All of these are public. Each one states its method, its results, and its limits.",
    samples: [
      { title: "Customer and returns analysis", text: "An executive report and annotated notebook built from 9,994 retail order lines.", href: "https://bdjjo.github.io/customer-analytics-portfolio/", label: "Read the report" },
      { title: "Financial AI reliability audit", text: "What changes when an AI assistant stops refusing questions: 2,400 human-labeled answers across 16 configurations.", href: `${GH}/financial-ai-reliability-audit`, label: "View the code" },
      { title: "Selective expert review", text: "Should an expert check a few doubtful grades, or read fewer outputs in full? The answer depends on the cost of opening each one.", href: `${GH}/selective-expert-review`, label: "View the code" },
      { title: "Language model engineering", text: "Five PyTorch projects, from a small GPT model written from scratch to fine-tuning, interpretability, and distributed training.", href: `${GH}/ai-engineering-projects`, label: "View the code" },
    ],
    experienceTitle: "Experience",
    experience: [
      { role: "Founder and Managing Director", org: "DBJ PhysIQ Technologies, Cameroon", dates: "2026 to present", text: "Data, AI, and governance consultancy." },
      { role: "Research and Evidence Lead (AI, Data and Grants), consultant", org: "Lawyers Hub, Kenya (remote)", dates: "2026 to present", text: "Leads the Central Africa chapter of the Africa AI Governance Index, built the bidscout tender tool, and maintains the Africa AI Policy Lab platform." },
      { role: "Audit Consultant", org: "ICFESW, through CGA-ACEIS, Cameroon", dates: "2026", text: "Audited a university institute across five areas and wrote the final report." },
      { role: "Postdoctoral Researcher", org: "University of Ngaoundéré, Cameroon", dates: "2024 to 2025", text: "Built physics-informed models and reproducible Python pipelines, and supervised student projects." },
      { role: "Researcher and Data Scientist", org: "MIPROMALO, Ministry of Scientific Research and Innovation, Cameroon", dates: "2023 to 2024", text: "Built the ACOUSMAC decision-support software within a project funded by the European Union." },
      { role: "Project Lead, then Association President", org: "Mandela Washington Fellows Association of Cameroon", dates: "2020 to 2025", text: "Led projects funded by the US Department of State from design to donor reporting." },
      { role: "Research Fellow", org: "Engineering for Change and FEAST Lab, United States (remote)", dates: "2021", text: "Researched food and nutrition security in West Africa." },
      { role: "Co-founder and Strategic Coordinator", org: "Action for Youth and Environment (AYE), Cameroon", dates: "2017 to present", text: "Leads programs, partnerships, and grant writing, including labs that trained 180 girls and young women." },
    ],
    experienceLink: { href: "/our-work", label: "Read the project briefs" },
    educationTitle: "Education",
    education: [
      "MSc in Artificial Intelligence and Data Science with Distinction, University of Hull, United Kingdom (2023 to 2024)",
      "PhD in Physics, University of Ngaoundéré, Cameroon (2018 to 2023)",
      "MSc and BSc in Physics, University of Ngaoundéré, Cameroon (2010 to 2016)",
    ],
    honorsTitle: "Fellowships, awards, and accreditation",
    honors: [
      "Accredited business support consultant, APME, Cameroon, SECAL project (2026)",
      "Africa AI Policy Fellow, Lawyers Hub (2026)",
      "Chevening Scholar, United Kingdom (2023 to 2024)",
      "Fulbright Visiting Researcher, University of Missouri (2021)",
      "Engineering for Change Fellow, the first from Cameroon (2021)",
      "Doha Oasis for Innovation prize, Qatar (2019)",
      "Mandela Washington Fellow, United States (2017)",
    ],
    practicalTitle: "Practical information",
    practical: [
      { title: "Location", text: "Cameroon, UTC+1 all year. Available for remote work and international travel." },
      { title: "Languages", text: "French (native) and English (professional)." },
      { title: "Working hours", text: "Shares the European working day and overlaps with mornings on the US East Coast." },
      { title: "References", text: "Available on request." },
    ],
    downloadsTitle: "Downloads",
    downloadsIntro: "Choose the CV closest to your role. All three draw on the same record.",
    downloads: [
      { title: "CV: Data Analysis and Engineering", text: "For analyst, BI, and data engineering roles", href: DOWNLOADS.cvData },
      { title: "CV: AI and Machine Learning", text: "For data science, ML, and AI implementation roles", href: DOWNLOADS.cvAi },
      { title: "CV: AI Governance and Evaluation", text: "For policy, research, and evaluation roles", href: DOWNLOADS.cvGovernance },
      { title: "CV in French", text: "General version covering data and AI", href: DOWNLOADS.cvFr },
      { title: "Track record", text: "Projects, clients, roles, and dates", href: DOWNLOADS.trackRecord },
    ],
    closeTitle: "Invite me to an interview",
    closeText: "Send the role, the contract type, and two or three possible dates. I reply in English or French.",
  },
  contact: {
    title: "Contact us",
    intro: "Choose the reason that fits. Your email will open with the right questions, in English or French.",
    routes: [
      { id: "project", title: "Discuss a project", text: "Tell us what you want to improve, the data or systems involved, and your deadline.", subject: "Project inquiry: DBJ PhysIQ", lines: ["Organization", "What you want to improve", "Data or systems involved", "Deadline", "Preferred language"], button: "Email us about a project" },
      { id: "recruitment", title: "Hire Dr. Daliwa Joseph", text: "Send the role, the type of contract, the location, and possible interview dates.", subject: "Interview request: Dr. Daliwa Joseph Bainamndi", lines: ["Organization", "Role", "Contract type and location", "Proposed dates and time zone"], button: "Request an interview" },
      { id: "partnership", title: "Propose a partnership", text: "For subcontracting, joint bids, and research collaborations.", subject: "Partnership proposal: DBJ PhysIQ", lines: ["Organization", "Opportunity or call", "Role you propose for us", "Deadline"], button: "Email us about a partnership" },
    ],
    direct: { email: "Email", phone: "Phone and WhatsApp", base: "Based in", hours: "Working hours", hoursText: "UTC+1 all year. We share the European working day, and our afternoons overlap with mornings on the US East Coast." },
    nextTitle: "What happens next",
    next: [
      { title: "We read your message", text: "We reply by email, and ask questions if something is unclear." },
      { title: "We talk", text: "A short call covers your needs, your data, and your timetable." },
      { title: "You receive a written proposal", text: "It sets out the scope, the deliverables, the dates, and the cost. Work starts once you agree." },
    ],
  },
  footer: {
    company: "Company", services: "Services", contact: "Contact",
    tagline: "Data engineering, analytics, and artificial intelligence.",
    hours: "English and French. UTC+1.",
    links: [
      { href: "/our-work", label: "Our Work" },
      { href: "/hire-daliwa", label: "Hire Dr. Daliwa Joseph" },
      { href: "/about", label: "About DBJ" },
      { href: "/insights", label: "Insights & Research" },
      { href: "/downloads", label: "Downloads" },
      { href: "/contact", label: "Contact" },
    ],
    serviceLinks: [
      { href: "/data-analysis", label: "Data analysis" },
      { href: "/business-intelligence", label: "Business intelligence" },
      { href: "/data-engineering", label: "Data engineering" },
      { href: "/ai-automation", label: "Workflow and AI automation" },
      { href: "/machine-learning", label: "Machine learning" },
      { href: "/scientific-computing", label: "Scientific computing" },
      { href: "/ai-governance", label: "AI governance" },
    ],
    legal: [{ href: "/privacy", label: "Privacy and client data" }, { href: "/legal", label: "Legal information" }],
  },
};

const fr: Copy = {
  nav: [
    { href: "/fr/services", label: "Services" },
    { href: "/fr/realisations", label: "Réalisations" },
    { href: "/fr/recruter-daliwa", label: "Recruter Dr Daliwa Joseph" },
  ],
  contactLink: { href: "/fr/contact", label: "Contact" },
  otherLang: { href: "/", label: "EN", aria: "English version" },
  menu: ["Menu", "Fermer"],
  home: {
    title: "Ingénierie des données, analyse et intelligence artificielle",
    intro: "Nous aidons les organisations à fiabiliser leurs données, à automatiser leurs tâches, à améliorer leurs rapports et à mettre en place des solutions d'IA.",
    about: "DBJ PhysIQ Technologies est un cabinet de conseil basé au Cameroun et dirigé par son fondateur. Nous travaillons en français et en anglais.",
    primary: { href: "/fr/contact", label: "Parler d'un projet" },
    secondary: { href: "/fr/recruter-daliwa", label: "Recruter Dr Daliwa Joseph" },
    photoRole: "Fondateur et directeur général",
    founderTitle: "Vous travaillez directement avec le fondateur",
    founderText: [
      "Dr Daliwa Joseph Bainamndi dirige chaque mission. Physicien de formation, puis diplômé en intelligence artificielle et en science des données, il a mis ces compétences au service des politiques publiques de l'IA, de l'audit d'institutions, de l'agriculture et de la recherche en ingénierie.",
      "La personne qui cadre votre projet est aussi celle qui le réalise, l'explique et vous le remet.",
    ],
    qualificationsTitle: "Formation et titres",
    qualifications: [
      "Doctorat en physique, Université de Ngaoundéré",
      "MSc en IA et science des données, mention Distinction, Université de Hull (boursier Chevening)",
      "Chercheur invité Fulbright, Université du Missouri",
      "Chercheur associé au LOMC, unité mixte de recherche du CNRS",
    ],
    achievementsTitle: "Quelques réalisations",
    achievements: [
      "Direction du chapitre Afrique centrale de l'Africa AI Governance Index 2026 : 80 indicateurs notés dans chacun des neuf pays",
      "Premier auteur de trois articles évalués par des pairs, dont un dans le Journal of the Acoustical Society of America",
      "Conception des cours et direction du programme qui a formé 180 filles et jeunes femmes à l'IA et aux technologies agricoles",
    ],
    founderLink: { href: "/fr/recruter-daliwa", label: "Voir son profil complet" },
    servicesTitle: "Nos domaines d'intervention",
    servicesIntro: "Quatre domaines. La plupart des projets commencent dans l'un et font appel à un autre.",
    servicesLink: { href: "/fr/services", label: "Voir tous les services" },
    workTitle: "Quelques projets",
    workIntro: "Travaux réalisés par notre fondateur, à titre personnel ou au sein des organisations citées.",
    workLink: { href: "/fr/realisations", label: "Voir toutes les réalisations" },
    engageTitle: "Comment travailler avec nous",
    engageIntro: "Commencez par une tâche courte ou par un projet plus large. Le périmètre, la date et le coût sont convenus avec vous avant le début du travail.",
    specialistTitle: "L'IA fondée sur la physique, pour l'ingénierie",
    specialistText: [
      "Certaines questions d'ingénierie ne trouvent pas leur réponse dans les seules données. Les essais coûtent cher, l'historique est court ou les conditions changent.",
      "Nous associons les lois physiques à vos mesures pour construire des modèles rapides, qui indiquent aussi l'incertitude de chaque prédiction. La méthode est publiée et évaluée par des pairs.",
    ],
    specialistLink: { href: "/calibrated-surrogates", label: "Lire la méthode (en anglais)" },
    chartLabel: "Exemple de prévision",
    chartNote: "La bande colorée indique où la valeur réelle est attendue. Elle s'élargit avec le temps et se resserre quand de nouvelles mesures arrivent.",
    workingTitle: "Travailler avec nous à distance",
    working: [
      { title: "Des horaires communs", text: "Le Cameroun est à UTC+1 toute l'année. Nous partageons la journée de travail européenne." },
      { title: "Une société enregistrée", text: "Les contrats et les factures sont établis par DBJ PhysIQ Technologies SARL, société de droit OHADA enregistrée au Cameroun." },
      { title: "Vos données, vos règles", text: "Avant de commencer, nous convenons avec vous du lieu de stockage des données et des personnes qui y ont accès." },
      { title: "Une remise complète", text: "Vous recevez le code, le mode d'emploi, les résultats des tests et la formation dont votre équipe a besoin." },
    ],
    closing: [
      { title: "Vous avez un projet", text: "Dites-nous ce que vous voulez améliorer et pour quelle date. Nous vous répondrons avec des questions ou une prochaine étape.", link: { href: "/fr/contact#projet", label: "Parler d'un projet" } },
      { title: "Vous recrutez", text: "Consultez le profil de Dr Bainamndi, téléchargez son CV et invitez-le à un entretien.", link: { href: "/fr/recruter-daliwa", label: "Recruter Dr Daliwa Joseph" } },
    ],
  },
  families: {
    analysis: {
      title: "Analyse de données et informatique décisionnelle",
      intro: "Des réponses claires à partir de vos données, dans des rapports utiles à vos responsables.",
      items: ["Nettoyage et contrôle des données", "Analyse statistique et prévision", "Automatisation sous Excel et Power Query", "Tableaux de bord Power BI et Tableau", "Rapports de gestion et rapports aux bailleurs"],
      links: [],
    },
    engineering: {
      title: "Ingénierie des données et automatisation",
      intro: "Des données exactes, à jour et réunies au même endroit, avec moins de saisie manuelle.",
      items: ["Chaînes de traitement en Python et SQL", "Bases de données et migration", "Connexion d'API", "Automatisation des tâches", "Contrôles de qualité des données"],
      links: [],
    },
    ai: {
      title: "Intelligence artificielle et apprentissage automatique",
      intro: "Des modèles et des outils d'IA testés sur vos propres données avant toute utilisation.",
      items: ["Modèles prédictifs", "Agents d'IA", "Évaluation des modèles de langage", "Suivi des modèles", "Calcul scientifique et IA fondée sur la physique"],
      links: [],
    },
    governance: {
      title: "Gouvernance de l'IA, recherche et évaluation",
      intro: "Des preuves et des règles pratiques pour les institutions qui achètent, utilisent ou encadrent l'IA.",
      items: ["Évaluation de la maturité et de la gouvernance de l'IA", "Diagnostics institutionnels", "Suivi et évaluation", "Recherche appliquée et politiques publiques", "Formation"],
      links: [],
    },
  },
  supporting: {
    title: "Services complémentaires",
    intro: "Nous prenons aussi en charge la rédaction et la publication qui accompagnent souvent un projet de données ou d'IA.",
    items: [
      { title: "Rédaction et relecture", text: "Rapports, notes de politique et documents techniques." },
      { title: "Traduction", text: "Entre le français et l'anglais, par une personne qui comprend le contenu technique." },
      { title: "Propositions et appels d'offres", text: "Propositions techniques, budgets et pièces du dossier." },
      { title: "Sites web", text: "Conception, développement et maintenance de sites que votre équipe peut mettre à jour." },
    ],
  },
  engagements: [
    { name: "Vérification ou correction rapide", use: "Un tableur qui ne tombe plus juste, un fichier à nettoyer, un chiffre à vérifier", time: "1 à 2 jours ouvrés" },
    { name: "Analyse statistique et rapport", use: "Une question à traiter avec les données dont vous disposez", time: "2 à 7 jours ouvrés" },
    { name: "Tableau de bord ou tâche automatisée", use: "Un rapport ou une tâche que votre équipe répète chaque semaine ou chaque mois", time: "1 à 3 semaines" },
    { name: "Projet pilote", use: "Un système ou un modèle à tester avant de vous engager", time: "4 à 8 semaines" },
    { name: "Mission d'expert", use: "Une étude, une évaluation ou un conseil, à distance ou sur place", time: "Nombre de jours convenu" },
    { name: "Appui technique mensuel", use: "Maintenance, rapports ou conseils réguliers", time: "Contrat à durée déterminée" },
    { name: "Emploi", use: "Un poste en données ou en IA au sein de votre équipe", time: "Temps plein ou durée déterminée" },
  ],
  engagementsHead: ["Formule", "Quand la choisir", "Durée habituelle"],
  engagementsNote: "Ces durées sont indicatives. Elles courent à partir du moment où nous avons vos données et un périmètre convenu. Le coût se discute avec vous par téléphone ou par e-mail.",
  hire: {
    name: "Daliwa Joseph Bainamndi, PhD",
    title: "Analyste, ingénieur et scientifique des données, consultant en IA",
    intro: "Je conçois des chaînes de traitement, des outils d'analyse et des systèmes d'IA qui aident les organisations à décider sur de bonnes bases et à automatiser les tâches répétitives. Mon parcours associe la pratique technique, la recherche scientifique, l'évaluation d'institutions et la conduite de programmes.",
    actions: { cv: "Télécharger mon CV", interview: "Proposer un entretien", github: "GitHub", linkedin: "LinkedIn" },
    interviewSubject: "Demande d'entretien : Dr Daliwa Joseph Bainamndi",
    interviewLines: ["Organisation", "Poste", "Type de contrat et lieu", "Dates proposées et fuseau horaire"],
    openTitle: "Ce que je recherche",
    open: [
      { title: "Emploi", text: "Postes à temps plein ou à durée déterminée, à distance ou à l'international." },
      { title: "Conseil", text: "Missions indépendantes et avis techniques, à la journée ou au livrable." },
      { title: "Partenariats", text: "Sous-traitance, réalisation conjointe et collaborations de recherche." },
    ],
    offerTitle: "Ce que j'apporte à une équipe",
    offer: [
      { title: "Des analyses utiles à la décision", text: "Je vérifie d'abord les données, je choisis la méthode adaptée à la question et je rédige la réponse en langage clair, limites comprises." },
      { title: "Des outils qui durent", text: "J'ai créé bidscout, un outil Python qui collecte, vérifie et note des appels d'offres pour Lawyers Hub, puis met à jour un tableau de suivi partagé." },
      { title: "Une IA testée avant d'être utilisée", text: "Je mesure où les modèles se trompent. Mes études publiques portent sur les questions financières, la relecture experte des réponses d'IA et les classifieurs de sécurité." },
      { title: "Deux langues, plusieurs secteurs", text: "J'ai travaillé en français et en anglais avec un laboratoire de politiques publiques, une fondation, un organisme public de recherche, des universités et une ONG que j'ai cofondée." },
    ],
    toolsTitle: "Compétences techniques",
    toolsIntro: "Pour chaque domaine, un exemple montre la compétence à l'œuvre.",
    toolsHead: ["Domaine", "Outils et méthodes", "Exemple"],
    tools: [
      { area: "Analyse de données", tools: "Python, SQL, R, Excel, Power Query", proof: "Analyse de ventes et de retours", href: "/our-work/customer-returns-analysis" },
      { area: "Informatique décisionnelle", tools: "Power BI, Tableau, Streamlit", proof: "Tableau de bord de l'audit financier", href: `${GH}/financial-ai-reliability-audit` },
      { area: "Ingénierie des données", tools: "ETL, SQLite, PostgreSQL, Snowflake, Azure, API", proof: "bidscout", href: "/our-work/tender-screening-tool" },
      { area: "Apprentissage automatique", tools: "scikit-learn, PyTorch, TensorFlow", proof: "Projets de modèles de langage", href: `${GH}/ai-engineering-projects` },
      { area: "Automatisation", tools: "Agents d'IA, API Google Sheets, tâches planifiées", proof: "Veille hebdomadaire", href: "/our-work/weekly-opportunity-monitoring" },
      { area: "Développement", tools: "Git, Docker, Next.js, TypeScript, Vercel", proof: "Plateforme Africa AI Policy Lab", href: "/our-work/africa-ai-policy-lab-platform" },
      { area: "Calcul scientifique", tools: "MATLAB, COMSOL, optimisation numérique", proof: "Recherche en acoustique", href: "/our-work/acoustic-modeling-research" },
    ],
    samplesTitle: "Du code et des rapports à consulter",
    samplesIntro: "Tous ces travaux sont publics et rédigés en anglais. Chacun précise sa méthode, ses résultats et ses limites.",
    samples: [
      { title: "Analyse de ventes et de retours", text: "Un rapport de direction et un carnet commenté, à partir de 9 994 lignes de commande.", href: "https://bdjjo.github.io/customer-analytics-portfolio/", label: "Lire le rapport" },
      { title: "Fiabilité de l'IA en finance", text: "Ce qui change quand un assistant d'IA cesse de refuser les questions : 2 400 réponses étiquetées par des humains, 16 configurations.", href: `${GH}/financial-ai-reliability-audit`, label: "Voir le code" },
      { title: "Relecture experte ciblée", text: "Faut-il vérifier quelques notes douteuses ou relire moins de réponses en entier ? Tout dépend du coût de chaque ouverture.", href: `${GH}/selective-expert-review`, label: "Voir le code" },
      { title: "Ingénierie des modèles de langage", text: "Cinq projets PyTorch : un petit modèle GPT écrit de zéro, l'ajustement, l'interprétabilité et l'entraînement distribué.", href: `${GH}/ai-engineering-projects`, label: "Voir le code" },
    ],
    experienceTitle: "Expérience",
    experience: [
      { role: "Fondateur et directeur général", org: "DBJ PhysIQ Technologies, Cameroun", dates: "Depuis 2026", text: "Conseil en données, en IA et en gouvernance." },
      { role: "Research and Evidence Lead (IA, données et subventions), consultant", org: "Lawyers Hub, Kenya (à distance)", dates: "Depuis 2026", text: "Dirige le chapitre Afrique centrale de l'Africa AI Governance Index, a créé l'outil bidscout et assure la maintenance de la plateforme Africa AI Policy Lab." },
      { role: "Consultant en audit", org: "ICFESW, par l'intermédiaire de CGA-ACEIS, Cameroun", dates: "2026", text: "Audit d'un institut universitaire sur cinq axes et rédaction du rapport final." },
      { role: "Chercheur postdoctoral", org: "Université de Ngaoundéré, Cameroun", dates: "2024 à 2025", text: "Modèles fondés sur la physique, chaînes de calcul reproductibles en Python et encadrement d'étudiants." },
      { role: "Chercheur et scientifique des données", org: "MIPROMALO, ministère de la Recherche scientifique et de l'Innovation, Cameroun", dates: "2023 à 2024", text: "Création du logiciel d'aide à la décision ACOUSMAC dans un projet financé par l'Union européenne." },
      { role: "Chef de projet, puis président de l'association", org: "Association des Mandela Washington Fellows du Cameroun", dates: "2020 à 2025", text: "Conduite de projets financés par le Département d'État des États-Unis, de la conception au rapport au bailleur." },
      { role: "Chargé de recherche", org: "Engineering for Change et FEAST Lab, États-Unis (à distance)", dates: "2021", text: "Recherche sur la sécurité alimentaire et nutritionnelle en Afrique de l'Ouest." },
      { role: "Cofondateur et coordinateur stratégique", org: "Action for Youth and Environment (AYE), Cameroun", dates: "Depuis 2017", text: "Programmes, partenariats et recherche de financements, dont des laboratoires qui ont formé 180 filles et jeunes femmes." },
    ],
    experienceLink: { href: "/fr/realisations", label: "Voir les réalisations" },
    educationTitle: "Formation",
    education: [
      "MSc en intelligence artificielle et science des données, mention Distinction, Université de Hull, Royaume-Uni (2023 à 2024)",
      "Doctorat en physique, Université de Ngaoundéré, Cameroun (2018 à 2023)",
      "Master et licence en physique, Université de Ngaoundéré, Cameroun (2010 à 2016)",
    ],
    honorsTitle: "Bourses, distinctions et accréditation",
    honors: [
      "Consultant accrédité en appui aux entreprises, APME, Cameroun, projet SECAL (2026)",
      "Africa AI Policy Fellow, Lawyers Hub (2026)",
      "Boursier Chevening, Royaume-Uni (2023 à 2024)",
      "Chercheur invité Fulbright, Université du Missouri (2021)",
      "Engineering for Change Fellow, premier lauréat camerounais (2021)",
      "Prix Doha Oasis for Innovation, Qatar (2019)",
      "Mandela Washington Fellow, États-Unis (2017)",
    ],
    practicalTitle: "Informations pratiques",
    practical: [
      { title: "Lieu", text: "Cameroun, UTC+1 toute l'année. Disponible à distance et pour des déplacements à l'international." },
      { title: "Langues", text: "Français (langue maternelle) et anglais (professionnel)." },
      { title: "Horaires", text: "Journée de travail commune avec l'Europe, matinées communes avec la côte est des États-Unis." },
      { title: "Références", text: "Sur demande." },
    ],
    downloadsTitle: "Téléchargements",
    downloadsIntro: "Le CV en français couvre l'ensemble du parcours. Les versions anglaises sont adaptées à un type de poste.",
    downloads: [
      { title: "CV en français", text: "Données et intelligence artificielle", href: DOWNLOADS.cvFr },
      { title: "CV en anglais : données", text: "Analyse et ingénierie des données", href: DOWNLOADS.cvData },
      { title: "CV en anglais : IA", text: "Intelligence artificielle et apprentissage automatique", href: DOWNLOADS.cvAi },
      { title: "CV en anglais : gouvernance", text: "Gouvernance de l'IA et évaluation", href: DOWNLOADS.cvGovernance },
      { title: "Présentation de DBJ PhysIQ", text: "L'entreprise en deux pages, en français", href: DOWNLOADS.profileFr },
    ],
    closeTitle: "Proposez-moi un entretien",
    closeText: "Indiquez le poste, le type de contrat et deux ou trois dates possibles. Je réponds en français ou en anglais.",
  },
  contact: {
    title: "Contactez-nous",
    intro: "Choisissez le motif qui vous concerne. Votre e-mail s'ouvrira avec les bonnes questions.",
    routes: [
      { id: "projet", title: "Parler d'un projet", text: "Dites-nous ce que vous voulez améliorer, les données ou systèmes concernés et votre échéance.", subject: "Demande de projet : DBJ PhysIQ", lines: ["Organisation", "Ce que vous voulez améliorer", "Données ou systèmes concernés", "Échéance", "Langue souhaitée"], button: "Écrire au sujet d'un projet" },
      { id: "recrutement", title: "Recruter Dr Daliwa Joseph", text: "Indiquez le poste, le type de contrat, le lieu et des dates d'entretien possibles.", subject: "Demande d'entretien : Dr Daliwa Joseph Bainamndi", lines: ["Organisation", "Poste", "Type de contrat et lieu", "Dates proposées et fuseau horaire"], button: "Proposer un entretien" },
      { id: "partenariat", title: "Proposer un partenariat", text: "Pour la sous-traitance, les offres conjointes et la recherche.", subject: "Proposition de partenariat : DBJ PhysIQ", lines: ["Organisation", "Opportunité ou appel", "Rôle proposé", "Échéance"], button: "Écrire au sujet d'un partenariat" },
    ],
    direct: { email: "E-mail", phone: "Téléphone et WhatsApp", base: "Basé au", hours: "Horaires", hoursText: "UTC+1 toute l'année. Nous partageons la journée de travail européenne." },
    nextTitle: "La suite",
    next: [
      { title: "Nous lisons votre message", text: "Nous répondons par e-mail et posons des questions si un point n'est pas clair." },
      { title: "Nous échangeons", text: "Un court appel porte sur vos besoins, vos données et votre calendrier." },
      { title: "Vous recevez une proposition écrite", text: "Elle précise le périmètre, les livrables, les dates et le coût. Le travail commence après votre accord." },
    ],
  },
  footer: {
    company: "Entreprise", services: "Services", contact: "Contact",
    tagline: "Ingénierie des données, analyse et intelligence artificielle.",
    hours: "Français et anglais. UTC+1.",
    links: [
      { href: "/fr/realisations", label: "Réalisations" },
      { href: "/fr/recruter-daliwa", label: "Recruter Dr Daliwa Joseph" },
      { href: "/fr/contact", label: "Contact" },
      { href: "/", label: "English version" },
    ],
    serviceLinks: [
      { href: "/fr/services#analysis", label: "Analyse de données" },
      { href: "/fr/services#engineering", label: "Ingénierie des données" },
      { href: "/fr/services#ai", label: "Intelligence artificielle" },
      { href: "/fr/services#governance", label: "Gouvernance de l'IA" },
    ],
    legal: [{ href: "/privacy", label: "Confidentialité (en anglais)" }, { href: "/legal", label: "Mentions légales (en anglais)" }],
  },
};

export const COPY: Record<Lang, Copy> = { en, fr };

/** French titles and summaries for the project list. Full briefs are in English. */
export const PROJECTS_FR: Record<string, { title: string; summary: string; period: string }> = {
  "africa-ai-governance-index-central-africa": { title: "Africa AI Governance Index 2026, Afrique centrale", summary: "Notation de 80 indicateurs de gouvernance dans neuf pays et rédaction des fiches pays.", period: "2026" },
  "tender-screening-tool": { title: "bidscout, outil de tri des appels d'offres", summary: "Un outil Python qui trouve, vérifie et note les avis, puis alimente un tableau de suivi partagé.", period: "2026" },
  "ai-reliability-evaluation": { title: "Tests de fiabilité des systèmes d'IA", summary: "Trois études publiques sur la confiance à accorder aux réponses d'une IA et sur celles qu'un expert doit vérifier.", period: "2026" },
  "africa-ai-policy-lab-platform": { title: "Plateforme Africa AI Policy Lab", summary: "Reprise technique d'une plateforme de politiques publiques : code, base de données, contenus et hébergement.", period: "2026" },
  "institutional-audit-university-institute": { title: "Audit d'un institut universitaire", summary: "Examen de l'organisation, des enseignements, des finances, des infrastructures et de la stratégie.", period: "Août à septembre 2026" },
  "customer-returns-analysis": { title: "Analyse de ventes et de retours", summary: "Quatre années de commandes, des fichiers bruts au rapport de direction. Projet de démonstration.", period: "2026" },
  "acousmac-decision-support": { title: "ACOUSMAC, logiciel d'aide à la décision", summary: "Mesures, simulation et optimisation réunies dans un seul outil, avec une traçabilité complète.", period: "2023 à 2024" },
  "weekly-opportunity-monitoring": { title: "Veille hebdomadaire automatisée", summary: "Un agent d'IA planifié qui parcourt les avis publics chaque semaine et signale ceux qui méritent l'attention.", period: "Depuis novembre 2026" },
  "acoustic-modeling-research": { title: "Modélisation de panneaux acoustiques", summary: "Prédiction et optimisation de panneaux perforés, avec une marge d'erreur annoncée.", period: "2018 à 2026" },
  "strategy-project-documents-icfesw": { title: "Analyse stratégique et documents de projet pour une fondation", summary: "D'une enquête menée dans dix régions à une analyse stratégique et à des projets chiffrés.", period: "2026" },
  "agricultural-early-warning-lake-chad": { title: "Alerte agricole précoce dans le bassin du lac Tchad", summary: "Données climatiques, de conflit et de sécurité alimentaire croisées pour détecter les chocs agricoles.", period: "2024 à 2026" },
  "sahel-feminist-ai-agritech-labs": { title: "Sahel Feminist AI & AgriTech Labs", summary: "180 filles et jeunes femmes formées à l'IA et aux technologies agricoles sur trois sites.", period: "Avril à décembre 2026" },
  "us-department-of-state-youth-projects": { title: "Projets jeunesse financés par le Département d'État américain", summary: "Conduite de projets de la conception au rapport au bailleur, dont le Forum camerounais des jeunes leaders.", period: "2018 et 2020 à 2023" },
  "food-nutrition-security-west-africa": { title: "Sécurité alimentaire et nutritionnelle en Afrique de l'Ouest", summary: "Entretiens avec des experts et revue des études pour conseiller les organisations de développement.", period: "Mai à septembre 2021" },
};

export const CATEGORY_FR: Record<string, string> = { governance: "Gouvernance de l'IA", evaluation: "Évaluation et stratégie", data: "Données et modélisation", training: "Formation et programmes" };

/** French wording for client lines that are not proper names. */
export const CLIENT_FR: Record<string, string> = {
  "Independent research": "Recherche indépendante",
  "Independent applied research": "Recherche appliquée indépendante",
  "Demonstration project": "Projet de démonstration",
  "Internal tool": "Outil interne",
  "ICFESW, through CGA-ACEIS": "ICFESW, par l'intermédiaire de CGA-ACEIS",
  "MIPROMALO, Ministry of Scientific Research and Innovation": "MIPROMALO, ministère de la Recherche scientifique et de l'Innovation",
  "University of Ngaoundéré and LOMC (CNRS)": "Université de Ngaoundéré et LOMC (CNRS)",
  "Mandela Washington Fellows Association of Cameroon, and AYE": "Association des Mandela Washington Fellows du Cameroun et AYE",
  "Engineering for Change and FEAST Lab": "Engineering for Change et FEAST Lab",
};
