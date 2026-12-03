/**
 * Journal entries (case studies) and the extra homepage index row for Veritas.
 * Long-form copy for each entry lives in content/work/<slug>.mdx.
 */
import type { Entry, IndexExtra } from "./types.ts";

const CLARIFICATIONS = "Owner's confirmed brief";

export const entries: Entry[] = [
  {
    no: "01",
    slug: "the-good-life-project",
    title: "The Good Life Project",
    question: "What can classical philosophy and contemporary wellbeing data each tell us about a good life?",
    summary:
      "I framed the question, designed a phased research pipeline (executed with support from the AI tool Antigravity) and built three Tableau dashboards to explore the results.",
    fields: ["Philosophy", "Economics", "Data"],
    ownership: "Individual research",
    role: "Researcher (individual project)",
    team: "Individual",
    period: "October 2026",
    periodShort: "Oct 2026",
    context: "Flagship project for the Data Processing and Wrangling course, Shiv Nadar University Chennai",
    tools: ["Python", "Tableau"],
    sections: [
      { id: "question", label: "The question" },
      { id: "why", label: "Why the question matters" },
      { id: "approach", label: "The approach" },
      { id: "methods", label: "Methods & tools" },
      { id: "contribution", label: "What I did" },
      { id: "collaboration", label: "Collaboration & AI assistance" },
      { id: "findings", label: "Findings & limits" },
      { id: "takeaways", label: "Key takeaways" },
    ],
    related: [
      { label: "Education", href: "/experience#education" },
      { label: "Writing & ideas", href: "/writing" },
    ],
    links: [],
    seoDescription:
      "An individual research project comparing Stoic, Aristotelian and Nietzschean ideas about a good life with World Happiness Report data, with three Tableau dashboards.",
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §3; period confirmed by the owner`,
  },
  {
    no: "02",
    slug: "toeho-social-media-research",
    title: "Reading multilingual social media",
    question: "How reliably can automated methods interpret multilingual social-media discussion?",
    summary:
      "A two-member, multi-platform social-media analytics project at TOEHO AI Technology. I collected the data from YouTube, Instagram and X; my teammate collected the remaining platforms, and we shared the analysis, benchmarking and dashboard work.",
    fields: ["Data", "Language", "Society"],
    ownership: "Two-member team",
    role: "AI-Powered Data Insights Intern",
    team: "Two-member team",
    period: "10 August – 10 November 2026",
    periodShort: "Aug–Nov 2026",
    org: "TOEHO AI Technology Pvt. Ltd.",
    context: "Internship research project",
    tools: ["Python (Streamlit)", "NLP methods"],
    sections: [
      { id: "question", label: "The question" },
      { id: "why", label: "Why the question matters" },
      { id: "approach", label: "The approach" },
      { id: "methods", label: "Methods & tools" },
      { id: "contribution", label: "What I did" },
      { id: "collaboration", label: "Collaboration & AI assistance" },
      { id: "findings", label: "Outcome & limits" },
      { id: "learned", label: "What I learned" },
    ],
    related: [{ label: "TOEHO AI Technology internship", href: "/experience#toeho" }],
    links: [],
    seoDescription:
      "A two-member, multi-platform social-media analytics project at TOEHO AI Technology: multilingual text, sentiment and topic analysis, model benchmarking and a research dashboard.",
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §4; internship record`,
  },
  {
    no: "03",
    slug: "apsi-analytics",
    title: "Credit risk & e-commerce analytics",
    question: "What can sample business data show about loan decisions and online shopping?",
    summary:
      "At APSI, I analysed a sample Kaggle loan dataset in Python and built three machine-learning models; Random Forest performed best for this problem. The internship also included an exploratory e-commerce analysis.",
    fields: ["Finance", "Business", "Data"],
    ownership: "Internship · two workstreams",
    role: "Intern, Python-Based Data Analytics & Predictive Modeling",
    team: "Credit-risk workstream: individual",
    period: "25 May – 29 June 2026",
    periodShort: "May–Jun 2026",
    org: "APSI Technologies Pvt. Ltd.",
    context: "Internship · sample datasets from Kaggle",
    tools: ["Python", "Scikit-learn", "Google Colab"],
    sections: [
      { id: "question", label: "The question" },
      { id: "why", label: "Why the question matters" },
      { id: "approach", label: "The approach" },
      { id: "methods", label: "Methods & tools" },
      { id: "contribution", label: "What I did" },
      { id: "collaboration", label: "Collaboration & AI assistance" },
      { id: "findings", label: "Findings & limits" },
      { id: "learned", label: "What I learned" },
    ],
    related: [{ label: "APSI Technologies internship", href: "/experience#apsi" }],
    links: [],
    seoDescription:
      "Internship analytics on sample Kaggle data: credit-risk analysis with three Scikit-learn models (Random Forest performed best) and an exploratory e-commerce analysis.",
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §5; internship record; project reports`,
  },
];

export const indexExtras: IndexExtra[] = [
  {
    no: "04",
    title: "Veritas: The SNUC Podcast",
    fields: ["Communication", "Leadership"],
    ownership: "Co-founder, Club Head & Host",
    periodShort: "Since Mar 2026",
    href: "/experience#veritas",
    status: "user-confirmed",
    source: `${CLARIFICATIONS} §6`,
  },
];

export function getEntry(slug: string): Entry | undefined {
  return entries.find((e) => e.slug === slug);
}

export function getAdjacent(slug: string): { prev?: Entry; next?: Entry } {
  const i = entries.findIndex((e) => e.slug === slug);
  return { prev: i > 0 ? entries[i - 1] : undefined, next: i >= 0 ? entries[i + 1] : undefined };
}
