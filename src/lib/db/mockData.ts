export interface FocusAreaItem {
  id: string;
  title: string;
  categoryKey: string;
  shortDesc: string;
  description: string;
  iconName: string;
  subtracks: string[];
  gradient: string;
}

export interface IncubationService {
  id: string;
  title: string;
  description: string;
  iconName: string;
  benefits: string[];
}

export interface IncubationProgramStage {
  step: string;
  title: string;
  duration: string;
  description: string;
  milestones: string[];
}

export interface StartupShowcaseItem {
  id: string;
  name: string;
  category: string;
  stage: string;
  oneLiner: string;
  founders: string;
  cohort: string;
  tags: string[];
  impactMetric: string;
  logo?: string;
  website?: string;
  linkedin?: string;
  email?: string;
  phone?: string;
  funding?: string;
}

export interface MentorProfileItem {
  id: string;
  name: string;
  qualifications?: string;
  role: string;
  organization: string;
  expertise: string[];
  bio: string;
  category?: string;
  dateOfJoining?: string;
  experience?: string;
  innovatorsGuided?: number;
  linkedIn?: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: "Workshop" | "Bootcamp" | "Hackathon" | "Pitch Day" | "Webinar" | "EDP";
  date: string;
  time: string;
  location: string;
  mode: "In-Person" | "Virtual" | "Hybrid";
  description: string;
  registrationOpen: boolean;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  description: string;
  capacity: string;
  specs: string[];
  image: string;
}

export const PRIMARY_FOCUS_DOMAIN = "Rural Technology & Renewable Energy";

// 5 Core Focus Areas under Primary Domain: Rural Technology & Renewable Energy
export const FOCUS_AREAS: FocusAreaItem[] = [
  {
    id: "solar-renewable",
    title: "Solar Energy & Renewable Power Systems",
    categoryKey: "RENEWABLE_ENERGY_CLEAN_TECH",
    shortDesc: "Solar microgrids, clean energy generation, energy storage systems, and decentralized rural electrification.",
    description: "Empowering founders to build high-efficiency solar PV optimization, battery management systems, solar-thermal engineering, and off-grid renewable power solutions for rural and industrial deployment.",
    iconName: "Sun",
    subtracks: ["Solar PV & Thermal Systems", "Rural Microgrid Architecture", "Battery Management & Storage", "Clean Energy IoT Telemetry"],
    gradient: "from-amber-600/15 via-emerald-500/10 to-transparent",
  },
  {
    id: "product-engineering",
    title: "Product Engineering & Manufacturing",
    categoryKey: "ADVANCED_MANUFACTURING",
    shortDesc: "Rapid prototyping, additive manufacturing, precision tooling, and production-grade mechanical systems.",
    description: "Leveraging MAMCET's mechanical fabrication bays and additive prototyping labs to transition student inventions into rugged, manufacturable rural and industrial hardware products.",
    iconName: "Wrench",
    subtracks: ["Rapid 3D Prototyping & CAD", "CNC Precision Fabrication", "Rural Machinery Design", "Industrial Product Testing"],
    gradient: "from-blue-600/15 via-slate-500/10 to-transparent",
  },
  {
    id: "smart-agriculture",
    title: "Smart Agriculture & Farm Automation",
    categoryKey: "ELECTRONICS_IOT_SMART",
    shortDesc: "Soil health telemetry, automated irrigation, farm mechanization, and connected agri-IoT hardware.",
    description: "Bridging embedded electronics, custom sensor nodes, and low-power wireless telemetry to solve real-world irrigation, crop monitoring, and post-harvest automation challenges across delta farming belts.",
    iconName: "Sprout",
    subtracks: ["Automated Drip & Irrigation IoT", "Soil & Crop Telemetry Nodes", "Farm Equipment Automation", "Post-Harvest Agri Hardware"],
    gradient: "from-emerald-600/15 via-lime-500/10 to-transparent",
  },
  {
    id: "ai-digital",
    title: "AI & Digital Technologies",
    categoryKey: "AI_DATA_SCIENCE",
    shortDesc: "Applied machine learning, edge AI vision, cloud workflows, and accessible digital enterprise tools.",
    description: "Supporting ventures developing domain-specific AI diagnostics, predictive analytics, agricultural advisory platforms, and resilient digital software systems.",
    iconName: "BrainCircuit",
    subtracks: ["Applied Edge AI & Vision", "Predictive Rural Analytics", "SaaS & Cloud Automation", "Vernacular Digital Platforms"],
    gradient: "from-indigo-600/15 via-blue-500/10 to-transparent",
  },
  {
    id: "environmental-infra",
    title: "Environmental & Sustainable Infrastructure Technologies",
    categoryKey: "SUSTAINABLE_INFRASTRUCTURE",
    shortDesc: "Decentralized water treatment, waste-to-energy systems, eco-materials, and climate-resilient infrastructure.",
    description: "Accelerating circular-economy innovations in clean water purification, agricultural waste valorization, sustainable construction materials, and environmental monitoring.",
    iconName: "Building2",
    subtracks: ["Decentralized Water Purification", "Waste-to-Energy Conversion", "Eco-Composite Construction", "Environmental Sensor Networks"],
    gradient: "from-teal-600/15 via-cyan-500/10 to-transparent",
  },
];

// 6 Verified Core Services from MIF Brochure
export const INCUBATION_SERVICES: IncubationService[] = [
  {
    id: "office-space",
    title: "Incubation & Co-Working Office Space",
    description: "Modern furnished workstation pods, high-speed fiber internet, ideation zones, and conference rooms at MAMCET campus.",
    iconName: "Building",
    benefits: ["Dedicated desks & team cubicles", "24/7 power backup & high-speed Wi-Fi", "Access to meeting suites with AV display", "Campus dining and logistics facilities"],
  },
  {
    id: "mentoring",
    title: "Startup Mentoring & Capacity Building",
    description: "Structured one-on-one sessions with seasoned industry leaders, academic researchers, and serial startup founders.",
    iconName: "Users",
    benefits: ["Design thinking workshops", "Business model canvas refinement", "Go-To-Market (GTM) advisory", "Investor pitch readiness clinics"],
  },
  {
    id: "networking",
    title: "Networking, Marketing & Industry Linkages",
    description: "Direct bridge to the Tamil Nadu startup network through StartupTN, regional trade bodies, and corporate partners.",
    iconName: "Share2",
    benefits: ["StartupTN ecosystem integration", "Participation in regional startup expos", "Corporate pilot introductions", "Peer founder masterminds"],
  },
  {
    id: "funding",
    title: "Funding & Investment Facilitation",
    description: "Assistance in securing state/central government innovation grants, TANSEED, seed funds, and angel syndicates.",
    iconName: "Coins",
    benefits: ["TANSEED grant readiness guidance", "AICTE & DST scheme applications", "Angel investor pitch days", "Financial modeling & term-sheet review"],
  },
  {
    id: "tech-support",
    title: "Product Development & Technology Support",
    description: "Full access to advanced fabrication machinery, electronics test benches, 3D printers, and cloud compute credits.",
    iconName: "Wrench",
    benefits: ["Electronics testing & soldering stations", "Rapid 3D prototyping lab access", "High-performance GPU workstation", "Faculty subject matter consultation"],
  },
  {
    id: "ipr-validation",
    title: "Idea Validation & IPR Facilitation",
    description: "Comprehensive support for patent landscape search, provisional patent drafting, trademark filing, and copyright compliance.",
    iconName: "ShieldCheck",
    benefits: ["Prior-art search assistance", "Subsidized patent filing guidance", "Trademark & copyright registration", "Technology commercialization contracts"],
  },
];

// Incubation Journey Stages
export const INCUBATION_STAGES: IncubationProgramStage[] = [
  {
    step: "01",
    title: "Idea Discovery & Pre-Incubation",
    duration: "Month 1 - 2",
    description: "Transform raw technical concepts into structured problem statements with initial customer interviews and feasibility checks.",
    milestones: ["Problem-solution fit report", "Customer discovery interviews (20+)", "Competitive landscape map", "Lean canvas v1.0"],
  },
  {
    step: "02",
    title: "Rapid Prototyping & Lab Access",
    duration: "Month 3 - 4",
    description: "Utilize MAMCET labs and hardware benches to build the Proof of Concept (PoC) or functional alpha release.",
    milestones: ["Functional benchtop prototype", "BOM & engineering review", "Safety & compliance check", "Technical benchmark doc"],
  },
  {
    step: "03",
    title: "Formal Incubation & IPR Protection",
    duration: "Month 5 - 8",
    description: "Company incorporation under Startup India, provisional patent/trademark filing, and dedicated incubator pod onboarding.",
    milestones: ["Legal incorporation (Pvt Ltd/LLP)", "Provisional patent application", "Mentorship schedule lock-in", "Pilot client MoU"],
  },
  {
    step: "04",
    title: "Market Pilot & Commercialization",
    duration: "Month 9 - 12",
    description: "Deploy field pilots with industrial and regional partners, gather revenue validation, and optimize production.",
    milestones: ["First commercial deployment", "Revenue or paid LOI validation", "TANSEED / Angel pitch deck", "Graduation to scale"],
  },
];

// Verified Foundation Leadership & Institutional Profile
export const FOUNDATION_INFO = {
  name: "MASTeR Incubation Foundation",
  acronym: "MIF",
  legalType: "A Section 8 Company registered under the Companies Act, 2013",
  recognition: "StartupTN Recognised Pre-Incubation Centre & MSME Host Institution",
  institution: "M.A.M. College of Engineering and Technology (MAMCET)",
  parentGroup: "MASTeR Group of Institutions (Maluk Educational, Health & Charitable Trust)",
  address: "Trichy - Chennai Trunk Road, Siruganur, Tiruchirappalli, Tamil Nadu - 621 105",
  tagline: "Launchpad for your Entrepreneurial Success",
  inaugurationDate: "March 3, 2026",
  inauguratedBy: "Thiru S. Regupathy (Hon'ble Minister, Government of Tamil Nadu)",
  website: "https://mamcet.edu.in/",
  email: "incubationmanager@mamcet.com",
  phone: "+91 9361697702",
  socialLinks: {
    linkedin: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    instagram: "https://www.instagram.com/master_incubation_foundation/",
    googleShare: "https://share.google/V18XLHgF6Rh85vNA0",
  },
  governance: {
    chairman: {
      name: "Dr. M.A. Maluk Mohamed",
      role: "Chairman",
      organization: "MASTeR Group of Institutions",
    },
    ceo: {
      name: "Mrs. Fathima Bathool Maluk",
      role: "Secretary & CEO",
      organization: "MASTeR Group of Institutions",
    },
  },
  manager: {
    name: "Mr. M. Santhosh Kumar",
    role: "Incubation Manager",
    email: "incubationmanager@mamcet.com",
    phone: "+91 9361697702",
  },
  coordinator: {
    name: "Ms. Hemalatha Balakrishnan",
    role: "Incubation Coordinator",
    email: "hemalathabalakrishnan.ece@mamcet.com",
    phone: "+91 6381945574",
  },
  milestonesAchieved: {
    startupsOnboarded: "25+ Startups",
    industryMous: "8 Strategic MoUs",
    msmeGrantCap: "Up to ₹15 Lakhs",
    partnerEcosystem: "IITMIC & StartupTN",
  },
  affiliations: [
    { name: "MAMCET", label: "M.A.M. College of Engineering & Technology" },
    { name: "IITMIC", label: "IIT Madras Incubation Cell Ecosystem Partner" },
    { name: "StartupTN", label: "Government of Tamil Nadu Pre-Incubation Centre" },
    { name: "Ministry of MSME", label: "Approved Host Institution (HI)" },
    { name: "AICTE", label: "All India Council for Technical Education" },
    { name: "IIC", label: "Institution's Innovation Council (MoE)" },
    { name: "NBA", label: "National Board of Accreditation" },
  ],
  vision: "To be a leading institutional hub for innovation and entrepreneurship, transforming engineering knowledge and creativity into pioneering solutions, products and successful startups that shape a brighter future.",
  mission: [
    { code: "M1", title: "Cultivate Mindset", text: "To cultivate an entrepreneurial mindset among students and faculty through design thinking, creative problem-solving and interdisciplinary engagement." },
    { code: "M2", title: "Research Translation", text: "To facilitate the transformation of engineering knowledge, innovative ideas and research outcomes into practical solutions, products and viable startups." },
    { code: "M3", title: "Industry Collaboration", text: "To collaborate with industries, startups, and research institutions to provide practical exposure and support technology development, market access and commercialisation." },
    { code: "M4", title: "Mentoring & Funding", text: "To equip aspiring entrepreneurs with business skills, mentoring, incubation support and access to relevant funding opportunities." },
    { code: "M5", title: "Sustainable Impact", text: "To promote ethical, sustainable and socially responsible entrepreneurship that contributes to industrial growth and societal well-being, in alignment with the Sustainable Development Goals (SDGs)." },
  ],
};

// Cohort & Demo Startups (Clearly designated as cohort showcase)
export const STARTUP_SHOWCASE: StartupShowcaseItem[] = [
  {
    id: "s1",
    name: "AgroSens Telemetry",
    category: "ELECTRONICS_IOT_SMART",
    stage: "PROTOTYPE_MVP",
    oneLiner: "Solar-powered LoRa soil hydration and macronutrient telemetry nodes for delta farmers.",
    founders: "Arun K. & ECE Team",
    cohort: "Cohort 2026",
    tags: ["IoT", "Agriculture", "Hardware"],
    impactMetric: "8 Field Pilots in Trichy District",
    logo: "/logos/startups/agrosens.svg",
    website: "https://agrosens.example.com",
    linkedin: "https://linkedin.com/company/agrosens-telemetry",
    email: "contact@agrosens.example.com",
    phone: "+91 9842100001",
    funding: "TANSEED ₹10L Shortlisted",
  },
  {
    id: "s2",
    name: "ThermaGrid Analytics",
    category: "RENEWABLE_ENERGY_CLEAN_TECH",
    stage: "PROOF_OF_CONCEPT",
    oneLiner: "Edge AI camera for rooftop photovoltaic thermal fault identification and cleaning schedules.",
    founders: "Sivaram M. & K. Divya",
    cohort: "Cohort 2026",
    tags: ["CleanTech", "Edge AI", "Solar"],
    impactMetric: "14% Energy Yield Improvement",
    logo: "/logos/startups/thermagrid.svg",
    website: "https://thermagrid.example.com",
    linkedin: "https://linkedin.com/company/thermagrid",
    email: "sivaram@thermagrid.example.com",
    phone: "+91 9842100002",
    funding: "MSME ₹15L Applicant",
  },
  {
    id: "s3",
    name: "AeroInspect Drone Tech",
    category: "ADVANCED_MANUFACTURING",
    stage: "EARLY_TRACTION",
    oneLiner: "Autonomous obstacle-avoidance quadcopters for high-tension transmission line inspection.",
    founders: "Mohammed R. & Team",
    cohort: "Cohort 2025",
    tags: ["Drones", "Manufacturing", "Robotics"],
    impactMetric: "2 MoUs Signed with Regional Utilities",
    logo: "/logos/startups/aeroinspect.svg",
    website: "https://aeroinspect.example.com",
    linkedin: "https://linkedin.com/company/aeroinspect",
    email: "info@aeroinspect.example.com",
    phone: "+91 9842100003",
    funding: "EDII-TN IVP Voucher B (₹5L)",
  },
  {
    id: "s4",
    name: "AquaCycle Bio-Filters",
    category: "SUSTAINABLE_INFRASTRUCTURE",
    stage: "PROTOTYPE_MVP",
    oneLiner: "Activated agricultural-waste based bio-filtration media for textile dye effluent treatment.",
    founders: "Kavitha R. (Civil/Env)",
    cohort: "Cohort 2026",
    tags: ["Sustainability", "CleanWater", "BioMaterials"],
    impactMetric: "92% Turbidity Reduction Achieved",
    logo: "/logos/startups/aquacycle.svg",
    website: "https://aquacycle.example.com",
    linkedin: "https://linkedin.com/company/aquacycle",
    email: "kavitha@aquacycle.example.com",
    phone: "+91 9842100004",
    funding: "Seed Facilitation",
  },
  {
    id: "s5",
    name: "MedPulse Edge Telecare",
    category: "AI_DATA_SCIENCE",
    stage: "IDEATION",
    oneLiner: "Non-invasive optical pulse transit time biomarker sensor for rural healthcare centers.",
    founders: "Naveen V.",
    cohort: "Cohort 2026",
    tags: ["Healthcare", "AI", "Sensors"],
    impactMetric: "Provisional Patent in Progress",
    logo: "/logos/startups/medpulse.svg",
    website: "https://medpulse.example.com",
    linkedin: "https://linkedin.com/company/medpulse",
    email: "naveen@medpulse.example.com",
    phone: "+91 9842100005",
    funding: "Provisional Patent Supported",
  },
  {
    id: "s6",
    name: "RoboAgri Telemetry",
    category: "ELECTRONICS_IOT_SMART",
    stage: "EARLY_TRACTION",
    oneLiner: "Autonomous irrigation rover equipped with multispectral weed identification.",
    founders: "Karthik R. & MAMCET Robotics Club",
    cohort: "Cohort 2026",
    tags: ["Robotics", "IoT", "AgriTech"],
    impactMetric: "12 Acres Tested",
    logo: "/logos/startups/roboagri.svg",
    website: "https://roboagri.example.com",
    linkedin: "https://linkedin.com/company/roboagri",
    email: "karthik@roboagri.example.com",
    phone: "+91 98421 99999",
    funding: "TANSEED ₹10L Recommended",
  },
];

// Mentors Directory (Ordered Leadership Patrons, Academic Executives & Foundation Mentors)
export const MENTORS_LIST: MentorProfileItem[] = [
  {
    id: "m_maluk",
    name: "Dr. M. A. Maluk Mohamed",
    qualifications: "M.E., Ph.D., M.I.S.T.E., M.I.E.",
    role: "Chairman",
    organization: "MASTeR Group of Institutions",
    category: "Incubation & Grants",
    expertise: ["Institutional Strategy", "Higher Education Entrepreneurship", "Venture Governance", "R&D Commercialization"],
    bio: "Visionary Chairman steering institutional innovation, technological research infrastructure, and strategic venture governance across MASTeR Group of Institutions and Tamil Nadu.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/mentors/maluk-mohamed.jpg",
  },
  {
    id: "m_fathima",
    name: "Mrs. Fathima Bathool Maluk",
    qualifications: "M.B.A., SMP (IIMA), WEP (ISB)",
    role: "Secretary & CEO",
    organization: "MASTeR Group of Institutions",
    category: "Seed Funding",
    expertise: ["Venture Scaling", "Seed Funding Syndication", "Corporate MoUs", "Industry Partnerships"],
    bio: "Drives strategic leadership, institutional venture scaling, seed funding syndication (TANSEED & MSME), accelerator programs, and enterprise investor partnerships.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/mentors/fathima-bathool-maluk.jpg",
  },
  {
    id: "m_susan",
    name: "Dr. X. Susan Christina",
    qualifications: "M.E., Ph.D.",
    role: "Principal and Professor",
    organization: "M.A.M. College of Engineering and Technology (MAMCET)",
    category: "AI & Deep-Tech",
    dateOfJoining: "12.12.2019",
    experience: "33 Years",
    innovatorsGuided: 65,
    expertise: ["Institutional Strategy", "Research Commercialization", "Engineering Accreditation", "Academic Mentorship"],
    bio: "Principal and Professor at MAMCET and Director of MASTeR Incubation Foundation, bringing 33 years of academic leadership while championing interdisciplinary research and guiding 65+ innovators.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/mentors/susan-christina.jpg",
  },
  {
    id: "m_rajasekaran",
    name: "Dr. S. Rajasekaran",
    qualifications: "M.E., Ph.D.",
    role: "Dean and Professor",
    organization: "MASTeR Group of Institutions",
    category: "Hardware & IoT",
    dateOfJoining: "04.06.2014",
    experience: "22 Years",
    innovatorsGuided: 40,
    expertise: ["Venture Acceleration", "Seed Grants (TANSEED/MSME)", "Product Engineering", "Industry Alliances"],
    bio: "Dean and Professor steering deep-tech prototype realization, TANSEED & MSME seed grant readiness, and commercial industry deployments with 22 years of experience and 40+ innovators mentored.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/mentors/rajasekaran.jpg",
  },
  {
    id: "m_muruganantham",
    name: "Dr. B. Muruganantham",
    qualifications: "M.E., Ph.D.",
    role: "Registrar and Professor",
    organization: "MASTeR Group of Institutions",
    category: "Incubation & Grants",
    dateOfJoining: "05.12.2019",
    experience: "26 Years",
    innovatorsGuided: 35,
    expertise: ["Statutory Governance", "Academic Integration", "MSME & Policy Frameworks", "Innovation Compliance"],
    bio: "Registrar and Professor overseeing statutory venture governance, academic innovation credit integration, and regulatory compliance across 26 years of academic service with 35+ innovators guided.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/mentors/muruganantham.jpg",
  },
  {
    id: "m_santhosh",
    name: "Mr. M. Santhosh Kumar",
    qualifications: "M.F.Sc.",
    role: "Incubation Manager",
    organization: "MASTeR Incubation Foundation (MIF)",
    category: "Incubation & Grants",
    dateOfJoining: "21.09.2026",
    experience: "2.5 Years",
    innovatorsGuided: 16,
    expertise: ["Startup Operations", "Government Grants (TANSEED)", "Incubation Policy", "StartupTN Integration"],
    bio: "Incubation Manager guiding student entrepreneurs through design thinking, grant proposals, prototype verification, and StartupTN cohort integration at MAMCET campus.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/incubation/santhosh.jpeg",
  },
  {
    id: "m_hemalatha",
    name: "Ms. Hemalatha Balakrishnan",
    qualifications: "M.E.",
    role: "Incubation Coordinator and Assistant Professor",
    organization: "MAMCET ECE & MIF",
    category: "Hardware & IoT",
    dateOfJoining: "09.06.2023",
    experience: "21 Years",
    innovatorsGuided: 50,
    expertise: ["Embedded Systems", "Hardware Prototyping", "Maker Lab Workbenches", "Student Mentorship"],
    bio: "Incubation Coordinator and Assistant Professor with 21 years of academic experience, leading hardware prototyping workbenches, design hackathons, and 50+ student innovators.",
    linkedIn: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    image: "/images/incubation/incubation-coordinator-hemalatha.jpeg",
  },
];

// Upcoming Events — Aligned with MIF Academic Calendar (Even Semester 2026–2027)
export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "MASTeR SparkX – Online Entrepreneurship Webinar Series (02)",
    type: "Webinar",
    date: "Jan 07, 2027",
    time: "03:00 PM - 04:30 PM IST",
    location: "Online Interactive Broadcast · MIF Portal",
    mode: "Virtual",
    description: "Open-to-all online entrepreneurship webinar series introducing rural technology ideation, founder mindsets, and MIF pre-incubation support.",
    registrationOpen: true,
  },
  {
    id: "e2",
    title: "MASTeR IdeaForge – IT & ECE Department Hackathons",
    type: "Hackathon",
    date: "Jan 18 & Jan 21, 2027",
    time: "09:30 AM - 04:30 PM IST",
    location: "IT & ECE Innovation Labs, MAMCET Campus",
    mode: "In-Person",
    description: "Department-wise internal hackathons for IT (Jan 18) and ECE (Jan 21) cohorts alongside Civil (Jan 20) & First Year (Jan 27) VentureX EDPs.",
    registrationOpen: true,
  },
  {
    id: "e3",
    title: "MASTeR E-volve – Institutional Entrepreneurship Programme (01)",
    type: "EDP",
    date: "Jan 28 – 29, 2027",
    time: "10:00 AM - 04:00 PM IST",
    location: "MIF Seminar Hall & Online, MAMCET",
    mode: "Hybrid",
    description: "SparkX Webinar Series (03) on Jan 28 followed by MASTeR E-volve monthly institutional EDP (01) for MAMCET students and faculty.",
    registrationOpen: true,
  },
  {
    id: "e4",
    title: "MASTeR IdeaForge – EEE, Mech, Civil & First Year Hackathons",
    type: "Hackathon",
    date: "Feb 03 – 24, 2027",
    time: "09:30 AM - 04:30 PM IST",
    location: "Department Prototyping Bays, MAMCET",
    mode: "In-Person",
    description: "Intensive February sprint covering EEE (Feb 03), Mechanical (Feb 08), Civil (Feb 15) & First Year (Feb 24) IdeaForge editions plus AI&DS/IT VentureX.",
    registrationOpen: true,
  },
  {
    id: "e5",
    title: "MASTeR E-volve (02) & SparkX Webinar Series (04)",
    type: "Bootcamp",
    date: "Feb 12 & Feb 18, 2027",
    time: "10:00 AM - 04:00 PM IST",
    location: "MIF Conference Room & Online",
    mode: "Hybrid",
    description: "Monthly internal EDP (Feb 12) equipping student teams with problem-solution validation, followed by SparkX Webinar (04) (Feb 18) and Review Meeting (Feb 26).",
    registrationOpen: true,
  },
  {
    id: "e6",
    title: "MASTeR IdeaForge – CSE & AI&DS Hackathons & Mentoring Clinic",
    type: "Workshop",
    date: "Mar 02 – 24, 2027",
    time: "09:30 AM - 04:30 PM IST",
    location: "CSE Labs & MIF Mentoring Hall, MAMCET",
    mode: "In-Person",
    description: "March department hackathons for CSE (Mar 02) & AI&DS (Mar 08), SparkX (Mar 11), E-volve (Mar 19), Mechanical/Civil EDPs, and Idea Screening Clinic (Mar 24).",
    registrationOpen: true,
  },
  {
    id: "e7",
    title: "MASTeR IdeaForge – Campus Finale (Final Internal Hackathon)",
    type: "Pitch Day",
    date: "Mar 31, 2027",
    time: "09:30 AM - 05:00 PM IST",
    location: "MAMCET Main Auditorium, Siruganur",
    mode: "In-Person",
    description: "Grand internal finale for shortlisted department teams pitching working proofs-of-concept for MIF cohort intake and grant readiness.",
    registrationOpen: true,
  },
  {
    id: "e8",
    title: "MASTeR OpenX – Open Innovation Hackathon (Flagship)",
    type: "Hackathon",
    date: "Apr 27 – 28, 2027",
    time: "09:00 AM - 06:00 PM IST",
    location: "Auditorium & MASTeR Maker Space, MAMCET",
    mode: "In-Person",
    description: "Two-day external open-participation flagship hackathon alongside April VentureX EDPs (ECE Apr 09, EEE Apr 15, CSE Apr 21) and SparkX (Apr 01 & Apr 23).",
    registrationOpen: true,
  },
  {
    id: "e9",
    title: "MASTeR E-volve (04), SparkX (08–10) & Annual MIF Review",
    type: "Bootcamp",
    date: "May 04 – Jun 28, 2027",
    time: "10:00 AM - 04:00 PM IST",
    location: "MIF Secretariat & Virtual, MAMCET",
    mode: "Hybrid",
    description: "TAC Meeting (May 04), Institutional Review (May 11), E-volve EDP (May 21), SparkX Webinars (May 13, Jun 03, Jun 24), and Annual Review (Jun 28).",
    registrationOpen: true,
  },
];

// Workspaces & Engineering Laboratories at MAMCET
export const FACILITIES_DATA: FacilityItem[] = [
  {
    id: "f1",
    name: "MASTeR Co-Working Hub",
    category: "Workspace",
    description: "Air-conditioned ergonomic work pods, team collaboration bays, high-speed fiber internet, and ideation marker boards.",
    capacity: "15+ Innovator Desks",
    specs: ["Gigabit Wi-Fi", "Dual Monitor Provision", "Private Call Booths", "24/7 Access for Incubatees"],
    image: "/images/incubation/incubation-workspace.jpeg",
  },
  {
    id: "f7",
    name: "Computer Science & Computing Lab",
    category: "Lab",
    description: "Dedicated high-capacity computing bays supporting AI/ML model prototyping, software engineering, and simulation workflows.",
    capacity: "60+ Computing Terminals",
    specs: ["Workstation Clusters", "High-Speed LAN", "AI & Software Toolchains", "Dedicated Coding Bays"],
    image: "/images/labs/computer-lab.jpg",
  },
  {
    id: "f8",
    name: "IT Software & Network Systems Lab",
    category: "Lab",
    description: "Modern modular software development and enterprise networking studio for full-stack startup product engineering.",
    capacity: "40+ Developer Desks",
    specs: ["Cloud Dev Terminals", "Collaborative Pods", "Full-Stack Environments", "Gigabit Fiber"],
    image: "/images/labs/it-lab.jpeg",
  },
  {
    id: "f9",
    name: "ECE Embedded & Computing Lab",
    category: "Lab",
    description: "Electronics and Communication Engineering laboratory supporting embedded firmware, signal simulation, and circuit design.",
    capacity: "45+ Lab Terminals",
    specs: ["Embedded Toolchains", "Simulation Suites", "VLSI & DSP Tools", "Faculty Mentorship"],
    image: "/images/labs/ece-lab.jpeg",
  },
  {
    id: "f10",
    name: "EEE Electrical Machines & Power Lab",
    category: "Lab",
    description: "Electrical and Electronics Engineering testing floor equipped for motor control, power electronics, and CleanTech validation.",
    capacity: "Power & Control Benches",
    specs: ["AC/DC Machine Benches", "Precision Analog Meters", "Rheostat Load Banks", "Power Telemetry Rigs"],
    image: "/images/labs/eee-lab.jpeg",
  },
  {
    id: "f11",
    name: "Mechanical Testing & Fabrication Lab",
    category: "Lab",
    description: "Hands-on mechanical engineering testing, material inspection, and structural prototype validation laboratory.",
    capacity: "Fabrication & NDT Bays",
    specs: ["NDT Inspection Gear", "Material Testing Benches", "Mechanical Calibration", "CAD Support Stations"],
    image: "/images/labs/mechanical-lab.jpeg",
  },
];

// Testimonials / Founder Perspectives
export const TESTIMONIALS_DATA = [
  {
    quote: "MASTeR Incubation Foundation gave our agricultural IoT project the hardware lab access and patent guidance we desperately needed. From breadboard to field-tested pilot in Trichy, their team walked with us at every stage.",
    author: "Arun K.",
    role: "Founder, AgroSens Telemetry",
    cohort: "Cohort 2026",
  },
  {
    quote: "Being recognized as a StartupTN Pre-Incubation Centre connects MAMCET founders directly into the state funding pipeline. The mentoring sessions with industry practitioners made all the difference.",
    author: "Kavitha R.",
    role: "Co-Founder, AquaCycle Bio-Filters",
    cohort: "Cohort 2026",
  },
];

// Verified Social Media Feed & Community Updates (From Instagram & LinkedIn)
export interface SocialFeedItem {
  id: string;
  platform: "instagram" | "linkedin";
  author: string;
  handle: string;
  date: string;
  title: string;
  content: string;
  image: string;
  tags: string[];
  url: string;
  likes: string;
}

export const SOCIAL_FEED_POSTS: SocialFeedItem[] = [
  {
    id: "sf1",
    platform: "linkedin",
    author: "MASTeR Incubation Foundation",
    handle: "master-incubation-foundation",
    date: "March 2026",
    title: "Official Inauguration of MASTeR Incubation Centre by Hon'ble Minister Thiru S. Regupathy",
    content: "Historic day at MAMCET as our state-of-the-art incubation hub was officially launched by Thiru S. Regupathy, Hon'ble Minister for Minerals and Mines, Government of Tamil Nadu. Joined by our Secretary & CEO Mrs. Fathima Bathool Maluk and Chairman Dr. M.A. Maluk Mohamed. With 25 startups onboarded and 8 industry MoUs signed, we are building Tamil Nadu's premier hub for deep-tech innovators!",
    image: "/images/incubation/incubation-centre.jpeg",
    tags: ["StartupTN", "MAMCET", "InnovationHub", "Section8", "Entrepreneurs"],
    url: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    likes: "248+ Reactions",
  },
  {
    id: "sf2",
    platform: "instagram",
    author: "MASTeR Incubation Foundation",
    handle: "@master_incubation_foundation",
    date: "Recent Update",
    title: "Supporting Student Innovators & Venture Ideation",
    content: "Supporting student innovators, aspiring entrepreneurs, and early-stage startups through mentorship, ideation, and venture development at MAMCET campus. Our prototyping lab and co-working pod are abuzz with prototype testing!",
    image: "/images/incubation/image-3.jpeg",
    tags: ["StudentStartups", "Prototyping", "TrichyEntrepreneurs", "MIF"],
    url: "https://www.instagram.com/master_incubation_foundation/",
    likes: "186 Likes",
  },
  {
    id: "sf3",
    platform: "linkedin",
    author: "MASTeR Incubation Foundation",
    handle: "master-incubation-foundation",
    date: "Ecosystem Milestone",
    title: "Strategic Collaboration with IIT Madras Incubation Cell (IITMIC)",
    content: "Our incubation initiative is a strategic evolution of MAMCET's ongoing alliance with the IIT Madras Incubation Cell (IITMIC). This partnership gives student founders in Central Tamil Nadu direct access to IITMIC deep-tech mentorship, investor syndicates, and rapid commercialization pathways.",
    image: "/images/incubation/incubation-centre.jpeg",
    tags: ["IITMIC", "DeepTech", "TamilNaduStartups", "IITMadras", "ResearchTranslation"],
    url: "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
    likes: "312+ Reactions",
  },
  {
    id: "sf4",
    platform: "instagram",
    author: "MASTeR Incubation Foundation",
    handle: "@master_incubation_foundation",
    date: "Grant Opportunity",
    title: "Ministry of MSME Host Institution Recognition — Seed Grants up to ₹15 Lakhs",
    content: "Excited to share that MAMCET is recognized as an approved Host Institution (HI) under the Ministry of MSME, Govt of India! Eligible student and faculty innovators can secure up to ₹15 Lakhs in non-dilutive seed grant funding under the MSME Idea Hackathon. Apply through MIF today!",
    image: "/images/incubation/flyer.jpeg",
    tags: ["MSMEGrants", "IdeaHackathon", "StartupIndia", "SeedFunding", "MAMCET"],
    url: "https://www.instagram.com/master_incubation_foundation/",
    likes: "215 Likes",
  },
];
