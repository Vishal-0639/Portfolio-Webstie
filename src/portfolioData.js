export const portfolioData = {
  personalInfo: {
    name: "Vishal Dharsan P S",
    role: "Computer Science Engineering Student & Software Developer",
    subtitle: "Computer Science Student & Software Developer",
    bio: "Pre-final-year CSE student at Sri Krishna College of Technology, with hands-on experience in full-stack development using Java and Spring Boot, along with internships spanning frontend and full-stack roles.",
    heroBgImg: "/hero_sunglasses.png",
    aboutImg: "/about_portrait.jpg",
    profileImg: "/about_portrait.jpg",
    resumeUrl: "/resume.pdf",
  },
  socialLinks: {
    github: "https://github.com/Vishal-0639",
    linkedin: "https://www.linkedin.com/in/vishal-dharsan-p-s",
    leetcode: "https://leetcode.com/u/Vizz76/",
    instagram: "https://www.instagram.com/_vishal76_/",
    letterboxd: "https://letterboxd.com/Duh12/",
    serializd: "https://www.serializd.com/user/Icanttype13",
    email: "vishaldhar1106@gmail.com",
  },
  aboutMe: {
    description: [
      "I am a pre-final-year Computer Science Engineering student at Sri Krishna College of Technology, with hands-on experience in full-stack development using Java and Spring Boot.",
      "I have completed internships spanning frontend and full-stack roles where I built responsive web components and integrated API controllers.",
      "Motivated by clean, well-structured code, solid data structures, and continuous learning, I enjoy designing backend architectures and solving algorithmic challenges."
    ],
    stats: {
      university: "Sri Krishna College of Technology",
      degree: "B.E. Computer Science and Engineering",
      year: "3rd Year",
      cgpa: "8.1"
    }
  },
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Java", icon: "Code2" },
        { name: "C++", icon: "Code" },
        { name: "JavaScript", icon: "FileJson" }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Spring Boot", icon: "Cpu" },
        { name: "REST APIs", icon: "Layers" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "HTML", icon: "Globe" },
        { name: "CSS", icon: "Palette" },
        { name: "JavaScript", icon: "FileJson" },
        { name: "UI & UX", icon: "Smartphone" }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "MySQL", icon: "Database" },
        { name: "MongoDB (Basics)", icon: "Database" }
      ]
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "IntelliJ IDEA", icon: "Play" },
        { name: "Git", icon: "GitBranch" },
        { name: "Postman", icon: "Send" },
        { name: "Swagger", icon: "FileText" }
      ]
    }
  ],
  education: [
    {
      institution: "Sri Krishna College of Technology",
      degree: "Bachelor of Engineering — Computer Science and Engineering",
      period: "2024 – 2028",
      status: "Pre-final Year",
      details: "CGPA: 8.1 / 10"
    },
    {
      institution: "Keins Matriculation Hr. Sec. School",
      degree: "Higher Secondary Certificate (12th Grade)",
      period: "2022 – 2024",
      status: "Completed",
      details: "Score: 85.16%"
    },
    {
      institution: "Keins Matriculation Hr. Sec. School",
      degree: "Secondary School Leaving Certificate (10th Grade)",
      period: "2021 – 2022",
      status: "Completed",
      details: "Score: 85.40%"
    }
  ],
  experience: [
    {
      role: "Web Development Intern",
      company: "Nexvra Solutions",
      period: "11 Oct 2026 – 10 Nov 2026",
      details: "I worked on assigned web development projects with a team, sharing progress and working through implementation issues together.",
      tags: ["Web Development", "Project-Based Learning", "Teamwork", "Problem Solving"]
    },
    {
      role: "Project Intern Trainee, Full Stack Development",
      company: "KNITE INFOTECH",
      period: "June – July 2026",
      details: "I built REST APIs, database schemas and responsive screens for MILZO, a milk delivery management system, and other client applications.",
      tags: ["Full-Stack Development", "MILZO Project", "REST APIs", "Git & Collaboration", "Java & Spring Boot"],
      projectLink: "https://github.com/Vishal-0639/MILZO",
      projectName: "MILZO"
    },
    {
      role: "Frontend Development Intern",
      company: "CubeNSolutions",
      period: "May – June 2026",
      details: "I built responsive components in HTML, CSS and JavaScript, using semantic markup and consistent styling across screen sizes.",
      tags: ["Frontend Development", "JavaScript", "HTML & CSS", "Responsive UI"]
    }
  ],
  projects: [
    {
      id: "health-coach",
      title: "Health Coach Application System",
      label: "Live application",
      description: "Coaches submit an application and upload their credentials. Reviewers check the documents and record a decision, and applicants can follow their progress.",
      technologies: ["Java", "Spring Boot", "JWT", "MySQL"],
      image: "/projects/health_coach.jpg",
      github: "https://github.com/Vishal-0639/Health-Coach-Application-System",
      demo: "https://health-coach-application-system.vercel.app",
      study: [
        { heading: "The challenge", text: "One coach can submit multiple documents. A reviewer needs to see each file alongside the application it supports." },
        { heading: "Backend design", text: "I used the application ID to connect uploads and reviews. Separate Spring Boot controllers handle multipart files and review decisions. Applicants can retrieve their own applications and mark notifications as read." },
        { heading: "API examples", text: "These routes follow an application from submission through review." }
      ],
      endpoints: ["POST /applications", "POST /documents/application/{applicationId}", "POST /reviews/application/{applicationId}", "GET /applications/my"]
    },
    {
      id: "milzo",
      title: "MILZO",
      label: "Internship · Knite Infotech",
      description: "A milk delivery management system I worked on during my full-stack internship. I contributed to the database schema, REST endpoints and responsive screens.",
      technologies: ["Java", "Spring Boot", "REST APIs", "Git"],
      github: "https://github.com/Vishal-0639/MILZO",
      study: [
        { heading: "The challenge", text: "How do you keep delivery records consistent from the database to the client screen?" },
        { heading: "My contribution", text: "I worked across the database, Spring Boot services and client interface. That meant deciding which fields to store, how the API should expose them and how to display them on smaller screens." },
        { heading: "Team workflow", text: "I collaborated with the development team in sprints and used Git to share changes to the application modules." }
      ]
    },
    {
      id: "resuforge-ai",
      title: "ResuForge AI",
      label: "In development",
      description: "A résumé builder for job seekers who want to tailor their experience to a role while keeping the document easy for applicant tracking systems to read.",
      technologies: ["React", "Vite"],
      image: "/projects/resuforge.jpg",
      github: "https://github.com/Vishal-0639/ResuForge-AI",
      study: [
        { heading: "The challenge", text: "Changing résumé content for each application can mean repeating the same formatting work." },
        { heading: "Current focus", text: "I’m building the editor in React and Vite. My goal is to let people revise their experience without rebuilding the layout each time." },
        { heading: "Planned work", text: "The next steps are a Java and Spring Boot service, PostgreSQL storage and AI suggestions for tailoring résumé text." }
      ]
    }
  ],
  dsa: {
    topics: [
      "Arrays",
      "HashMap",
      "Sliding Window",
      "Two Pointers",
      "Sorting",
      "Binary Search",
      "Recursion",
      "Dynamic Programming"
    ]
  },
  certifications: [
    {
      title: "AWS Networking Basics",
      featured: true,
      issuer: "AWS Training & Certification",
      date: "Jul 2026",
      url: ""
    },
    {
      title: "Introduction to Networking",
      issuer: "NVIDIA (via Coursera)",
      date: "Aug 2025",
      url: "https://coursera.org/verify/FWG0PEM7KU7Q"
    },
    {
      title: "Database Structures and Management with MySQL",
      featured: true,
      issuer: "Meta (via Coursera)",
      date: "Apr 2025",
      url: "https://coursera.org/verify/5U220UQOTJLK"
    },
    {
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "University of Michigan (via Coursera)",
      date: "Jun 2025",
      url: "https://coursera.org/verify/DMSJLZMJNXB7"
    },
    {
      title: "AI and Climate Change",
      issuer: "DeepLearning.AI (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/TJENZPFMHD3I"
    },
    {
      title: "Probability and Statistics: To p or not to p?",
      issuer: "University of London (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/0ONEH0NHCDGZ"
    },
    {
      title: "Web Development Fundamentals",
      issuer: "IBM SkillsBuild",
      date: "Aug 2026",
      url: "https://www.credly.com/badges/a4b277dd-2d17-41e6-81bf-2ceb66ea85a3"
    },
    {
      title: "Oracle Java Foundations",
      featured: true,
      issuer: "Oracle",
      date: "Aug 2026",
      url: ""
    },
    {
      title: "Data Structures and Algorithms",
      featured: true,
      issuer: "Infosys Springboard",
      date: "Feb 2025",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Software Design and Development: Object-oriented Analysis and Design",
      issuer: "Infosys Springboard",
      date: "Mar 2025",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Cloud Computing Fundamentals",
      issuer: "Infosys Springboard",
      date: "Jul 2026",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Software Testing Methodologies",
      issuer: "Infosys Springboard",
      date: "Jul 2026",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      date: "Jul 2025",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Introduction to Cyber Security",
      issuer: "Infosys Springboard",
      date: "Feb 2026",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Multi-Paradigm Programming with Modern C++",
      issuer: "Infosys Springboard",
      date: "Nov 2024",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "The Modern C++ Challenger",
      issuer: "Infosys Springboard",
      date: "Nov 2024",
      url: "https://verify.onwingspan.com"
    },
    {
      title: "Introduction to Environmental Science Specialization",
      issuer: "Dartmouth College (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/specialization/OZ1WF8P3BYEV"
    },
    {
      title: "Population, Food, and Soil",
      issuer: "Dartmouth College (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/UU4SJA8FLKQL"
    },
    {
      title: "Energy and Environment",
      issuer: "Dartmouth College (via Coursera)",
      date: "Mar 2025",
      url: ""
    },
    {
      title: "Environmental Science",
      issuer: "Dartmouth College (via Coursera)",
      date: "Mar 2025",
      url: ""
    },
    {
      title: "Operations Research (3): Theory",
      issuer: "National Taiwan University (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/4OXRCXXGHET5"
    },
    {
      title: "Fundamentals of Java Programming",
      issuer: "Board Infinity (via Coursera)",
      date: "Mar 2025",
      url: "https://coursera.org/verify/UJTRYA8K0B9E"
    },
    {
      title: "Certificate of Excellence in SQL for Beginners",
      issuer: "Scaler",
      date: "Aug 2026",
      url: ""
    },
    {
      title: "Algorithm Design Techniques",
      issuer: "iamneo (An NIIT Venture)",
      date: "Jan 2026",
      url: ""
    },
    {
      title: "Frontend Frameworks",
      issuer: "iamneo (An NIIT Venture)",
      date: "Jan 2026",
      url: ""
    },
    {
      title: "Learning How to Learn: Powerful Mental Tools",
      issuer: "Deep Teaching Solutions (via Coursera)",
      date: "Feb 2025",
      url: "https://coursera.org/verify/1RYWBALZOVEQ"
    },
    {
      title: "Word Forms and Simple Present Tense",
      issuer: "UC Irvine (via Coursera)",
      date: "Feb 2025",
      url: "https://coursera.org/verify/Y78L6HEVAO4Y"
    },
    {
      title: "Simply Updify CAMPUSATHON '26",
      issuer: "Simply Updify • National Level Online Hackathon",
      date: "Oct 2026",
      type: "participation",
      badge: "Hackathon Participant",
      url: "https://simplyupdify.app/hackathon-certificate"
    },
    {
      title: "Cryptera 2026: Prompt Engineering, Coding Contest & Cyber Ops CTF",
      issuer: "Coimbatore Institute of Technology (CIT)",
      date: "Jan 2026",
      type: "participation",
      badge: "Symposium Participant",
      url: ""
    },
    {
      title: "Cryptera 2026: Vibe Coding, CP Royale & Reverse Coding",
      issuer: "Coimbatore Institute of Technology (CIT)",
      date: "Jan 2026",
      type: "participation",
      badge: "Symposium Participant",
      url: ""
    },
    {
      title: "Techathon: IdeaForge 2K26",
      issuer: "Sri Krishna College of Engineering and Technology (SKCET)",
      date: "Aug 2026",
      type: "participation",
      badge: "Certificate of Appreciation",
      url: ""
    },
    {
      title: "National Space Day-2026 Online Quiz",
      issuer: "Tamilnadu Astronomy & Science Society (TASS) • ISRO Space Tutor",
      date: "Aug 2026",
      type: "participation",
      badge: "Quiz Participant",
      url: ""
    },
    {
      title: "100% Attendance & Academic Diligence Recognition",
      issuer: "Sri Krishna College of Technology (SKCT) • Keerthi'26",
      date: "2025 – 2026",
      type: "participation",
      badge: "Certificate of Appreciation",
      url: ""
    },
    {
      title: "Energy Efficiency for Sustainable India",
      issuer: "National Seminar & Awareness Initiative",
      date: "2025",
      type: "participation",
      badge: "Seminar Participant",
      url: ""
    }
  ],
  nptelCertifications: [
    {
      title: "Natural Language Processing",
      issuer: "NPTEL • IIT Kharagpur",
      period: "Jul – Oct 2026",
      duration: "12 Week Course",
      score: "76%",
      badge: "Elite + Silver",
      topper: "Top 5% Topper",
      featured: true
    },
    {
      title: "Ethical Hacking",
      issuer: "NPTEL • IIT Kharagpur",
      period: "Jul – Oct 2026",
      duration: "12 Week Course",
      score: "82%",
      badge: "Elite + Silver",
      featured: true
    },
    {
      title: "Python for Data Science",
      issuer: "NPTEL • IIT Madras",
      period: "Jul – Aug 2025",
      duration: "4 Week Course"
    },
    {
      title: "Enhancing Soft Skills and Personality",
      issuer: "NPTEL • IIT Madras",
      period: "2025"
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL • IIT Madras",
      period: "Jan – Apr 2026",
      duration: "12 Week Course"
    }
  ],
  achievements: [],
  contact: {
    email: "vishaldhar1106@gmail.com",
    emailjsServiceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
    emailjsTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
    emailjsPublicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
    linkedin: "https://www.linkedin.com/in/vishal-dharsan-p-s",
    github: "https://github.com/Vishal-0639",
    location: "Tamil Nadu, India"
  }
};
export default portfolioData;
