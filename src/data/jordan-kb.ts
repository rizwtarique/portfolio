export interface JordanEntry {
  keywords: readonly string[];
  response: string;
}

export const JORDAN_KB: readonly JordanEntry[] = [
  {
    keywords: ["who is tarique", "about tarique", "tarique rizwan", "who are you"],
    response: "**Tarique Rizwan** is an AI-focused product builder based in New Delhi, India. He builds practical intelligent systems with a focus on security, automation, and polished user experiences.\n\nHe is currently pursuing **B.Tech Computer Science Engineering at Jamia Hamdard University**, with expected graduation in **2029**.",
  },
  {
    keywords: ["education", "study", "college", "university", "jamia"],
    response: "Tarique's education timeline:\n\n- **2022:** Matriculation, Jamia Millia Islamia\n- **2024:** Intermediate, Jamia Millia Islamia\n- **Current:** B.Tech Computer Science Engineering, Jamia Hamdard University\n- **Expected Graduation:** 2029",
  },
  {
    keywords: ["veil", "veil project", "ai security", "security layer"],
    response: "**VEIL** is an enterprise AI security layer that protects sensitive data before it reaches external AI systems.\n\nIt focuses on:\n\n- Detecting sensitive information\n- Sanitizing prompts and payloads\n- Reducing PII/PHI leakage risk\n- Helping teams adopt AI more safely\n\nGitHub: https://github.com/rizwtarique/VEIL\nLive Demo: https://veil-ygs8.vercel.app/",
  },
  {
    keywords: ["aegis", "aegis project", "financial", "finance"],
    response: "**AEGIS** is an AI-powered financial advisor designed around conversational guidance and clearer financial insights.\n\nIt aims to make finance feel more approachable through:\n\n- Natural-language guidance\n- Context-aware responses\n- Actionable financial summaries\n- A modern AI-first interface\n\nGitHub: https://github.com/rizwtarique/aegis\nLive Demo: https://aegis-ten-fawn.vercel.app/",
  },
  {
    keywords: ["technologies", "tech stack", "tools", "skills", "use"],
    response: "Tarique works across a modern AI product stack:\n\n- **Frontend:** Next.js, React, TypeScript, Tailwind CSS\n- **Backend/data:** Supabase, PostgreSQL, API integrations\n- **AI:** LLM workflows, prompt systems, agentic patterns, Gemini/OpenAI-style interfaces\n- **Product:** rapid prototyping, UX polish, deployment, and iteration",
  },
  {
    keywords: ["achievement", "award", "winner", "ambassador", "hackathon", "technozova"],
    response: "Tarique's corrected 2026 achievements:\n\n- **Google Gemini Student Ambassador**\n- **IronLabs x AI Collective Hackathon Winner**\n- **Technozova Cryptography Winner**",
  },
  {
    keywords: ["available", "work", "hire", "internship", "freelance", "collaboration"],
    response: "Yes. Tarique is currently **open to internships, freelance work, and collaborations**.\n\nBest next step: send a short project brief through the contact form or reach out directly on LinkedIn/email.",
  },
  {
    keywords: ["contact", "email", "phone", "linkedin", "github", "instagram", "twitter", "x", "discord"],
    response: "You can contact Tarique here:\n\n- **Email:** rizwtarique4@gmail.com\n- **Phone:** 7990097502\n- **LinkedIn:** https://www.linkedin.com/in/tarique-rizwan-a5a721387/\n- **GitHub:** https://github.com/rizwtarique\n- **Instagram:** https://www.instagram.com/rizw_tariq/\n- **X / Twitter:** https://x.com/rizw_tarique\n- **Discord:** rizw_tariq",
  },
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    response: "Hey, I am **JORDAN**, Tarique's portfolio assistant. Ask me about his projects, skills, education, achievements, availability, or contact details.",
  },
];

export const SUGGESTED_QUESTIONS = [
  "Who is Tarique?",
  "Tell me about VEIL",
  "Tell me about AEGIS",
  "What technologies does Tarique use?",
  "Is Tarique available for work?",
  "How can I contact Tarique?",
  "What achievements has Tarique earned?",
] as const;

export function getJordanResponse(input: string, history: readonly { role: string; content: string }[] = []) {
  const lowerText = input.toLowerCase();
  const contextualText = `${history.slice(-4).map((message) => message.content).join(" ")} ${lowerText}`.toLowerCase();

  const directMatch = JORDAN_KB.find((entry) => entry.keywords.some((keyword) => lowerText.includes(keyword)));
  const contextualMatch = JORDAN_KB.find((entry) => entry.keywords.some((keyword) => contextualText.includes(keyword)));

  return (
    directMatch?.response ??
    contextualMatch?.response ??
    "I can help with Tarique's **education, skills, projects, achievements, availability, and contact details**. Try asking: _Tell me about VEIL_, _What technologies does Tarique use?_, or _How can I contact Tarique?_"
  );
}
