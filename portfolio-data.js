const PORTFOLIO_DATA = {
  profile: {
    name: "Priyanshu",
    title: "Automation & Software Engineer",
    subtitle: "S-Class Systems Architect | SCADA & AI Systems",
    location: "New Delhi, India",
    bio: "Hi, myself Priyanshu. Software and Automation Engineer in learning. Focused on systems, backend infrastructure, and local-first AI agent architectures. I specialize in building modular, secure, and high-performance applications, bridging the gap between physical hardware logging and intelligent cloud systems.",
    tagline: "welcome to my corner of the internet :)",
    kingQuote: "They say the 'King Engine' is the sound of the strongest hero. In reality, it's just my heart beating in pure panic while I debug in production. ...But I still play to win."
  },
  experience: [
    {
      company: "UPPTCL (Uttar Pradesh Power Transmission Corporation Limited)",
      role: "Automation Intern",
      location: "Uttar Pradesh, India",
      period: "Jul 2024",
      skills: ["SCADA Systems", "Hardware PC Integration", "Real-Time Logging", "Fault Detection Workflows"],
      highlights: [
        "Analyzed integration of high-voltage hardware with centralized PC control systems.",
        "Documented hardware-to-software data pipelines and real-time logging for grid monitoring.",
        "Studied SCADA architectures for remote sensor data aggregation and server processing.",
        "Traced automated fault detection workflows from physical grid anomalies to digital logs."
      ]
    }
  ],
  projects: [
    {
      title: "Gym Assistant",
      tagline: "AI Fitness voice onboarding & workout mapping",
      description: "An AI fitness platform that transforms natural voice and chat conversations into structured workout and diet schedules.",
      technologies: ["Next.js", "React", "Convex DB", "Gemini 2.0", "Clerk", "Vapi AI"],
      demo: "https://gym-assistant.dev",
      repo: "https://github.com/prajexec/gym-assistant"
    },
    {
      title: "Multi-Tenant CRM Platform",
      tagline: "Secure, enterprise-ready client relationship management SaaS",
      description: "Developed a full-stack SaaS CRM platform designed with secure multi-tenant capabilities, allowing organizations to manage clients independently.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Zustand", "Recharts", "JWT"],
      demo: "https://crm-platform.dev",
      repo: "https://github.com/prajexec/crm-platform"
    },
    {
      title: "Streamify",
      tagline: "Real-time communication & matchmaking network",
      description: "A MERN-stack web application combining instant messaging, video calling, and interactive matchmaking based on user languages.",
      technologies: ["MongoDB", "Express", "React", "Node.js", "WebRTC", "GetStream"],
      demo: "https://streamify.dev",
      repo: "https://github.com/prajexec/streamify"
    }
  ],
  skills: {
    languages: ["JavaScript", "C#", "C++", "SQL"],
    frontend: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Bootstrap", "Zustand", "Recharts"],
    backend: ["Node.js", "Express"],
    database: ["MongoDB", "SQL Server", "SQLite", "Mongoose"],
    tools: ["Git", "Docker", "Postman", "JWT", "Cloudinary", "Inngest"]
  },
  education: [
    {
      institution: "University School of Automation & Robotics (USAR), GGSIPU",
      degree: "Bachelor of Technology - Automation and Robotics",
      period: "Nov 2022 – Jul 2026",
      score: "CGPA: 7.31 / 10"
    }
  ],
  achievements: [
    {
      title: "Hackathons",
      details: "National Level Finalist – Smart India Hackathon (SIH) 2024 & 2025"
    },
    {
      title: "Awards",
      details: "University Finalist – Student of the Year"
    },
    {
      title: "Certifications",
      details: "Artificial Intelligence Fundamentals, Project Management Fundamentals"
    },
    {
      title: "Publications",
      details: "Co-Author – AI-based Precision Farming using Machine Learning (Zenodo)"
    }
  ]
};

// Export for testing compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
