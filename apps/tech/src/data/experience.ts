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
      "Build systems that remove manual work from the team's day, so the same effort turns into more output and faster growth",
      'Manage and design the product end to end, from user flows to the interface, and improve the experience based on how people use it',
      'Build scalable systems that hold up as usage grows and help growth compound across channels',
    ],
  },
  {
    company: 'Aevrin',
    role: 'Co-Founder, R&D and Head of Growth',
    start: '2026-02',
    end: null,
    url: 'https://aevrin.ai/',
    logo: 'https://aevrin.ai/apple-touch-icon.png',
    highlights: [
      'Co-founded Aevrin, the security layer for AI-native software, with two products in early access: Varq for how teams build with AI, and Vyra for the AI they ship',
      'Vyra red-teams chatbots, LLM APIs, agents, RAG pipelines and MCP-connected tools on the modelWrecker engine, running on your own machine with your own model keys and mapping every replayable finding to the OWASP LLM Top 10, the OWASP MCP Top 10 and MITRE ATLAS',
      'Varq checks AI coding agents like Claude Code, Codex and Cursor: what they can reach, the MCP servers and skills they use, and the code and pull requests they produce',
      'Lead R&D across the backend, the AI red-teaming pipeline, and the CI/CD and deployment systems that ship both products',
    ],
  },
  {
    company: 'Runable',
    role: 'Growth Intern',
    start: '2025-09',
    end: '2026-08',
    url: 'https://runable.com',
    logo: 'https://avatars.githubusercontent.com/u/203658765?s=280&v=4',
    highlights: [
      "Built Python based automation scripts and pipelines that automate recurring workflows, removing manual effort from the team's operations",
      'Designed and ran automated brand marketing and digital presence pipelines that contributed to 90M+ views across 4 to 5 months',
    ],
  },
];

export default experience;
