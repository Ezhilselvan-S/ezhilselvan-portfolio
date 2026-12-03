/**
 * Homepage and About copy that is not an entry, experience or essay.
 * Factual first-person statements only. Personal motivations and reflections are
 * published only in the owner's own approved wording.
 */
export const intro = {
  heading: "Economics, with Data Science as a minor",
  // Education facts are rendered from site.education; this is the surrounding copy.
  paragraphs: [
    "My projects so far cover wellbeing research, multilingual social-media analysis and credit-risk modelling, drawing on economics, data science, business, philosophy and human behaviour. Each one starts from a question and is broken into phases (collect, clean, analyse, interpret), with its limits stated alongside its findings.",
    "Outside coursework I co-founded and host Veritas: The SNUC Podcast, write essays on Substack and Medium, and run ezhil.talks on Instagram.",
  ],
  status: "user-confirmed",
  source: "Owner's confirmed brief §1–§10 (factual summary)",
} as const;

export const method = {
  heading: "How I work through a question",
  steps: [
    {
      title: "Start with a real problem",
      text: "Life satisfaction, borrowing, shopping, public discussion: questions people actually face.",
    },
    {
      title: "Connect relevant disciplines",
      text: "Economics, data science, philosophy and behaviour, depending on what the question needs.",
    },
    {
      title: "Break the investigation into phases",
      text: "Collect, clean, analyse, interpret, so each step can be checked on its own.",
    },
    {
      title: "Interpret carefully and state the limits",
      text: "Associations are not causes; sentiment is not stance.",
    },
  ],
  status: "source-supported",
  source: "Structure of entries Nº 01–03",
} as const;

export const questions = {
  heading: "Questions I'm carrying",
  items: [
    { text: "What do philosophy and wellbeing data each say about a good life?", ref: "Nº 01", href: "/work/the-good-life-project" },
    { text: "How reliably can automated methods read mixed-language social media?", ref: "Nº 02", href: "/work/toeho-social-media-research" },
    { text: "What distinguishes approved from rejected loan applications?", ref: "Nº 03", href: "/work/apsi-analytics" },
    { text: "Why do small, consistent habits add up over time?", ref: "Essays", href: "/writing" },
  ],
  status: "source-supported",
  source: "Questions taken from entries Nº 01–03 and the two published essays",
} as const;

export const about = {
  paragraphs: [
    "I'm an undergraduate at Shiv Nadar University Chennai, studying Economics with Data Science as a minor. My work so far covers wellbeing research, multilingual social-media analysis and credit-risk modelling, drawing on economics, data science, business, philosophy, neuroscience and human behaviour.",
    "The projects follow a similar pattern: a question about people, more than one field brought to bear on it, work organised into phases, and an explicit note on what the evidence cannot show.",
  ],
  interests: [
    { title: "Economics", text: "Wellbeing and lending questions, in Nº 01 and Nº 03." },
    { title: "Data Science", text: "My minor; text analysis, NLP and machine learning in Nº 01–03." },
    { title: "Business & markets", text: "Credit decisions and online shopping funnels in Nº 03." },
    { title: "Philosophy", text: "Stoic, Aristotelian and Nietzschean texts in Nº 01, and in my essays." },
    { title: "Neuroscience & behaviour", text: "Habits and long-term growth, explored through ezhil.talks." },
  ],
  status: "user-confirmed",
  source: "Owner's confirmed brief §1, §2, §9 (factual summary)",
} as const;
