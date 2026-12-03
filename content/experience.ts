/** Experience, leadership, learning and education. */
import type { Sourced } from "./types.ts";
import { profiles } from "./site.ts";

const CLARIFICATIONS = "Owner's confirmed brief";

export interface Internship extends Sourced {
  id: string;
  org: string;
  role: string;
  period: string;
  periodShort: string;
  summary: string;
  entry: { no: string; href: string };
}

export const internships: Internship[] = [
  {
    id: "toeho",
    org: "TOEHO AI Technology Pvt. Ltd.",
    role: "AI-Powered Data Insights Intern",
    period: "10 August – 10 November 2026",
    periodShort: "Aug–Nov 2026",
    summary:
      "A two-member, multi-platform social-media analytics project: data collection, multilingual text preparation, NLP and sentiment analysis, topic modelling, transformer-model benchmarking and a research dashboard. I collected the data from YouTube, Instagram and X.",
    entry: { no: "02", href: "/work/toeho-social-media-research" },
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §4; internship record`,
  },
  {
    id: "apsi",
    org: "APSI Technologies Pvt. Ltd.",
    role: "Intern, Python-Based Data Analytics & Predictive Modeling",
    period: "25 May – 29 June 2026",
    periodShort: "May–Jun 2026",
    summary:
      "Credit-risk analysis and machine-learning modelling on a sample Kaggle loan dataset, alongside an exploratory e-commerce analysis.",
    entry: { no: "03", href: "/work/apsi-analytics" },
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §5; internship record`,
  },
];

export const veritas = {
  id: "veritas",
  name: "Veritas: The SNUC Podcast",
  roles: "Co-founder, Club Head & Host",
  since: "March 2026",
  sinceShort: "Mar 2026–",
  teamSize: 24,
  coFounder: "Siddhi Jain",
  coClubHead: "Garima V Jain",
  responsibilities: [
    "Assigning tasks and managing the team",
    "Reaching out to prospective guests and contributors",
    "Leading the team through content creation and episode uploads",
    "Hosting the podcast",
  ],
  pillars: [
    "A source of information and a medium of communication",
    "Connecting like-minded minds",
    "Exploring the unexplored sides of people",
  ],
  link: profiles.veritas,
  status: "user-confirmed",
  source: `${CLARIFICATIONS} §6`,
} as const;

export const schoolLeadership = {
  id: "spl",
  role: "School Pupil Leader",
  // Spelling confirmed by the user on 3 Dec 2026 (matches the school's website domain).
  school: "Stansford International Higher Secondary School, Puducherry",
  detail: "Elected with 738 votes · Grade 12",
  year: "2024",
  status: "user-confirmed",
  source: `${CLARIFICATIONS} §8; school name confirmed by the user on 3 Dec 2026`,
} as const;

export const credential = {
  id: "learning",
  title: "Supervised Machine Learning: Regression and Classification",
  issuer: "DeepLearning.AI",
  platform: "Coursera",
  link: profiles.coursera,
  status: "user-confirmed",
  source: `${CLARIFICATIONS} §11; course title confirmed by the user on 2 Dec 2026`,
} as const;
