/**
 * Page content, taken verbatim from piinsurance.com.au.
 *
 * Copy is the client's and is left word-for-word — only the design
 * and interaction change. Regulatory text in particular must not be
 * edited without compliance sign-off.
 */

export const phone = { display: "0481 784 456", href: "tel:+61481784456" };

export const nav = [
  { label: "Occupations", href: "/occupations/" },
  { label: "Cost", href: "/cost/" },
  { label: "How much cover", href: "/how-much-cover/" },
  { label: "Contract says PI", href: "/contract-requirements/" },
  { label: "About", href: "/about/" },
];

/* Occupation categories, in the order piinsurance.com.au/occupations/
   lists them. `icon` heads the group in the finder's results. */
export const occupationCategories = [
  { id: "business", label: "Business and consulting", icon: "business-report" },
  { id: "construction", label: "Construction, design and engineering", icon: "engineer" },
  { id: "tech", label: "Technology and IT", icon: "programming" },
  { id: "finance", label: "Finance", icon: "calculator" },
  { id: "property", label: "Property and real estate", icon: "house" },
  { id: "health", label: "Health and care", icon: "charity" },
];

/* All 42 occupations from piinsurance.com.au/occupations/, with each
   one's live page. The hero finder searches every entry.

   - `popular` marks the nine most-asked, shown as tiles and as the
     finder's default list. Their `tag` lines are the live homepage's,
     word for word; the other 33 have no tag on the live site, so the
     finder shows their category instead of inventing one.
   - `terms` are extra match words, so "dev" finds software developers,
     "QS" finds quantity surveyors and "tax" finds accountants. Labels
     and category names are searched too, so these only add what a
     person might type that isn't already in the name. */
export const occupations = [
  // ---- Business and consulting ----
  { label: "Management consultants", category: "business", href: "/management-consultants/", icon: "business-report", popular: true,
    tag: "Usually asked for in client contracts", terms: ["strategy", "business advisor", "advisory", "consulting"] },
  { label: "Marketing consultants", category: "business", href: "/marketing-consultants/", icon: "marketing", popular: true,
    tag: "Usually asked for in client contracts", terms: ["digital marketing", "social media", "seo", "advertising", "brand", "pr", "agency"] },
  { label: "Recruitment consultants", category: "business", href: "/recruitment-consultants/", icon: "manager", popular: true,
    tag: "Usually asked for in client contracts", terms: ["recruiter", "headhunter", "staffing", "labour hire", "talent"] },
  { label: "Project managers", category: "business", href: "/project-managers/", icon: "business-network", popular: true,
    tag: "Usually asked for in client contracts", terms: ["pm", "program manager", "delivery", "contract manager"] },
  { label: "HR consultants", category: "business", href: "/hr-consultants/", icon: "manager",
    terms: ["human resources", "people and culture", "workplace relations", "ir"] },
  { label: "Trainers and coaches", category: "business", href: "/trainers-and-coaches/", icon: "account-manager",
    terms: ["trainer", "coach", "business coach", "life coach", "facilitator", "rto", "educator", "mentor"] },
  { label: "Graphic designers", category: "business", href: "/graphic-designers/", icon: "design",
    terms: ["designer", "illustrator", "branding", "creative", "art director"] },
  { label: "Risk and compliance consultants", category: "business", href: "/risk-and-compliance-consultants/", icon: "documents",
    terms: ["risk", "compliance", "governance", "audit", "whs", "safety", "iso"] },
  { label: "Business analysts", category: "business", href: "/business-analysts/", icon: "business-report",
    terms: ["ba", "analyst", "requirements", "process improvement"] },
  { label: "Copywriters and content writers", category: "business", href: "/copywriters/", icon: "jargon",
    terms: ["copywriter", "writer", "content", "editor", "journalist", "blogger"] },
  { label: "Event planners", category: "business", href: "/event-planners/", icon: "time-consuming",
    terms: ["events", "event manager", "wedding planner", "conference"] },
  { label: "Translators and interpreters", category: "business", href: "/translators-and-interpreters/", icon: "jargon",
    terms: ["translator", "interpreter", "naati", "language"] },

  // ---- Construction, design and engineering ----
  { label: "Engineers", category: "construction", href: "/engineers/", icon: "engineer", popular: true,
    tag: "Often needed for registration and asked for in contracts", terms: ["civil", "mechanical", "electrical", "rpeq", "geotechnical", "hydraulic"] },
  { label: "Structural engineers", category: "construction", href: "/structural-engineers/", icon: "engineer",
    terms: ["structural", "rpeq", "building engineer"] },
  { label: "Architects", category: "construction", href: "/architects/", icon: "commercial-property", popular: true,
    tag: "Most state boards expect it", terms: ["architecture", "landscape architect"] },
  { label: "Building designers and drafters", category: "construction", href: "/building-designers/", icon: "design",
    terms: ["drafter", "draftsperson", "draftsman", "drafting", "building design", "cad"] },
  { label: "Building surveyors and certifiers", category: "construction", href: "/building-certifiers/", icon: "construction",
    terms: ["certifier", "building surveyor", "private certifier", "inspector", "approvals"] },
  { label: "Bushfire and planning consultants", category: "construction", href: "/bushfire-consultants/", icon: "house",
    terms: ["bushfire", "bal", "town planner", "planning", "planning permit", "da"] },
  { label: "Arborists", category: "construction", href: "/arborists/", icon: "tools",
    terms: ["tree", "arborist report", "tree surgeon", "horticulture"] },
  { label: "Quantity surveyors", category: "construction", href: "/quantity-surveyors/", icon: "calculator",
    terms: ["qs", "cost estimator", "estimating", "depreciation"] },
  { label: "Interior designers", category: "construction", href: "/interior-designers/", icon: "design",
    terms: ["interiors", "interior design", "decorator", "fit-out", "fitout"] },
  { label: "Environmental consultants", category: "construction", href: "/environmental-consultants/", icon: "business-report",
    terms: ["environmental", "ecologist", "contamination", "sustainability", "acoustic"] },
  { label: "NABERS assessors", category: "construction", href: "/nabers-assessors/", icon: "calculator",
    terms: ["nabers", "energy rating", "nathers", "sustainability assessor"] },

  // ---- Technology and IT ----
  { label: "IT consultants", category: "tech", href: "/it-consultants/", icon: "it", popular: true,
    tag: "Usually asked for in client contracts", terms: ["it", "tech", "technology consultant", "contractor"] },
  { label: "Software developers and SaaS", category: "tech", href: "/software-developers/", icon: "programming",
    terms: ["developer", "dev", "software", "saas", "programmer", "engineer", "app", "coder"] },
  { label: "Cyber security consultants", category: "tech", href: "/cyber-security-consultants/", icon: "it",
    terms: ["cyber", "security", "infosec", "penetration tester", "pen test"] },
  { label: "Web developers and designers", category: "tech", href: "/web-developers/", icon: "programming",
    terms: ["web", "website", "wordpress", "shopify", "front end", "frontend", "dev", "web designer"] },
  { label: "Managed service providers (MSPs)", category: "tech", href: "/managed-service-providers/", icon: "it",
    terms: ["msp", "managed services", "outsourced it"] },
  { label: "Data and AI consultants", category: "tech", href: "/data-and-ai-consultants/", icon: "business-report",
    terms: ["data", "ai", "machine learning", "ml", "analytics", "data scientist", "bi"] },
  { label: "Cloud and infrastructure consultants", category: "tech", href: "/cloud-consultants/", icon: "it",
    terms: ["cloud", "aws", "azure", "devops", "infrastructure", "network"] },
  { label: "UX and UI designers", category: "tech", href: "/ux-designers/", icon: "design",
    terms: ["ux", "ui", "product designer", "user experience", "designer"] },
  { label: "IT support and technicians", category: "tech", href: "/it-support/", icon: "tools",
    terms: ["it support", "technician", "helpdesk", "help desk", "computer repair"] },

  // ---- Finance ----
  { label: "Bookkeepers and BAS agents", category: "finance", href: "/bookkeepers/", icon: "general-ledger", popular: true,
    tag: "Required for registered BAS agents", terms: ["bookkeeper", "bas", "payroll", "xero", "myob"] },
  { label: "Accountants and tax agents", category: "finance", href: "/accountants/", icon: "calculator",
    terms: ["accountant", "tax", "tax agent", "cpa", "ca", "smsf"] },
  { label: "Mortgage and finance brokers", category: "finance", href: "/mortgage-brokers/", icon: "general-ledger",
    terms: ["mortgage broker", "finance broker", "home loans", "lending", "broker"] },

  // ---- Property and real estate ----
  { label: "Real estate agents", category: "property", href: "/real-estate-agents/", icon: "house", popular: true,
    tag: "Check your state and industry body", terms: ["real estate", "agent", "sales agent", "realestate"] },
  { label: "Property managers", category: "property", href: "/property-managers/", icon: "commercial-property",
    terms: ["property manager", "rentals", "leasing"] },
  { label: "Strata managers", category: "property", href: "/strata-managers/", icon: "commercial-property",
    terms: ["strata", "body corporate", "owners corporation"] },
  { label: "Buyers agents", category: "property", href: "/buyers-agents/", icon: "house",
    terms: ["buyers advocate", "buyer's agent", "property advocate"] },
  { label: "Valuers", category: "property", href: "/valuers/", icon: "calculator",
    terms: ["valuer", "valuation", "property valuer", "appraiser"] },

  // ---- Health and care ----
  { label: "Allied health practitioners", category: "health", href: "/allied-health/", icon: "charity",
    terms: ["allied health", "physio", "physiotherapist", "psychologist", "occupational therapist", "ot", "speech pathologist", "dietitian", "chiro", "podiatrist", "counsellor"] },
  { label: "NDIS providers", category: "health", href: "/ndis-providers/", icon: "charity",
    terms: ["ndis", "disability", "support worker", "support coordinator", "plan manager"] },
];

/* The nine most-asked, in the live homepage's order. */
export const popularOccupations = [
  "Management consultants", "IT consultants", "Engineers", "Architects",
  "Recruitment consultants", "Bookkeepers and BAS agents",
  "Marketing consultants", "Project managers", "Real estate agents",
].map((l) => occupations.find((o) => o.label === l));

/* "How PI works, in plain English" — six concepts. */
export const concepts = [
  {
    title: "It covers claims, not the year you did the work",
    body: "PI responds to claims made against you, and notified to the insurer, while the policy is in force. It can pay to defend you and any compensation, up to your limit.",
    href: "/how-pi-works/",
    link: "How PI works",
  },
  {
    title: "Claims-made: today's policy handles old work",
    body: "If you did a job in 2025 and the client complains in 2027, it is your 2027 policy that responds. Let cover lapse in between and there may be nothing to claim on.",
    href: "/claims-made/",
    link: "Claims-made",
    feature: true,
  },
  {
    title: "Your retroactive date sets how far back you are covered",
    body: "Work done before the retroactive date is not covered. Keep cover continuous and ask any new insurer to match your date, so past work stays protected.",
    href: "/retroactive-date/",
    link: "Retroactive date",
  },
  {
    title: "Claims can arrive after you stop",
    body: "Because PI is claims-made, a claim after you retire needs a policy in force. Run-off cover does that, and many contracts ask for it for a set number of years.",
    href: "/run-off-cover/",
    link: "Run-off cover",
  },
  {
    title: "It does not cover everything",
    body: "Known problems, most injury and property damage, deliberate wrongdoing, fines and promises you made in writing are common exclusions. Wording differs, so read the policy.",
    href: "/what-pi-doesnt-cover/",
    link: "What PI doesn't cover",
  },
  {
    title: "If a client complains, call your insurance broker first",
    body: "Tell your insurance broker or insurer straight away, do not admit fault or offer money, and keep every record. You can notify a problem before it becomes a formal claim.",
    href: "/what-to-do-if-a-client-complains/",
    link: "If a client complains",
  },
];

export const steps = [
  {
    n: "01",
    title: "Pick your occupation.",
    body: "See what clients and regulators usually ask for.",
    image: "/images/step-occupation.jpg",
    alt: "A consultant at a desk reviewing what cover their contract asks for",
  },
  {
    n: "02",
    title: "Send a short enquiry.",
    body: "Your details, what you do and the cover you need. One step.",
    image: "/images/step-enquiry.jpg",
    alt: "A short enquiry form being completed on a laptop",
  },
  {
    n: "03",
    title: "Alex calls you.",
    body: "With quotes from insurers that suit your work.",
    image: "/images/step-call.jpg",
    alt: "An insurance broker on a call, going through quotes",
  },
];

export const caseStudies = [
  {
    title:
      "How can a NSW engineer doing strata defect and remediation work get higher PI limits?",
    body: "By approaching specialist markets and comparing wordings, not just price.",
    href: "/strata-remediation-engineer-case-study/",
    tag: "Engineering",
  },
  {
    title: "Can a niche technical approvals consultant get PI insurance?",
    body: "Yes, but the risk has to be explained carefully.",
    href: "/technical-approvals-consultant-case-study/",
    tag: "Consulting",
  },
  {
    title:
      "Does your PI policy describe what your performance marketing agency actually does?",
    body: "Check it at every renewal.",
    href: "/marketing-agency-case-study/",
    tag: "Marketing",
  },
];

export const faqs = [
  {
    q: "Why is there no price on this site?",
    a: "A PI premium depends on detail: what you do, your turnover, the limit you need and your claims history. A rough figure could mislead you, so an insurance broker gets real quotes from insurers once they have your answers.",
  },
  {
    q: "What does claims-made mean?",
    a: "PI can cover claims made against you while the policy is in force, for work done after your retroactive date. Keep cover continuous so older work stays protected.",
  },
];

export const footerLinks = {
  "PI Insurance": [
    { label: "All occupations", href: "/occupations/" },
    { label: "Make an enquiry", href: "/enquiry/" },
    { label: "About us", href: "/about/" },
  ],
  Guides: [
    { label: "How PI works", href: "/how-pi-works/" },
    { label: "Claims-made", href: "/claims-made/" },
    { label: "Retroactive date", href: "/retroactive-date/" },
    { label: "Run-off cover", href: "/run-off-cover/" },
    { label: "What PI doesn't cover", href: "/what-pi-doesnt-cover/" },
    { label: "If a client complains", href: "/what-to-do-if-a-client-complains/" },
    { label: "Glossary of PI terms", href: "/glossary/" },
    { label: "Case studies", href: "/case-studies/" },
  ],
  Legal: [
    {
      label: "Privacy policy (PDF)",
      href: "https://metrixconnect.wpengine.com/wp-content/uploads/2026/06/Metrix-Connect-Privacy-Policy.pdf",
    },
    {
      label: "Complaints (PDF)",
      href: "https://metrixconnect.wpengine.com/wp-content/uploads/2026/06/Metrix-Connect-Complaints-Brochure.pdf",
    },
    { label: "Financial Services Guide (PDF)", href: "/docs/simple-insurance-fsg.pdf" },
    { label: "Documents", href: "/documents/" },
  ],
};
