import spotlitLogo from '@/assets/experience/spotlit.svg';

export interface Experience {
  company: string;
  role: string;
  // "YYYY-MM"; a null end means the role is current
  start: string;
  end: string | null;
  url: string;
  logo: string;
  highlights: string[];
}

const experience: Experience[] = [
  {
    company: 'Spotlit',
    role: 'Product Management Intern',
    start: '2026-11',
    end: null,
    url: 'https://www.usespotlit.ai/',
    logo: spotlitLogo,
    highlights: [
      'Build systems that take manual work off the team, so the same effort gets more done',
      'Manage and design the product end to end, from user flows to the interface, and improve it from how people use it',
      'Build systems that hold up as usage grows and help growth add up across channels',
    ],
  },
  {
    company: 'Aevrin',
    role: 'Co-Founder, R&D and Head of Growth',
    start: '2026-03',
    end: null,
    url: 'https://aevrin.ai/',
    logo: 'https://aevrin.ai/apple-touch-icon.png',
    highlights: [
      'Co-founded Aevrin, a security layer for AI-native software, with two products in early access: Varq for teams building with AI, and Vyra for the AI they ship',
      'Vyra red teams chatbots, LLM APIs, agents, RAG pipelines and MCP-connected tools on the modelWrecker engine. It runs on your own machine with your own model keys, and maps every finding to the OWASP LLM Top 10, the OWASP MCP Top 10 and MITRE ATLAS',
      'Varq checks AI coding agents like Claude Code, Codex and Cursor: what they can reach, the MCP servers and skills they use, and the code and pull requests they write',
      'Lead R&D across the backend, the red-teaming pipeline and the CI/CD that ships both products',
    ],
  },
  {
    company: 'Runable',
    role: 'GTM Intern',
    start: '2025-09',
    end: '2026-08',
    url: 'https://runable.com',
    logo: 'https://avatars.githubusercontent.com/u/203658765?s=280&v=4',
    highlights: [
      "Built Python scripts and pipelines that took recurring work off the team's hands",
      'Designed and ran automated brand marketing pipelines that helped reach 90M+ views in 4 to 5 months',
    ],
  },
];

export default experience;
