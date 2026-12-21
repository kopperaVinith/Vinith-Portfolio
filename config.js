/**
 * ============================================================
 * PORTFOLIO CONFIGURATION FILE — VINITH KOPPERA
 * ============================================================
 * Stored locally in D:\portfolio\config.js only.
 * Populated directly from your uploaded resume.
 */
window.PORTFOLIO_CONFIG = {
  // ---- Basic Identity ----
  initials: "VK",
  name: "Vinith Koppera",
  greeting: "Hey, I'm",
  roles: [
    "Java Full Stack Developer",
    "Full Stack Developer",
    "React & Node.js Builder",
    "Software Engineer (Fresher)"
  ],
  location: "Hyderabad, India",
  availability: "Open to full-time Java & Full-Stack roles",
  tagline:
    "Full Stack Developer with a B.Tech in Computer Science and Engineering (CGPA 8.3/10) and a Diploma in Computer Engineering (CGPA 9.8/10), building reliable apps with Java, JavaScript, TypeScript, React.js, Node.js, SQL (MySQL), MongoDB, and AWS.",
  email: "vinithkoppera@gmail.com",
  phone: "+91 7416262852",
  resumeUrl: "",
  social: {
    github: "https://github.com/kopperaVinith/",
    linkedin: "https://www.linkedin.com/in/vinith-koppera-084290224/",
    twitter: "",
    website: ""
  },

  // ---- Hero Impact Stats (Grounded from resume) ----
  stats: [
    { value: "8.3/10", label: "B.Tech CSE CGPA" },
    { value: "9.8/10", label: "Diploma CE CGPA" },
    { value: "3", label: "Certifications Earned" },
    { value: "2025", label: "INNERVE Coordinator Award" }
  ],

  // ---- About Section ----
  about: {
    headline: "Java & full-stack developer building structured, database-backed web apps.",
    paragraphs: [
      "I'm a Full Stack Developer (Fresher) with strong fundamentals in front-end, back-end, and database integration. My background spans Java, Advanced Java, JavaScript, TypeScript, React.js, Node.js, RESTful APIs, SQL (MySQL), MongoDB, Git, and AWS.",
      "I also bring foundational knowledge of Data Structures and Algorithms (DSA) and manual testing, plus recognized leadership from coordinating INNERVE: The Realm of Technology in April 2025."
    ],
    quickFacts: [
      { label: "Location", value: "Hyderabad, India" },
      { label: "Education", value: "B.Tech CSE (8.3) • Diploma (9.8)" },
      { label: "Core Stack", value: "Java, React, Node.js, MySQL" },
      { label: "Email", value: "vinithkoppera@gmail.com" }
    ]
  },

  // ---- What I Do (3 Pillars) ----
  services: [
    {
      icon: "server",
      title: "Java & Backend Engineering",
      description:
        "Building structured applications with Java, J2SE, Advanced Java, Node.js, RESTful APIs, and relational/document databases like MySQL and MongoDB."
    },
    {
      icon: "layers",
      title: "Frontend Web Development",
      description:
        "Creating organized, user-friendly, responsive interfaces using HTML, CSS, JavaScript, TypeScript, and React.js."
    },
    {
      icon: "sparkles",
      title: "Testing & Problem Solving",
      description:
        "Applying Data Structures & Algorithms, functional manual testing, test case design, and clear defect documentation to deliver dependable software."
    }
  ],

  // ---- Flagship Featured Project (Spotlight Card) ----
  flagship: {
    badge: "Solo Project • Java",
    title: "Courier Parcel Register Management System",
    subtitle:
      "Independently developed a Java-based courier parcel register management system to record, organize, and manage courier parcel details reliably.",
    tags: ["Java", "J2SE", "OOP", "Solo Project"],
    liveUrl: "",
    repoUrl: "", // Paste your Courier-parcel-register-managment-system repository URL here
    highlights: [
      {
        title: "Solo Architecture",
        detail: "Designed and implemented independently from scratch using core Java."
      },
      {
        title: "Parcel Record Management",
        detail: "Structured handling for recording and managing courier parcel entries."
      },
      {
        title: "Clean Java Fundamentals",
        detail: "Applied object-oriented design and organized code structure."
      },
      {
        title: "Public Repository",
        detail: "Repo name: Courier-parcel-register-managment-system (handle: kopperaVinith)."
      }
    ]
  },

  // ---- Projects Grid (Grounded from resume projects + internship work) ----
  projects: [
    {
      id: "courier-system",
      title: "Courier Parcel Register Management System",
      category: "Java",
      accent: "indigo",
      summary:
        "Solo Java application designed to record and manage courier parcel details with clear, structured data handling.",
      problem:
        "Manual parcel logs are slow to track and prone to entry errors when managing courier records.",
      solution:
        "Independently built a Java-based register management system focused on organizing and managing parcel details efficiently.",
      highlights: [
        "Built independently as a solo project in Java",
        "Structured recording and management of courier parcel details",
        "Repository: Courier-parcel-register-managment-system (kopperaVinith)"
      ],
      tags: ["Java", "Solo Project", "GitHub"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "trending-bikes",
      title: "Trending Bikes",
      category: "Frontend",
      accent: "emerald",
      summary:
        "Static website showcasing the latest and popular bike models from different brands with organized, user-friendly pages.",
      problem:
        "Visitors comparing popular bikes needed a clean, easy-to-browse page presenting model information clearly.",
      solution:
        "Designed and built the website end to end using HTML, CSS, and JavaScript for structured, responsive presentation.",
      highlights: [
        "Showcases latest and popular bike models across brands",
        "Organized, user-friendly layout for quick browsing",
        "Built end to end with HTML, CSS, and JavaScript"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Static Website"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "adactin-testing",
      title: "Adactin — Hotel Booking Application Testing",
      category: "Testing",
      accent: "amber",
      summary:
        "Functional manual testing of a hotel booking application across core workflows with structured bug reports.",
      problem:
        "Core booking flows require systematic verification to catch functional defects before reaching users.",
      solution:
        "Executed functional test cases across booking workflows and documented discovered defects in structured bug reports.",
      highlights: [
        "Performed end-to-end functional testing on booking workflows",
        "Identified defects across key user paths",
        "Prepared structured bug reports demonstrating test case design"
      ],
      tags: ["Manual Testing", "Test Cases", "Bug Reporting", "QA"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "ecommerce-tap",
      title: "E-Commerce Platform",
      category: "Full-Stack",
      accent: "cyan",
      summary:
        "Full-stack e-commerce web project built using HTML, CSS, and MySQL for product and order management.",
      problem:
        "Connecting a clean shopping interface with structured product and order data inside a relational database.",
      solution:
        "Built the front end with HTML and CSS and integrated MySQL for persistent database management.",
      highlights: [
        "Clean storefront interface with HTML and CSS",
        "Structured relational schema in MySQL",
        "End-to-end database integration"
      ],
      tags: ["HTML", "CSS", "MySQL", "Full-Stack"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "blog-app",
      title: "Simple Blog Application",
      category: "Full-Stack",
      accent: "rose",
      summary:
        "Full-stack blog application covering clean UI templates, backend logic, and database persistence.",
      problem:
        "Demonstrating end-to-end web application flow from user-facing pages to backend and database storage.",
      solution:
        "Developed a clean blog platform integrating front-end templates, back-end logic, and database persistence.",
      highlights: [
        "Full-stack front-end, back-end, and database flow",
        "Clean reading and content organization",
        "Structured CRUD foundations"
      ],
      tags: ["Java Full Stack", "MySQL", "Web Dev"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "portfolio-backend",
      title: "Personal Portfolio Website (with Backend)",
      category: "Full-Stack",
      accent: "violet",
      summary:
        "Personal portfolio web application incorporating a backend component for contact handling and dynamic content.",
      problem:
        "Static portfolios alone don't showcase backend integration skills needed for Java Full Stack roles.",
      solution:
        "Built a portfolio site wired to a backend component to demonstrate full-stack development fundamentals.",
      highlights: [
        "Includes a dedicated backend component",
        "Showcases front-end and back-end integration",
        "Responsive layout across devices"
      ],
      tags: ["HTML/CSS", "Backend", "MySQL", "Full-Stack"],
      liveUrl: "",
      repoUrl: ""
    }
  ],

  // ---- Skills Matrix (Categorized directly from resume) ----
  skills: [
    {
      category: "Programming & Core",
      items: [
        { name: "Java & J2SE", level: 90 },
        { name: "Advanced Java", level: 84 },
        { name: "Data Structures & Algorithms (DSA)", level: 80 },
        { name: "Problem-Solving & Communication", level: 88 }
      ]
    },
    {
      category: "Front-End Technologies",
      items: [
        { name: "HTML5 & CSS3", level: 92 },
        { name: "JavaScript", level: 86 },
        { name: "TypeScript", level: 78 },
        { name: "React.js", level: 82 }
      ]
    },
    {
      category: "Back-End & Databases",
      items: [
        { name: "Node.js & RESTful APIs / JSON", level: 82 },
        { name: "SQL (MySQL)", level: 88 },
        { name: "MongoDB", level: 78 },
        { name: "DBMS & RDBMS", level: 86 }
      ]
    },
    {
      category: "Tools, Cloud & QA",
      items: [
        { name: "Git, GitHub & HackerRank", level: 88 },
        { name: "VS Code, IntelliJ & Eclipse IDE", level: 90 },
        { name: "AWS (Cloud Basics)", level: 72 },
        { name: "Manual Testing & Bug Reporting", level: 84 }
      ]
    }
  ],

  // ---- Experience Timeline ----
  experience: [],

  // ---- Education Timeline ----
  education: [
    {
      degree: "B.Tech, Computer Science and Engineering",
      institution: "Vardhaman College of Engineering",
      location: "Hyderabad",
      period: "2021 – 2024",
      score: "CGPA: 8.3 / 10",
      note: "Core focus on Computer Science, Software Engineering, DBMS, and Programming."
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Government Polytechnic",
      location: "Nizamabad",
      period: "2018 – 2021",
      score: "CGPA: 9.8 / 10",
      note: "Strong academic foundation in Computer Engineering fundamentals."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sai Genius High School",
      location: "Korutla",
      period: "2017 – 2018",
      score: "CGPA: 9.5 / 10",
      note: "High school education completed with distinction."
    }
  ],

  // ---- Certifications & Recognition ----
  testimonials: [
    {
      quote: "Industrial Training Certificate (six months) — practical engineering and software development training.",
      author: "Pixel Quest",
      role: "Certification"
    },
    {
      quote: "Virtual Internship Program in Web Development Certificate (one month) — hands-on front-end and web tasks.",
      author: "Let’s Grow More",
      role: "Certification"
    },
    {
      quote: "Web Developer Internship Completion Certificate — completed web development internship milestones.",
      author: "Rejolt Edtech",
      role: "Certification"
    },
    {
      quote: "Outstanding Coordinator Certificate — coordinated and managed event activities, recognized for leadership, teamwork and coordination.",
      author: "INNERVE: The Realm of Technology",
      role: "Award • April 2025"
    }
  ],

  // ---- FAQ Accordion ----
  faqs: [
    {
      question: "What kind of roles are you looking for?",
      answer:
        "I'm a Full Stack Developer (Fresher) based in Hyderabad, India, looking for entry-level Java Full Stack Developer, Software Engineer, or Web Developer roles."
    },
    {
      question: "What technologies do you work with?",
      answer:
        "Java, J2SE, Advanced Java, HTML, CSS, JavaScript, TypeScript, React.js, Node.js, RESTful APIs, JSON, SQL (MySQL), MongoDB, Git, GitHub, AWS, DSA, and Manual Testing."
    },
    {
      question: "What projects are highlighted in your portfolio?",
      answer:
        "Key projects include the Courier Parcel Register Management System in Java, Trending Bikes (HTML/CSS/JS), Adactin Hotel Booking manual testing, an E-Commerce Platform, a Simple Blog Application, and a Personal Portfolio Website with a backend component."
    },
    {
      question: "How can recruiters reach you?",
      answer:
        "You can email me at vinithkoppera@gmail.com, call +91 7416262852, connect on LinkedIn, or send a message through the contact form below."
    }
  ]
};
