require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Career = require("../models/Career");
const CareerCategory = require("../models/CareerCategory");
const categorySeed = require("./careerCategories");

const careerRows = [
  // technology
  {
    categorySlug: "technology",
    name: "Frontend Developer",
    careerId: "frontend-developer",
    slug: "frontend-developer",
    description:
      "Explore the Frontend Developer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Accessibility", "Git"],
    eligibility: [
      "Relevant degree, diploma, or demonstrable portfolio; fundamentals of web development",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Responsive portfolio website", "Accessible dashboard UI"],
  },
  {
    categorySlug: "technology",
    name: "Backend Developer",
    careerId: "backend-developer",
    slug: "backend-developer",
    description:
      "Explore the Backend Developer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Databases",
      "Authentication",
      "Git",
    ],
    eligibility: ["Relevant degree, diploma, or equivalent practical skills"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["REST API with authentication", "Database-backed service"],
  },
  {
    categorySlug: "technology",
    name: "Full Stack Developer",
    careerId: "full-stack-developer",
    slug: "full-stack-developer",
    description:
      "Explore the Full Stack Developer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
    ],
    eligibility: [
      "Relevant degree, diploma, or demonstrable full-stack projects",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["MERN task manager", "Role-based application"],
  },
  {
    categorySlug: "technology",
    name: "Software Engineer",
    careerId: "software-engineer",
    slug: "software-engineer",
    description:
      "Explore the Software Engineer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Programming",
      "Data Structures",
      "Algorithms",
      "OOP",
      "Testing",
      "Git",
    ],
    eligibility: [
      "Computer science or related education, or equivalent skills",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Tested application", "Algorithm practice repository"],
  },
  {
    categorySlug: "technology",
    name: "Data Analyst",
    careerId: "data-analyst",
    slug: "data-analyst",
    description:
      "Explore the Data Analyst career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Excel",
      "SQL",
      "Python",
      "Statistics",
      "Data Visualization",
      "Communication",
    ],
    eligibility: ["Relevant degree or equivalent analytical experience"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Sales analysis dashboard", "Exploratory data analysis"],
  },
  {
    categorySlug: "technology",
    name: "Data Scientist",
    careerId: "data-scientist",
    slug: "data-scientist",
    description:
      "Explore the Data Scientist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Python",
      "Statistics",
      "SQL",
      "Machine Learning",
      "Pandas",
      "Model Evaluation",
    ],
    eligibility: [
      "Strong quantitative foundation; relevant degree or equivalent experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Prediction model with evaluation", "Data storytelling report"],
  },
  {
    categorySlug: "technology",
    name: "Machine Learning Engineer",
    careerId: "machine-learning-engineer",
    slug: "machine-learning-engineer",
    description:
      "Explore the Machine Learning Engineer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Python",
      "Machine Learning",
      "Model Deployment",
      "APIs",
      "Docker",
      "Data Processing",
    ],
    eligibility: ["Programming and mathematics foundation; relevant projects"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Deploy a classification model", "ML inference API"],
  },
  {
    categorySlug: "technology",
    name: "AI Engineer",
    careerId: "ai-engineer",
    slug: "ai-engineer",
    description:
      "Explore the AI Engineer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Python",
      "LLMs",
      "Prompt Engineering",
      "APIs",
      "Evaluation",
      "Data Handling",
    ],
    eligibility: ["Programming foundation and practical AI project experience"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: [
      "Document question-answering prototype",
      "Evaluated AI assistant",
    ],
  },
  {
    categorySlug: "technology",
    name: "Cybersecurity Analyst",
    careerId: "cybersecurity-analyst",
    slug: "cybersecurity-analyst",
    description:
      "Explore the Cybersecurity Analyst career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Networking",
      "Linux",
      "Security Fundamentals",
      "Log Analysis",
      "Risk Assessment",
    ],
    eligibility: [
      "Relevant IT education or foundational security training; ethical practice",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Home lab security report", "Log analysis exercise"],
  },
  {
    categorySlug: "technology",
    name: "Cloud Engineer",
    careerId: "cloud-engineer",
    slug: "cloud-engineer",
    description:
      "Explore the Cloud Engineer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Linux",
      "Networking",
      "Cloud Fundamentals",
      "IAM",
      "Containers",
      "Automation",
    ],
    eligibility: ["IT or engineering foundation; hands-on cloud labs"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: [
      "Deploy a web application",
      "Infrastructure automation exercise",
    ],
  },
  {
    categorySlug: "technology",
    name: "UI UX Designer",
    careerId: "ui-ux-designer",
    slug: "ui-ux-designer",
    description:
      "Explore the UI UX Designer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Figma",
      "Accessibility",
      "Usability Testing",
    ],
    eligibility: ["Portfolio demonstrating user-centered design"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Mobile app prototype", "Usability test report"],
  },
  // government
  {
    categorySlug: "government",
    name: "Civil Services Officer",
    careerId: "civil-services-officer",
    slug: "civil-services-officer",
    description:
      "Explore the Civil Services Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "General Studies",
      "Current Affairs",
      "Reasoning",
      "Writing",
      "Public Administration",
    ],
    eligibility: [
      "Eligibility and age criteria as per the relevant UPSC/state notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Policy brief", "Essay and answer-writing portfolio"],
  },
  {
    categorySlug: "government",
    name: "State Public Service Officer",
    careerId: "state-public-service-officer",
    slug: "state-public-service-officer",
    description:
      "Explore the State Public Service Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "State GK",
      "General Studies",
      "Current Affairs",
      "Reasoning",
      "Writing",
    ],
    eligibility: ["Eligibility as per the relevant State PSC notification"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["State issues briefing", "Mock answer-writing set"],
  },
  {
    categorySlug: "government",
    name: "SSC CGL Officer",
    careerId: "ssc-cgl-officer",
    slug: "ssc-cgl-officer",
    description:
      "Explore the SSC CGL Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Quantitative Aptitude",
      "Reasoning",
      "English",
      "General Awareness",
      "Computer Basics",
    ],
    eligibility: [
      "Graduation and other conditions as specified in the SSC notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Quantitative practice tracker", "Mock-test analysis"],
  },
  {
    categorySlug: "government",
    name: "Bank Probationary Officer",
    careerId: "bank-probationary-officer",
    slug: "bank-probationary-officer",
    description:
      "Explore the Bank Probationary Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Quantitative Aptitude",
      "Reasoning",
      "English",
      "Banking Awareness",
      "Computer Basics",
    ],
    eligibility: [
      "Graduation and conditions specified by the recruiting bank/IBPS",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Banking awareness notes", "Timed mock-test analysis"],
  },
  {
    categorySlug: "government",
    name: "Bank Clerk",
    careerId: "bank-clerk",
    slug: "bank-clerk",
    description:
      "Explore the Bank Clerk career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Numerical Ability",
      "Reasoning",
      "English",
      "Banking Awareness",
      "Computer Basics",
    ],
    eligibility: [
      "Eligibility as specified in the relevant bank recruitment notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Accuracy improvement tracker", "Banking terminology notes"],
  },
  {
    categorySlug: "government",
    name: "Railway Recruitment Candidate",
    careerId: "railway-recruitment-candidate",
    slug: "railway-recruitment-candidate",
    description:
      "Explore the Railway Recruitment Candidate career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Mathematics",
      "Reasoning",
      "General Science",
      "General Awareness",
    ],
    eligibility: [
      "Post-specific age, education, and medical standards in the RRB notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Topic-wise practice plan", "Mock exam review"],
  },
  {
    categorySlug: "government",
    name: "Police Sub Inspector",
    careerId: "police-sub-inspector",
    slug: "police-sub-inspector",
    description:
      "Explore the Police Sub Inspector career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Reasoning",
      "General Knowledge",
      "法律 and Constitution Basics",
      "Fitness",
      "Communication",
    ],
    eligibility: [
      "Education, age, physical and medical criteria as specified by the recruiting authority",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Constitution notes", "Fitness preparation log"],
  },
  {
    categorySlug: "government",
    name: "Defence Officer Candidate",
    careerId: "defence-officer-candidate",
    slug: "defence-officer-candidate",
    description:
      "Explore the Defence Officer Candidate career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Leadership",
      "General Knowledge",
      "Reasoning",
      "Communication",
      "Physical Fitness",
    ],
    eligibility: [
      "Entry-specific age, education, medical and selection criteria; check official notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Current affairs briefing", "Leadership activity log"],
  },
  {
    categorySlug: "government",
    name: "Defence Technical Personnel",
    careerId: "defence-technical-personnel",
    slug: "defence-technical-personnel",
    description:
      "Explore the Defence Technical Personnel career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Electronics",
      "Mechanical Basics",
      "Mathematics",
      "Reasoning",
      "Technical Knowledge",
    ],
    eligibility: [
      "Technical qualification and entry criteria as stated in official recruitment notice",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: [
      "Technical fundamentals notebook",
      "Practical electronics project",
    ],
  },
  {
    categorySlug: "government",
    name: "Tax Assistant",
    careerId: "tax-assistant",
    slug: "tax-assistant",
    description:
      "Explore the Tax Assistant career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Accounting Basics",
      "Excel",
      "Taxation Basics",
      "Data Entry",
      "Attention to Detail",
    ],
    eligibility: [
      "Eligibility and examination requirements as per recruiting notification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Spreadsheet reconciliation exercise", "Tax terminology notes"],
  },
  {
    categorySlug: "government",
    name: "Government Teacher",
    careerId: "government-teacher",
    slug: "government-teacher",
    description:
      "Explore the Government Teacher career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Subject Knowledge",
      "Pedagogy",
      "Classroom Management",
      "Communication",
      "Assessment",
    ],
    eligibility: [
      "Required teacher qualification and TET/CTET/state eligibility as applicable",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Lesson plan portfolio", "Assessment worksheet"],
  },
  // medical
  {
    categorySlug: "medical",
    name: "Doctor (MBBS)",
    careerId: "doctor-mbbs",
    slug: "doctor-mbbs",
    description:
      "Explore the Doctor (MBBS) career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Biology",
      "Clinical Reasoning",
      "Patient Communication",
      "Anatomy",
      "Physiology",
    ],
    eligibility: [
      "Recognized medical degree, registration, and applicable licensing requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Clinical case reflection", "Patient education material"],
  },
  {
    categorySlug: "medical",
    name: "Nurse",
    careerId: "registered-nurse",
    slug: "registered-nurse",
    description:
      "Explore the Nurse career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Patient Care",
      "Clinical Skills",
      "Anatomy",
      "Communication",
      "Documentation",
    ],
    eligibility: [
      "Recognized nursing qualification and registration as required",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Patient-care checklist", "Clinical learning log"],
  },
  {
    categorySlug: "medical",
    name: "Pharmacist",
    careerId: "pharmacist",
    slug: "pharmacist",
    description:
      "Explore the Pharmacist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Pharmacology",
      "Medicines Safety",
      "Dispensing",
      "Communication",
      "Documentation",
    ],
    eligibility: [
      "Recognized pharmacy qualification and registration as required",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Medication safety guide", "Dispensing workflow exercise"],
  },
  {
    categorySlug: "medical",
    name: "Physiotherapist",
    careerId: "physiotherapist",
    slug: "physiotherapist",
    description:
      "Explore the Physiotherapist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Anatomy",
      "Rehabilitation",
      "Exercise Therapy",
      "Assessment",
      "Patient Communication",
    ],
    eligibility: [
      "Recognized physiotherapy qualification and applicable registration",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Rehabilitation plan sample", "Patient exercise guide"],
  },
  {
    categorySlug: "medical",
    name: "Medical Laboratory Technologist",
    careerId: "medical-laboratory-technologist",
    slug: "medical-laboratory-technologist",
    description:
      "Explore the Medical Laboratory Technologist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Laboratory Methods",
      "Sample Handling",
      "Biochemistry",
      "Microbiology",
      "Quality Control",
    ],
    eligibility: ["Relevant recognized laboratory technology qualification"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Quality-control log sample", "Lab procedure documentation"],
  },
  {
    categorySlug: "medical",
    name: "Radiology Technologist",
    careerId: "radiology-technologist",
    slug: "radiology-technologist",
    description:
      "Explore the Radiology Technologist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Imaging Principles",
      "Patient Safety",
      "Anatomy",
      "Equipment Operation",
      "Documentation",
    ],
    eligibility: [
      "Recognized radiology/imaging qualification and applicable requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Imaging safety checklist", "Anatomy study portfolio"],
  },
  {
    categorySlug: "medical",
    name: "Dentist",
    careerId: "dentist",
    slug: "dentist",
    description:
      "Explore the Dentist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Oral Anatomy",
      "Diagnosis",
      "Dental Procedures",
      "Patient Communication",
      "Infection Control",
    ],
    eligibility: [
      "Recognized dental degree and registration/licensing requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Oral health education guide", "Clinical case reflection"],
  },
  {
    categorySlug: "medical",
    name: "Optometrist",
    careerId: "optometrist",
    slug: "optometrist",
    description:
      "Explore the Optometrist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Optics",
      "Vision Testing",
      "Ocular Anatomy",
      "Patient Care",
      "Communication",
    ],
    eligibility: [
      "Recognized optometry qualification and applicable registration",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Vision screening workflow", "Eye health education material"],
  },
  {
    categorySlug: "medical",
    name: "Nutritionist",
    careerId: "nutritionist",
    slug: "nutritionist",
    description:
      "Explore the Nutritionist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Nutrition Science",
      "Diet Planning",
      "Food Safety",
      "Communication",
      "Research Literacy",
    ],
    eligibility: [
      "Relevant nutrition/dietetics education; regulated clinical roles may require specific credentials",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Balanced meal-planning guide", "Nutrition literature summary"],
  },
  {
    categorySlug: "medical",
    name: "Emergency Medical Technician",
    careerId: "emergency-medical-technician",
    slug: "emergency-medical-technician",
    description:
      "Explore the Emergency Medical Technician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "First Aid",
      "Emergency Response",
      "Patient Assessment",
      "Communication",
      "Safety",
    ],
    eligibility: [
      "Recognized EMT training/certification and local requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Emergency response scenario", "First-aid awareness material"],
  },
  {
    categorySlug: "medical",
    name: "Public Health Professional",
    careerId: "public-health-professional",
    slug: "public-health-professional",
    description:
      "Explore the Public Health Professional career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Epidemiology",
      "Statistics",
      "Health Education",
      "Program Planning",
      "Communication",
    ],
    eligibility: [
      "Relevant public health, health science, or equivalent education",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Community health needs assessment", "Health campaign plan"],
  },
  // education
  {
    categorySlug: "education",
    name: "School Teacher",
    careerId: "school-teacher",
    slug: "school-teacher",
    description:
      "Explore the School Teacher career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Subject Knowledge",
      "Pedagogy",
      "Lesson Planning",
      "Classroom Management",
      "Communication",
    ],
    eligibility: [
      "Required teacher education and TET/CTET/state eligibility as applicable",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Lesson plan", "Classroom activity design"],
  },
  {
    categorySlug: "education",
    name: "College Lecturer",
    careerId: "college-lecturer",
    slug: "college-lecturer",
    description:
      "Explore the College Lecturer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Subject Expertise",
      "Research",
      "Presentation",
      "Assessment",
      "Academic Writing",
    ],
    eligibility: [
      "Relevant postgraduate qualification and eligibility tests/criteria as applicable",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Sample lecture", "Research summary"],
  },
  {
    categorySlug: "education",
    name: "Professor / Academic",
    careerId: "professor-academic",
    slug: "professor-academic",
    description:
      "Explore the Professor / Academic career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Research",
      "Academic Writing",
      "Teaching",
      "Mentoring",
      "Subject Expertise",
    ],
    eligibility: [
      "Advanced qualifications and institutional/regulatory requirements for the post",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Research proposal", "Course outline"],
  },
  {
    categorySlug: "education",
    name: "Online Tutor",
    careerId: "online-tutor",
    slug: "online-tutor",
    description:
      "Explore the Online Tutor career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Subject Knowledge",
      "Online Teaching",
      "Communication",
      "Digital Tools",
      "Assessment",
    ],
    eligibility: [
      "Demonstrable subject mastery; platform-specific requirements may apply",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Recorded mini-lesson", "Practice quiz"],
  },
  {
    categorySlug: "education",
    name: "Educational Content Developer",
    careerId: "educational-content-developer",
    slug: "educational-content-developer",
    description:
      "Explore the Educational Content Developer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Instructional Design",
      "Writing",
      "Research",
      "Visual Communication",
      "Digital Tools",
    ],
    eligibility: ["Portfolio of clear, accurate learning materials"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Learning module", "Explainer worksheet"],
  },
  {
    categorySlug: "education",
    name: "Instructional Designer",
    careerId: "instructional-designer",
    slug: "instructional-designer",
    description:
      "Explore the Instructional Designer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Learning Design",
      "Needs Analysis",
      "Storyboarding",
      "LMS Tools",
      "Assessment",
    ],
    eligibility: ["Relevant education/design experience or portfolio"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Course storyboard", "Learning assessment plan"],
  },
  {
    categorySlug: "education",
    name: "Special Education Teacher",
    careerId: "special-education-teacher",
    slug: "special-education-teacher",
    description:
      "Explore the Special Education Teacher career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Inclusive Education",
      "Individualized Planning",
      "Patience",
      "Communication",
      "Assessment",
    ],
    eligibility: [
      "Recognized special education qualification and applicable registration",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Accessible lesson plan", "Individual learning support plan"],
  },
  {
    categorySlug: "education",
    name: "Career Counselor",
    careerId: "career-counselor",
    slug: "career-counselor",
    description:
      "Explore the Career Counselor career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Active Listening",
      "Career Information",
      "Assessment Literacy",
      "Communication",
      "Ethics",
    ],
    eligibility: [
      "Relevant counseling/career guidance training; follow applicable professional standards",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Career exploration worksheet", "Guidance session plan"],
  },
  {
    categorySlug: "education",
    name: "School Administrator",
    careerId: "school-administrator",
    slug: "school-administrator",
    description:
      "Explore the School Administrator career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Leadership",
      "Planning",
      "Communication",
      "Record Management",
      "Policy",
    ],
    eligibility: [
      "Relevant education/administration experience and institutional requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["School improvement plan", "Operations checklist"],
  },
  {
    categorySlug: "education",
    name: "Corporate Trainer",
    careerId: "corporate-trainer",
    slug: "corporate-trainer",
    description:
      "Explore the Corporate Trainer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Facilitation",
      "Presentation",
      "Instructional Design",
      "Communication",
      "Feedback",
    ],
    eligibility: ["Subject expertise and training portfolio"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Workshop plan", "Training evaluation form"],
  },
  {
    categorySlug: "education",
    name: "Academic Researcher",
    careerId: "academic-researcher",
    slug: "academic-researcher",
    description:
      "Explore the Academic Researcher career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Research Methods",
      "Statistics",
      "Academic Writing",
      "Critical Thinking",
      "Presentation",
    ],
    eligibility: [
      "Relevant subject qualification; advanced roles may require postgraduate research",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Literature review", "Research poster"],
  },
  // business
  {
    categorySlug: "business",
    name: "Entrepreneur",
    careerId: "entrepreneur",
    slug: "entrepreneur",
    description:
      "Explore the Entrepreneur career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Problem Solving",
      "Market Research",
      "Business Planning",
      "Finance Basics",
      "Communication",
    ],
    eligibility: [
      "A validated problem and willingness to test a business idea",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Lean business plan", "Customer interview summary"],
  },
  {
    categorySlug: "business",
    name: "Business Analyst",
    careerId: "business-analyst",
    slug: "business-analyst",
    description:
      "Explore the Business Analyst career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Requirements Analysis",
      "Excel",
      "SQL",
      "Process Mapping",
      "Communication",
    ],
    eligibility: [
      "Relevant education or demonstrable analytical/business projects",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Requirements document", "Process improvement case"],
  },
  {
    categorySlug: "business",
    name: "Digital Marketing Specialist",
    careerId: "digital-marketing-specialist",
    slug: "digital-marketing-specialist",
    description:
      "Explore the Digital Marketing Specialist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "SEO",
      "Content Marketing",
      "Analytics",
      "Social Media",
      "Copywriting",
    ],
    eligibility: ["Portfolio or practical campaign experience"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["SEO audit", "Campaign performance report"],
  },
  {
    categorySlug: "business",
    name: "Sales Executive",
    careerId: "sales-executive",
    slug: "sales-executive",
    description:
      "Explore the Sales Executive career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Communication",
      "Negotiation",
      "Lead Generation",
      "CRM",
      "Product Knowledge",
    ],
    eligibility: [
      "Role-specific education or demonstrable sales and communication skills",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Sales pitch", "Lead tracking sheet"],
  },
  {
    categorySlug: "business",
    name: "Human Resources Executive",
    careerId: "human-resources-executive",
    slug: "human-resources-executive",
    description:
      "Explore the Human Resources Executive career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Recruitment",
      "Communication",
      "HR Operations",
      "Excel",
      "Confidentiality",
    ],
    eligibility: ["Relevant education or HR operations experience"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Interview scorecard", "Onboarding checklist"],
  },
  {
    categorySlug: "business",
    name: "Financial Analyst",
    careerId: "financial-analyst",
    slug: "financial-analyst",
    description:
      "Explore the Financial Analyst career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Excel",
      "Accounting",
      "Financial Modeling",
      "Research",
      "Data Analysis",
    ],
    eligibility: [
      "Finance/accounting education or equivalent analytical experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Financial model", "Company analysis report"],
  },
  {
    categorySlug: "business",
    name: "Accountant",
    careerId: "accountant",
    slug: "accountant",
    description:
      "Explore the Accountant career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Accounting",
      "Tally/ERP",
      "GST Basics",
      "Excel",
      "Reconciliation",
    ],
    eligibility: [
      "Relevant accounting education; statutory work may require professional credentials",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Ledger reconciliation", "Monthly financial statement exercise"],
  },
  {
    categorySlug: "business",
    name: "Operations Manager",
    careerId: "operations-manager",
    slug: "operations-manager",
    description:
      "Explore the Operations Manager career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Process Improvement",
      "Planning",
      "Team Coordination",
      "Data Analysis",
      "Communication",
    ],
    eligibility: ["Relevant operations experience or business qualification"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Process map", "Operations KPI dashboard"],
  },
  {
    categorySlug: "business",
    name: "Project Manager",
    careerId: "project-manager",
    slug: "project-manager",
    description:
      "Explore the Project Manager career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Planning",
      "Risk Management",
      "Agile",
      "Communication",
      "Stakeholder Management",
    ],
    eligibility: [
      "Demonstrable project coordination experience; certifications may help",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Project plan", "Risk register"],
  },
  {
    categorySlug: "business",
    name: "E-commerce Manager",
    careerId: "ecommerce-manager",
    slug: "ecommerce-manager",
    description:
      "Explore the E-commerce Manager career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "E-commerce Platforms",
      "Product Listing",
      "Digital Marketing",
      "Analytics",
      "Customer Service",
    ],
    eligibility: ["Practical e-commerce or digital operations experience"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Demo online storefront", "Product performance report"],
  },
  {
    categorySlug: "business",
    name: "Management Consultant",
    careerId: "management-consultant",
    slug: "management-consultant",
    description:
      "Explore the Management Consultant career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Structured Problem Solving",
      "Research",
      "Data Analysis",
      "Presentation",
      "Business Strategy",
    ],
    eligibility: [
      "Strong analytical and communication skills; relevant experience/education",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Market entry case", "Executive recommendation deck"],
  },
  // agriculture
  {
    categorySlug: "agriculture",
    name: "Agriculture Officer",
    careerId: "agriculture-officer",
    slug: "agriculture-officer",
    description:
      "Explore the Agriculture Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Agronomy",
      "Soil Science",
      "Crop Management",
      "Agricultural Economics",
      "Communication",
    ],
    eligibility: [
      "Relevant agriculture qualification and recruitment-specific eligibility",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Crop advisory note", "Soil health plan"],
  },
  {
    categorySlug: "agriculture",
    name: "Agronomist",
    careerId: "agronomist",
    slug: "agronomist",
    description:
      "Explore the Agronomist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Crop Science",
      "Soil Science",
      "Plant Nutrition",
      "Field Trials",
      "Data Analysis",
    ],
    eligibility: [
      "Agriculture/agronomy education or equivalent field experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Crop trial report", "Nutrient management plan"],
  },
  {
    categorySlug: "agriculture",
    name: "Horticulturist",
    careerId: "horticulturist",
    slug: "horticulturist",
    description:
      "Explore the Horticulturist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Plant Science",
      "Nursery Management",
      "Pruning",
      "Pest Management",
      "Irrigation",
    ],
    eligibility: [
      "Relevant horticulture/agriculture training or qualification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Kitchen garden plan", "Nursery production schedule"],
  },
  {
    categorySlug: "agriculture",
    name: "Agricultural Engineer",
    careerId: "agricultural-engineer",
    slug: "agricultural-engineer",
    description:
      "Explore the Agricultural Engineer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Engineering",
      "Farm Machinery",
      "Irrigation",
      "CAD",
      "Problem Solving",
    ],
    eligibility: ["Relevant agricultural/mechanical engineering qualification"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Farm equipment design brief", "Irrigation layout"],
  },
  {
    categorySlug: "agriculture",
    name: "Veterinary Doctor",
    careerId: "veterinary-doctor",
    slug: "veterinary-doctor",
    description:
      "Explore the Veterinary Doctor career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Animal Anatomy",
      "Animal Health",
      "Diagnosis",
      "Surgery Basics",
      "Communication",
    ],
    eligibility: [
      "Recognized veterinary degree and registration/licensing requirements",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Animal health awareness guide", "Clinical case reflection"],
  },
  {
    categorySlug: "agriculture",
    name: "Dairy Farm Manager",
    careerId: "dairy-farm-manager",
    slug: "dairy-farm-manager",
    description:
      "Explore the Dairy Farm Manager career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Animal Husbandry",
      "Dairy Operations",
      "Feed Management",
      "Hygiene",
      "Record Keeping",
    ],
    eligibility: [
      "Practical dairy experience or relevant animal husbandry training",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Herd record sheet", "Dairy hygiene plan"],
  },
  {
    categorySlug: "agriculture",
    name: "Agricultural Extension Officer",
    careerId: "agricultural-extension-officer",
    slug: "agricultural-extension-officer",
    description:
      "Explore the Agricultural Extension Officer career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Farmer Training",
      "Crop Practices",
      "Communication",
      "Local Knowledge",
      "Program Planning",
    ],
    eligibility: [
      "Relevant agriculture qualification and recruitment-specific criteria",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Farmer workshop plan", "Local crop advisory"],
  },
  {
    categorySlug: "agriculture",
    name: "Food Technologist",
    careerId: "food-technologist",
    slug: "food-technologist",
    description:
      "Explore the Food Technologist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Food Science",
      "Food Safety",
      "Quality Assurance",
      "Processing",
      "Documentation",
    ],
    eligibility: ["Relevant food technology/food science qualification"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Food safety checklist", "Product process flow"],
  },
  {
    categorySlug: "agriculture",
    name: "Agribusiness Manager",
    careerId: "agribusiness-manager",
    slug: "agribusiness-manager",
    description:
      "Explore the Agribusiness Manager career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Agricultural Markets",
      "Business Planning",
      "Supply Chain",
      "Finance",
      "Negotiation",
    ],
    eligibility: [
      "Agriculture/business education or relevant industry experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Farm business plan", "Market linkage analysis"],
  },
  {
    categorySlug: "agriculture",
    name: "Soil Scientist",
    careerId: "soil-scientist",
    slug: "soil-scientist",
    description:
      "Explore the Soil Scientist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Soil Chemistry",
      "Soil Biology",
      "Sampling",
      "Laboratory Methods",
      "Data Analysis",
    ],
    eligibility: [
      "Relevant soil science/agriculture/environmental science qualification",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Soil sampling protocol", "Soil test interpretation"],
  },
  {
    categorySlug: "agriculture",
    name: "Irrigation Specialist",
    careerId: "irrigation-specialist",
    slug: "irrigation-specialist",
    description:
      "Explore the Irrigation Specialist career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Water Management",
      "Irrigation Design",
      "Soil-Water Relations",
      "Sensors",
      "Field Assessment",
    ],
    eligibility: [
      "Relevant agriculture/civil engineering training or practical experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Drip irrigation layout", "Water-use assessment"],
  },
  // skilled-trades
  {
    categorySlug: "skilled-trades",
    name: "Electrician",
    careerId: "electrician",
    slug: "electrician",
    description:
      "Explore the Electrician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Electrical Fundamentals",
      "Wiring",
      "Circuit Testing",
      "Safety",
      "Troubleshooting",
    ],
    eligibility: [
      "Recognized vocational training/apprenticeship and required local authorization",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Training-board wiring project", "Electrical safety checklist"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Plumber",
    careerId: "plumber",
    slug: "plumber",
    description:
      "Explore the Plumber career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Pipe Fitting",
      "Water Systems",
      "Leak Detection",
      "Tools",
      "Safety",
    ],
    eligibility: [
      "Vocational training/apprenticeship and local licensing where required",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Water supply layout", "Leak diagnosis exercise"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Welder",
    careerId: "welder",
    slug: "welder",
    description:
      "Explore the Welder career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Welding Processes",
      "Blueprint Reading",
      "Material Knowledge",
      "Quality Checks",
      "Safety",
    ],
    eligibility: [
      "Recognized welding training and process-specific certification where required",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Practice weld inspection log", "Fabrication project"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Automotive Technician",
    careerId: "automotive-technician",
    slug: "automotive-technician",
    description:
      "Explore the Automotive Technician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Vehicle Systems",
      "Diagnostics",
      "Mechanical Repair",
      "Electrical Basics",
      "Safety",
    ],
    eligibility: ["Automotive vocational training or apprenticeship"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Vehicle inspection checklist", "Diagnostic case log"],
  },
  {
    categorySlug: "skilled-trades",
    name: "HVAC Technician",
    careerId: "hvac-technician",
    slug: "hvac-technician",
    description:
      "Explore the HVAC Technician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Refrigeration",
      "Air Conditioning",
      "Electrical Basics",
      "Diagnostics",
      "Safety",
    ],
    eligibility: [
      "Relevant HVAC vocational training and refrigerant handling credentials where required",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["HVAC maintenance checklist", "System troubleshooting report"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Carpenter",
    careerId: "carpenter",
    slug: "carpenter",
    description:
      "Explore the Carpenter career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Woodworking",
      "Measurement",
      "Joinery",
      "Blueprint Reading",
      "Tool Safety",
    ],
    eligibility: [
      "Vocational training/apprenticeship or demonstrable practical competence",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Small furniture project", "Cutting list and drawing"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Fitter / Mechanical Technician",
    careerId: "fitter-mechanical-technician",
    slug: "fitter-mechanical-technician",
    description:
      "Explore the Fitter / Mechanical Technician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Mechanical Drawing",
      "Measurement",
      "Fitting",
      "Machine Tools",
      "Safety",
    ],
    eligibility: [
      "Recognized fitter/mechanical vocational qualification or apprenticeship",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Precision fitting exercise", "Machine maintenance checklist"],
  },
  {
    categorySlug: "skilled-trades",
    name: "CNC Machine Operator",
    careerId: "cnc-machine-operator",
    slug: "cnc-machine-operator",
    description:
      "Explore the CNC Machine Operator career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "CNC Operation",
      "G-code Basics",
      "Measurement",
      "CAD/CAM Basics",
      "Quality Control",
    ],
    eligibility: ["Relevant machining/CNC vocational training"],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Part program simulation", "Dimensional inspection sheet"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Solar PV Technician",
    careerId: "solar-pv-technician",
    slug: "solar-pv-technician",
    description:
      "Explore the Solar PV Technician career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Solar PV Basics",
      "Electrical Safety",
      "Panel Installation",
      "Testing",
      "Maintenance",
    ],
    eligibility: [
      "Relevant electrical/solar vocational training and required authorization",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: [
      "Small solar system design",
      "Installation inspection checklist",
    ],
  },
  {
    categorySlug: "skilled-trades",
    name: "Mason",
    careerId: "mason",
    slug: "mason",
    description:
      "Explore the Mason career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Masonry",
      "Material Mixing",
      "Measurement",
      "Construction Drawings",
      "Site Safety",
    ],
    eligibility: [
      "Vocational training/apprenticeship or supervised site experience",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Small masonry practice project", "Material estimation sheet"],
  },
  {
    categorySlug: "skilled-trades",
    name: "Industrial Machine Operator",
    careerId: "industrial-machine-operator",
    slug: "industrial-machine-operator",
    description:
      "Explore the Industrial Machine Operator career path, understand its core capabilities, and build practical experience through guided learning and projects.",
    skills: [
      "Machine Operation",
      "Process Control",
      "Measurement",
      "Preventive Maintenance",
      "Safety",
    ],
    eligibility: [
      "Role-specific industrial training and supervised practical competency",
    ],
    averageSalary:
      "Varies by country, location, experience, qualification, and employer.",
    growthRate:
      "Depends on specialization, experience, and regional opportunities.",
    demand: "Varies by region and sector; verify current local opportunities.",
    projects: ["Machine setup checklist", "Production quality log"],
  },
];

function buildRoadmap(career) {
  const coreTopics = career.skills.slice(0, 6);
  return [
    {
      phase: 1,
      title: "Foundations",
      duration: "4–6 weeks",
      topics: coreTopics.slice(0, 3),
      projects: ["Build a fundamentals practice portfolio"],
      interviewTopics: coreTopics.slice(0, 3),
    },
    {
      phase: 2,
      title: "Applied Skills",
      duration: "6–8 weeks",
      topics: coreTopics.slice(3).length ? coreTopics.slice(3) : coreTopics,
      projects: career.projects,
      interviewTopics: coreTopics,
    },
    {
      phase: 3,
      title: "Portfolio and Career Readiness",
      duration: "4–6 weeks",
      topics: [
        "Portfolio development",
        "Communication",
        "Problem solving",
        "Role-specific preparation",
      ],
      projects: ["Document and present your strongest project"],
      interviewTopics: [
        "Core concepts",
        "Practical scenarios",
        "Project explanation",
      ],
    },
  ];
}

async function seedCareers() {
  if (!process.env.MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is missing. Add it to server/.env before running the seeder.",
    );
  }

  await connectDB();
  console.log("\n🌱 Starting safe Career Seeder...");
  console.log("Mode: insert missing records only (no deletes, no overwrites).");

  const categoryBySlug = new Map();
  let categoriesInserted = 0;
  for (const categoryData of categorySeed) {
    const existing = await CareerCategory.findOne({ slug: categoryData.slug });
    if (existing) {
      categoryBySlug.set(categoryData.slug, existing);
      continue;
    }
    // Also avoid colliding with the unique category name index.
    const nameConflict = await CareerCategory.findOne({
      name: categoryData.name,
    });
    if (nameConflict) {
      throw new Error(
        `Category name "${categoryData.name}" already exists with a different slug. Resolve it manually; no data was changed.`,
      );
    }
    const created = await CareerCategory.create(categoryData);
    categoryBySlug.set(categoryData.slug, created);
    categoriesInserted += 1;
  }

  let careersInserted = 0;
  let careersSkipped = 0;
  for (const row of careerRows) {
    const category = categoryBySlug.get(row.categorySlug);
    if (!category)
      throw new Error(
        `Missing category for career "${row.name}": ${row.categorySlug}`,
      );

    const existing = await Career.findOne({
      $or: [{ slug: row.slug }, { careerId: row.careerId }],
    });
    if (existing) {
      careersSkipped += 1;
      if (existing.slug !== row.slug || existing.careerId !== row.careerId) {
        console.warn(
          `⚠️ Skipped possible identifier conflict for "${row.name}". Existing record was not modified.`,
        );
      }
      continue;
    }

    const { categorySlug, projects, ...careerData } = row;
    await Career.create({
      ...careerData,
      category: category._id,
      roadmap: buildRoadmap(row),
      assessmentTemplate: `Assess foundational knowledge, practical problem solving, communication, and readiness for the ${row.name} role.`,
      aiPrompt: `Give learning guidance for the ${row.name} career using the learner profile, current skills, interests, and this career roadmap. Do not invent qualifications or guarantee employment.`,
      tags: [
        ...new Set([
          category.slug,
          ...row.skills.map((skill) =>
            skill.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          ),
          row.slug,
        ]),
      ],
      isActive: true,
    });
    careersInserted += 1;
  }

  const [totalCategories, totalCareers, activeCareers] = await Promise.all([
    CareerCategory.countDocuments({}),
    Career.countDocuments({}),
    Career.countDocuments({ isActive: true }),
  ]);

  console.log("\n✅ Career seeding completed.");
  console.log(`Categories inserted: ${categoriesInserted}`);
  console.log(`Careers inserted: ${careersInserted}`);
  console.log(`Careers skipped (already exist): ${careersSkipped}`);
  console.log(
    `Career records in database: ${totalCareers} (${activeCareers} active)`,
  );
  console.log(`Category records in database: ${totalCategories}`);
  console.log("\nRun node scripts/checkCareerData.js to verify your database.");
}

seedCareers()
  .catch((error) => {
    console.error("\n❌ Career seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close().catch(() => {});
  });
