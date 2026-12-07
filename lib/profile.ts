// Single source of truth for everything on the home page that isn't a project.

export const profile = {
  name: "Sathvik Vadavatha",
  firstName: "Sathvik",
  role: "Software & AI Engineer",
  current: { title: "Software & AI Engineer", company: "Stratafi" },
  location: "Boston, MA",
  email: "vadavatha.s@northeastern.edu",
  phone: "+1 (217) 305-5622",
  phoneHref: "tel:+12173055622",
  github: "https://github.com/SathvikKV",
  linkedin: "https://www.linkedin.com/in/sathvik-vadavatha/",
  resume: "/resume/resume.pdf",
  photo: "/img/profile/profile.jpg",
  // The "now" line in the intro.
  now: [
    { k: "Day job", v: "Underwriting agents at Stratafi" },
    { k: "Building", v: "Sanq.ai, inventory AI for restaurants" },
    { k: "Based", v: "Boston, MA" },
  ],
  roles: ["agentic AI systems", "real-time data platforms", "ML pipelines", "production software"],
  tagline:
    "I engineer AI systems and the data platforms underneath them, from streaming pipelines and feature stores to agentic workflows running in production.",
  bio: "I'm a software and AI engineer designing and deploying end to end AI systems across fintech and healthcare, spanning full stack application development, agentic workflows, cloud infrastructure, and ML model integration. I take systems from the data layer through model deployment to production facing applications, with hands on work across AWS, Azure, and GCP in regulated and enterprise environments.",
};

export const heroStats = [
  { value: 30, suffix: "s", label: "per equipment lookup at Stratafi, down from ~45 minutes", prefix: "<" },
  { value: 20, suffix: "K+", label: "auction lots priced by the valuation engine I built" },
  { value: 96, suffix: "%", label: "field-level accuracy for my extraction agent, up from ~82%" },
  { value: 10, suffix: "M+", label: "transactions scored by TxSentry, my fraud agent" },
];

export type Capability = { title: string; text: string; icon: "database" | "rocket" | "infra" | "chart" | "cpu" | "spark" };

export const capabilities: Capability[] = [
  {
    icon: "rocket",
    title: "AI & Cloud Engineering",
    text: "Built agentic AI systems and AI driven browser agents for real time equipment data extraction and underwriting automation, deployed on AWS and Azure in regulated environments.",
  },
  {
    icon: "database",
    title: "Data Engineering",
    text: "Built production data pipelines on Databricks, Snowflake, and Kafka processing real time and batch data at scale, from legacy PLM systems to fintech platforms.",
  },
  {
    icon: "cpu",
    title: "Applied Machine Learning",
    text: "Delivered SageMaker training and inference pipelines with MLflow tracking, and built fraud detection and recommendation models used in production.",
  },
  {
    icon: "infra",
    title: "Infrastructure as Code",
    text: "Architected Terraform and Step Functions based ML platforms provisioning compliant, repeatable environments across AWS and Azure for training, deployment, and inference.",
  },
  {
    icon: "chart",
    title: "Data Analytics",
    text: "Turned raw data into clear insights using Python and Pandas, with a focus on feature engineering and metric selection for downstream ML and recommendation systems.",
  },
  {
    icon: "spark",
    title: "Product & Execution",
    text: "Founded and built Sanq.ai, a multi tenant restaurant inventory platform, owning everything from backend architecture to the mobile app used by a live pilot customer.",
  },
];

export interface Experience {
  company: string;
  logo?: string;
  position: string;
  location: string;
  period: string;
  /** One line on what the role was, shown before the row is opened. */
  summary: string;
  /** Headline result for the experience table. */
  statline: string;
  stack: string[];
  responsibilities: string[];
  earlier?: boolean;
}

export const experiences: Experience[] = [
  {
    company: "Stratafi",
    statline: "~45 min → under 30 s per listing",
    position: "Software and AI Engineer",
    location: "Boston, MA",
    period: "Jan 2026 – Present",
    summary: "AI agents for equipment-finance underwriting: listing extraction across 7 auction providers, an in-house valuation engine and an automated credit engine.",
    stack: ["LangGraph", "Anthropic SDK", "Agent Evaluation", "Plaid", "Ocrolus"],
    responsibilities: [
      "Replaced manual equipment lookups with an AI agent built on LangGraph and the Anthropic SDK that reasons through each listing and calls tools to fetch, parse and validate structured data (make, model, year, hours, condition, price) across 7 auction providers, cutting each lookup from ~45 minutes to under 30 seconds and now processing 300+ listings a week.",
      "Built an in house market research engine that values equipment from comparable auction sales across three sources, adjusting for usage and age, and has priced 20,000+ auction lots so underwriting no longer waits on a paid valuation vendor for ~85% of incoming equipment.",
      "Took ownership of the applicant flow mid project, from first screen through checkout and authentication, and automated the 6 steps that follow checkout, so applications move straight to processing instead of waiting on manual handoffs between teams.",
      "Integrated Plaid and Ocrolus into the credit engine to pull bank balances and analyze bank statements automatically, replacing 1 to 2 days of document chasing with a borrower risk picture ready in minutes.",
      "Designed an evaluation suite for the extraction agent that scores every field against a 500+ listing labeled set on each change, catching regressions before release and lifting field level accuracy from ~82% to 96%.",
    ],
  },
  {
    company: "Triple Ring Technologies",
    statline: "3 to 4 days → under 1 hr env setup",
    logo: "/img/projects/triple-ring.jpeg",
    position: "ML Engineer Intern",
    location: "Boston, MA",
    period: "Jun 2025 – Sep 2025",
    summary: "ML platform and models for FDA-regulated medical device software: Terraform, Step Functions, Random Forest and U-Net.",
    stack: ["AWS SageMaker", "Terraform", "Step Functions", "PyTorch", "MLflow"],
    responsibilities: [
      "Codified the team’s AWS environment setup for FDA regulated medical device software in Terraform and Step Functions, so a compliant dev, staging or prod environment took under an hour instead of 3 to 4 days.",
      "Trained Random Forest models on 1,200+ hours of medical sensor data from 60+ patients, correctly identifying patient activity 92% of the time and estimating exertion within 10% of clinical measurements.",
      "Developed U-Net CNN models on 8,000+ medical images that outlined target regions with 88% agreement to expert annotations, turning a manual review that took minutes per image into a few seconds.",
      "Made every model run reproducible for FDA audits by orchestrating a 6 stage training and deployment workflow on a versioned AWS data registry, which also cut deployment time by ~60% and halved the time spent finding the right data.",
    ],
  },
  {
    company: "ITC Infotech USA",
    statline: "8+ hr → under 5 min data latency",
    logo: "/img/projects/itcinfotech.png",
    position: "Data Engineer",
    location: "Frederick, MD",
    period: "Jan 2022 – Dec 2023",
    summary: "The data integration layer for a manufacturing client’s two-year platform modernization: Python services, Kafka streaming, Snowflake and dbt.",
    stack: ["Python", "Kafka", "Snowflake", "dbt", "Airflow"],
    responsibilities: [
      "Engineered the data integration layer for a manufacturing client’s two year platform modernization, writing Python services that sync product design data from their engineering system over REST and SOAP APIs and raising daily throughput from ~1,500 records with frequent failures to 3,000 to 5,000 complete records.",
      "Modeled a Snowflake warehouse with dbt that turned raw engineering data into clean, reporting ready tables, giving engineering and supply chain teams a single source of truth across 10+ reports instead of reconciling spreadsheets by hand.",
      "Moved product design updates from overnight batch jobs to real time Kafka streaming, cutting the time for changes to reach downstream teams from 8+ hours to under 5 minutes so parts were always ordered against the latest design.",
      "Kept the platform reliable with Airflow orchestration, automated data quality checks and alerting, resolving 40+ production incidents and reducing pipeline failures by ~70%.",
    ],
  },
  {
    company: "ITC Ltd · PSPD",
    statline: "12% less downtime",
    logo: "/img/projects/itcpspd.png",
    position: "Engineering Intern",
    location: "Hyderabad, India",
    period: "Jun 2021 – Aug 2021",
    summary: "Lean process analysis and a Tableau downtime dashboard for a paper and packaging plant.",
    stack: ["Tableau", "Lean", "IoT"],
    earlier: true,
    responsibilities: [
      "Conducted process analysis using lean methodologies and statistical tools (Pareto charts, regression analysis) to identify inefficiencies and reduce waste.",
      "Built a Tableau dashboard to track machine downtime and production rates, enabling real-time insights and process adjustments that reduced downtime by 12% through proactive maintenance.",
      "Calibrated IoT proximity sensors on forklifts, improving safety by enhancing real-time detection and feedback systems.",
    ],
  },
  {
    company: "Dassault Systèmes",
    statline: "6-DOF robot cell twin",
    logo: "/img/projects/dsystems.jpeg",
    position: "Industry Process Consultant Intern",
    location: "India",
    period: "Jun 2020 – Aug 2020",
    summary: "Digital twin simulation of a robotic sheet-metal line in DELMIA and CATIA.",
    stack: ["DELMIA", "CATIA", "Digital Twin"],
    earlier: true,
    responsibilities: [
      "Performed digital twin analysis of a sheet metal line using DELMIA to evaluate robotic cell efficiency and process throughput KPIs prior to implementation.",
      "Modeled a 6-DOF industrial robot arm in CATIA and integrated it into virtual manufacturing simulations.",
      "Executed prismatic machining simulations on an engine cover and generated NC output code for real-world production.",
      "Created client-ready visualizations and identified digital twin use cases to streamline product lifecycle management and factory automation planning.",
    ],
  },
  {
    company: "Universal Robots A/S",
    statline: "80% station automation",
    logo: "/img/projects/ur.png",
    position: "Engineering Intern",
    location: "India",
    period: "Jun 2019 – Jul 2019",
    summary: "Programmed UR10 cobots to automate three production stations.",
    stack: ["UR10 Cobot", "Automation"],
    earlier: true,
    responsibilities: [
      "Programmed the UR10 collaborative robot to automate three production line stations, achieving an 80% automation rate and reducing human effort by 10 FTEs.",
      "Led the on-site installation and calibration of a UR robot for a client-specific palletizing application.",
      "Evaluated ROI and implementation impact of cobots across multiple industrial use cases, supporting business cases for adoption.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. Computer Information Systems",
    short: "Northeastern",
    degreeShort: "M.S. Info Sys ’25",
    focus: "Data Analytics & Engineering",
    institution: "Northeastern University",
    logo: "/img/projects/neu.png",
    location: "Boston, MA",
    period: "2024 – 2025",
    description:
      "Concentration in Data Analytics and Engineering, with coursework focused on big data systems, AI-powered applications, and full-stack development.",
    courses: [
      "Data Science Engineering Methods",
      "Prompt Engineering and AI",
      "Advances in Data Science and Architecture",
      "Database Management Systems",
      "Big Data Systems and Intelligence Analytics",
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
    ],
  },
  {
    degree: "B.S. Mechanical Engineering",
    short: "Illinois",
    degreeShort: "B.S. Mech Eng ’22",
    focus: "Product Design & Robotics",
    institution: "University of Illinois Urbana-Champaign",
    logo: "/img/projects/uiuc.png",
    location: "Champaign, IL",
    period: "2018 – 2022",
    description:
      "Specialized in product design, manufacturing systems, and robotics with hands-on experience in CAD modeling and automation.",
    courses: [
      "Product Design and CAD",
      "Design for Manufacturability",
      "Control Systems and Robotics Programming",
      "Solid Mechanics",
      "Fluid Mechanics",
      "Thermodynamics",
      "Linear Algebra",
    ],
  },
];

export type SkillGroup = { title: string; blurb: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Generative & Agentic AI",
    blurb: "LLM apps, multi-agent orchestration, retrieval and tool use.",
    skills: [
      "LangChain",
      "LangGraph",
      "OpenAI/Anthropic APIs",
      "RAG",
      "Agentic AI Systems",
      "Prompt Engineering",
      "MCP",
      "Claude Code",
      "HuggingFace",
    ],
  },
  {
    title: "Data Engineering",
    blurb: "Batch and streaming pipelines, lakehouses and warehouses.",
    skills: ["Apache Spark", "PySpark", "Databricks", "Delta Lake", "Snowflake", "dbt", "Kafka", "Airflow", "Hadoop"],
  },
  {
    title: "Machine Learning",
    blurb: "Modelling, explainability and the MLOps to ship it.",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "MLflow",
      "SHAP",
      "NetworkX",
      "Time Series",
      "Statistics",
      "Probability",
    ],
  },
  {
    title: "Cloud & DevOps",
    blurb: "Reproducible infrastructure across all three major clouds.",
    skills: ["AWS", "Azure", "GCP", "Terraform", "Docker", "Git", "GitHub Actions", "Azure DevOps", "CI/CD"],
  },
  {
    title: "Databases & Vector Stores",
    blurb: "Relational, document and vector storage.",
    skills: ["SQL", "PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Supabase", "Pinecone", "Weaviate"],
  },
  {
    title: "Languages & Web",
    blurb: "Typed backends and fast product frontends.",
    skills: [
      "Python",
      "TypeScript",
      "Java",
      "R",
      "FastAPI",
      "Next.js",
      "React",
      "Vue.js",
      "Tailwind CSS",
      "Streamlit",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Analytics & BI",
    blurb: "Exploration and storytelling with data.",
    skills: ["Pandas", "NumPy", "Seaborn", "Tableau", "Power BI", "Excel", "Jira", "PTC Windchill"],
  },
  {
    title: "Mechanical Engineering",
    blurb: "Where it started: design, simulation and robotics.",
    skills: ["SolidWorks", "AutoCAD", "MATLAB", "LabVIEW"],
  },
];

// Brand logos available under /public/img/icons, keyed by the skill name.
const iconFiles: Record<string, string> = {
  Airflow: "airflow",
  AutoCAD: "autocad",
  AWS: "aws",
  Azure: "azure",
  CSS: "css",
  Docker: "docker",
  Excel: "excel",
  GCP: "gcp",
  Git: "git",
  Hadoop: "hadoop",
  HTML: "html",
  Java: "java",
  Jira: "jira",
  Keras: "keras",
  LabVIEW: "labview",
  LangChain: "langchain",
  LangGraph: "langgraph",
  MATLAB: "matlab",
  MongoDB: "mongodb",
  NumPy: "numpy",
  Pandas: "pandas",
  PostgreSQL: "postgresql",
  "Power BI": "powerbi",
  Probability: "probability",
  "PTC Windchill": "ptcwindchill",
  Python: "python",
  R: "r",
  React: "react",
  Seaborn: "seaborn",
  Snowflake: "snowflake",
  SolidWorks: "solidworks",
  SQL: "sql",
  Statistics: "statistics",
  Streamlit: "streamlit",
  Tableau: "tableau",
  TensorFlow: "tensorflow",
  Terraform: "terraform",
  "Time Series": "timeseries",
  "Vue.js": "vuejs",
};

export function skillIcon(name: string): string | undefined {
  const file = iconFiles[name];
  return file ? `/img/icons/${file}.png` : undefined;
}

// Logos for the marquee, roughly ordered by how much they matter to the story.
export const marqueeLogos = [
  "Python",
  "AWS",
  "Azure",
  "GCP",
  "Snowflake",
  "Airflow",
  "LangChain",
  "LangGraph",
  "Terraform",
  "Docker",
  "PostgreSQL",
  "TensorFlow",
  "React",
  "Pandas",
  "NumPy",
  "MongoDB",
  "Hadoop",
  "Tableau",
  "Power BI",
  "Git",
  "Keras",
  "Streamlit",
  "SQL",
  "Java",
];

export interface LabItem {
  title: string;
  kind: "Notebook" | "Dashboard" | "Take-home";
  description: string;
  image?: string;
  link?: string;
  demo?: string;
}

export const labItems: LabItem[] = [
  {
    title: "GANs for Data Augmentation",
    kind: "Notebook",
    description:
      "Implemented DCGAN and Conditional GAN (TensorFlow) to generate MNIST/Fashion-MNIST for augmentation and class balancing.",
    image: "/img/data/gan.PNG",
    link: "https://github.com/SathvikKV/Generative-Adversarial-Networks-GANs-/blob/main/notebooks/002443505_GAN_Notebook.ipynb",
    demo: "https://sathvikkv.github.io/Generative-Adversarial-Networks-GANs-/",
  },
  {
    title: "Stock Price Direction (AMZN)",
    kind: "Notebook",
    description:
      "Time-series classification predicting next-day AMZN price direction from OHLCV data (1997–2020) with train/val/test splits and AUC as the key metric.",
  },
  {
    title: "Keyword Detection on Medical Websites",
    kind: "Notebook",
    description:
      "NLP pipeline detecting cancer tumor board information in HTML pages using BeautifulSoup extraction, feature engineering and multi-class classification.",
  },
  {
    title: "Neural Network Type Classifier",
    kind: "Notebook",
    description: "Built a classifier to predict the likely NN architecture class for a dataset using discriminative features.",
    image: "/img/data/cnn.png",
    link: "https://github.com/SathvikKV/Neural_Network_Type_Classifier/blob/main/Neural_Network_Type_Classifier.ipynb",
  },
  {
    title: "Churn Modelling for an Energy Company",
    kind: "Take-home",
    description:
      "BCG Gamma take-home: churn model for SME energy clients, variable importance, channel effects, and a simulated 20% retention-offer policy.",
  },
  {
    title: "Causality: F1 & Rain",
    kind: "Notebook",
    description: "Causal inference to test whether rain increases DNFs in Formula 1 races.",
    image: "/img/data/f1.jpg",
    link: "https://github.com/SathvikKV/F1_Causal_Analysis/blob/main/002443505_Causality_Crash_Course_Written_Section.ipynb",
  },
  {
    title: "Video Game Sales & Causality",
    kind: "Notebook",
    description: "Analyzed video game sales and explored causal relationships using Python.",
    image: "/img/data/vd.jpg",
    link: "https://github.com/SathvikKV/Video_Games_Sales_Causality/blob/main/002443505_Causality_Crash_Course_Worked_Example.ipynb",
  },
  {
    title: "Model Building on a Synthetic Dataset",
    kind: "Take-home",
    description:
      "Capital One take-home: 5,000×254 features, 1,000 targets, MSE-optimized predictions with a reproducible methodology.",
  },
  {
    title: "YouTube Virality: Data Understanding",
    kind: "Notebook",
    description: "Feature exploration and data understanding for a virality prediction task.",
    image: "/img/data/yt.jpg",
    link: "https://github.com/SathvikKV/ML_YoutubeVirality/blob/main/Sathvik_Vadavatha_MachineLearningConcepts_UnderstandingData.ipynb",
  },
  {
    title: "Ocean Acidification Analysis",
    kind: "Notebook",
    description: "Explored CO₂ emissions and their effect on ocean acidification using environmental datasets.",
    image: "/img/data/ocean.png",
    link: "https://github.com/SathvikKV/Ocean_Acidification/blob/main/Ocean_Acidification.ipynb",
  },
  {
    title: "Ocean CO₂ Impact",
    kind: "Dashboard",
    description: "Tableau visualization of Pacific Ocean acidification trends relative to CO₂ emissions.",
  },
  {
    title: "Quarterly Sales Dashboard",
    kind: "Dashboard",
    description: "Interactive Power BI dashboard analyzing quarterly sales by region and product line.",
  },
];
