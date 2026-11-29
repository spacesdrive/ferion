// the one source of the resume: the page, the PDF and every download are built from this
const resume = {
  name: 'Ujjwal Kumar Rai',
  title: 'Backend Engineer, AI Security and Growth',
  location: 'Bengaluru, India',
  links: [
    { label: 'tech.ujjwal.fyi', url: 'https://tech.ujjwal.fyi' },
    { label: 'github.com/spacesdrive', url: 'https://github.com/spacesdrive' },
    { label: 'linkedin.com/in/u-k-r', url: 'https://www.linkedin.com/in/u-k-r/' },
  ],

  summary:
    'Backend engineer and co-founder of Aevrin, where I build the backend, AI red-teaming pipeline and deployment systems for an AI security platform. Product Management Intern at Spotlit. At Runable, my Python automation pipelines helped reach 90M+ views in 4 to 5 months. Studying Data Science and Applications at IIT Madras.',

  experience: [
    {
      role: 'Product Management Intern',
      company: 'Spotlit',
      url: 'https://www.usespotlit.ai/',
      location: 'Remote',
      start: 'Nov 2026',
      end: 'Present',
      bullets: [
        "Build systems that take manual work out of the team's day, so the same effort turns into more output and faster growth.",
        'Manage and design the product end to end, from user flows to the interface, and improve it based on how people use it.',
        'Build scalable systems that hold up as usage grows and help growth compound across channels.',
      ],
    },
    {
      role: 'Co-Founder, R&D and Head of Growth',
      company: 'Aevrin',
      url: 'https://aevrin.ai/',
      location: 'Bengaluru',
      start: 'Mar 2026',
      end: 'Present',
      context: 'The security layer for AI-native software: Varq for building with AI, Vyra for the AI you ship.',
      bullets: [
        'Own the backend end to end: REST APIs, PostgreSQL and MongoDB data models, and production deployment on AWS.',
        "Built Vyra's AI red-teaming pipeline, from LLM integration to the automated adversarial tests that run on the modelWrecker engine.",
        'Co-built Aegis AI, the first version of the platform, which tests chatbots for prompt injection, jailbreaks, data leaks and harmful outputs.',
        'Set up CI/CD and deployment automation with GitHub Actions and Docker for both products.',
      ],
    },
    {
      role: 'GTM Intern',
      company: 'Runable',
      url: 'https://runable.com',
      location: 'Bengaluru',
      start: 'Sep 2025',
      end: 'Aug 2026',
      bullets: [
        "Built Python automation scripts and pipelines that took recurring workflows off the team's hands.",
        'Designed and ran automated brand marketing and digital presence pipelines that helped reach 90M+ views across platforms in 4 to 5 months.',
      ],
    },
  ],

  projects: [
    {
      name: 'modelWrecker',
      kind: 'AI red-teaming engine',
      url: 'https://vyra.aevrin.ai',
      bullets: [
        "Built an engine that red teams chatbots, LLM APIs, agents, RAG pipelines and MCP tools on the user's own machine.",
        'Mapped every finding to the OWASP LLM Top 10, the OWASP MCP Top 10 and MITRE ATLAS, with proof that can be replayed.',
      ],
    },
    {
      name: 'Luxe',
      kind: 'AI e-commerce store',
      url: 'https://luxe.spacesdrive.cc',
      bullets: [
        'Built the Express and MongoDB API with JWT auth on Redis, Stripe checkout and Cloudinary image uploads.',
        'Added an AI shopping assistant that streams Llama 3.3 answers over SSE and finds products with Pinecone search.',
      ],
    },
    {
      name: 'KineTube',
      kind: 'Offline desktop downloader',
      url: 'https://kinetube.ujjwal.fyi',
      bullets: [
        'Built an Electron app with a local Express server that saves YouTube video up to 4K and Instagram posts and Reels.',
        'Added on-device whisper.cpp transcription in 12 languages, live SSE progress, pause and resume, and batch downloads.',
      ],
    },
    {
      name: 'Twiligent',
      kind: 'Self-hosted social analytics dashboard',
      url: 'https://twiligent.ujjwal.fyi',
      bullets: [
        'Built a dashboard that puts YouTube and Instagram analytics in one place, on Hono, Cloudflare Workers and Supabase.',
        'Added Instagram publishing, scheduled posts and keyword-triggered comment replies, sent by a Worker every minute.',
      ],
    },
  ],

  skills: [
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'Hono', 'Spring Boot', 'REST APIs', 'JWT authentication'] },
    { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Pinecone'] },
    { group: 'DevOps', items: ['AWS', 'Cloudflare Workers', 'Docker', 'GitHub Actions', 'CI/CD', 'Linux', 'Shell scripting'] },
    { group: 'AI', items: ['LLM integration', 'RAG pipelines', 'Vector search', 'AI red teaming', 'Whisper'] },
    { group: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'Electron'] },
  ],

  achievements: [
    {
      title: 'Special Mention',
      event: 'Monad Blitz, Bangalore',
      year: '2026',
      detail: 'Built AgentShield, ERC-8004 style safety checks for AI agents.',
    },
    {
      title: '2nd Place',
      event: 'LaunchPad, Bangalore',
      year: '2026',
      detail: 'Pitched Aegis AI to investors and judges.',
    },
    {
      title: '3rd Place',
      event: 'Campus Fund Hackathon',
      year: '2025',
      detail: 'Built the MVP of Aegis AI.',
    },
    {
      title: '2nd Place',
      event: 'Auraverse 2.0, Bangalore',
      year: '2025',
      detail: 'Built a deepfake detection pipeline with custom model training.',
    },
  ],

  education: [
    { degree: 'B.S. in Data Science and Applications', school: 'IIT Madras', end: 'Expected 2029' },
    { degree: 'Computer Science and Engineering', school: 'Scaler School of Technology', end: 'Expected 2029' },
  ],

  leadership: [{ role: 'Core Member, Marketing Team', org: 'Ascent Tech Fest, Scaler School of Technology' }],
};

export default resume;
