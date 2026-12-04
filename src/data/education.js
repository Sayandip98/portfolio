export const journeyFilters = [
  { id: "all", label: "All Milestones" },
  { id: "education", label: "Academic Education" },
  { id: "milestones", label: "Technical Milestones" }
];

export const journeyItems = [
  {
    type: "Academic Degree",
    category: "education",
    period: "2022 — Present",
    title: "Bachelor of Technology in Computer Science & Engineering",
    institution: "University Engineering Institute",
    status: "In Progress",
    description:
      "Focused on core computational theory, system architecture, data structures, and modern web technologies.",
    highlights: [
      "Core Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems (DBMS), Computer Networks, OOP.",
      "Specialized Focus: Modern Web Architecture & Scalable Systems, Full-Stack Applications.",
      "Hands-on Labs: Laboratory implementations in C++, Java, Python, and SQL."
    ],
    tags: ["B.Tech CSE", "Data Structures", "Algorithms", "System Architecture"]
  },
  {
    type: "Engineering Milestone",
    category: "milestones",
    period: "Ongoing Mastery",
    title: "Full-Stack Web Architecture Specialization",
    institution: null,
    status: "Completed",
    description:
      "Mastered building production-grade full-stack web applications with React, Node.js, Express, MongoDB, and modern asynchronous workflows.",
    highlights: null,
    tags: ["React.js", "Node.js", "Express", "REST APIs", "Modern CSS"]
  },
  {
    type: "Core Competency",
    category: "milestones",
    period: "Continuous Practice",
    title: "Algorithmic Problem Solving & Data Structures",
    institution: null,
    status: "Continuous",
    description:
      "Regular practice solving algorithmic challenges in C++ and Java, honing computational efficiency, space/time complexity, and clean code principles.",
    highlights: null,
    tags: ["C++", "Java", "DSA", "Problem Solving"]
  },
  {
    type: "Higher Secondary",
    category: "education",
    period: "2020 — 2022",
    title: "Higher Secondary Education (Pure Science)",
    institution: "Higher Secondary Council",
    status: "Completed",
    description:
      "Rigorous academic grounding in Pure Mathematics, Physics, Chemistry, and early computer science fundamentals.",
    highlights: [
      "Strong analytical problem-solving foundation in Advanced Mathematics and Physics.",
      "Early programming fundamentals and procedural code structure."
    ],
    tags: ["Mathematics", "Physics", "Computer Science", "Chemistry"]
  }
];
