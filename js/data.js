/* ==========================================================
   EDIT ME: all the text, links and projects on the website
   live in this one file. Save it and refresh the page.
   ========================================================== */
window.PORTFOLIO = {
  profile: {
    name: "Payal Vishwakarma",
    role: "Web Developer | Frontend Developer",
    headline: "Building Modern, Responsive & User-Friendly Web Experiences.",
    intro:
      "Final-year B.Tech (AI & ML) student from Bhopal who learns by building. I make responsive websites and web apps with HTML, CSS, JavaScript and React, and I am looking for a web development internship where I can work on real projects.",
    availability: "Immediate",
    location: "Bhopal, Madhya Pradesh, India",
    email: "vishwakarmapayal160@gmail.com",
    phone: "+91-6265860272",
    github: "https://github.com/payalvishwakarma11",
    linkedin: "https://www.linkedin.com/in/payalvishwakarma01",
    // PDF portfolio sitting in the assets folder (leave as is)
    pdf: "assets/Payal_Vishwakarma_Portfolio.pdf"
  },

  about: [
    "I am a fresher who enjoys turning an idea into something people can open in a browser: a clean, responsive layout, a backend that connects to it, and a live link to show for it.",
    "Most of what I know comes from building projects, from a taxi service website and a real-time React posture detector to a learning platform built with a team of five. When something breaks I like tracing it to the cause, and I pick up new tools quickly when a project needs them."
  ],

  /* level: 1 (just started) to 5 (very comfortable). Keep it honest. */
  skills: [
    { name: "HTML5", tag: "H5", level: 4, label: "Strong" },
    { name: "CSS3", tag: "C3", level: 4, label: "Strong" },
    { name: "Responsive Design", tag: "RW", level: 4, label: "Strong" },
    { name: "JavaScript", tag: "JS", level: 3, label: "Good" },
    { name: "React.js", tag: "Re", level: 3, label: "Good" },
    { name: "Git & GitHub", tag: "Gi", level: 3, label: "Good" },
    { name: "Firebase", tag: "Fb", level: 3, label: "Good" },
    { name: "Node.js & REST APIs", tag: "Nd", level: 2, label: "Basics" }
  ],
  learning: ["WordPress", "Elementor", "PHP", "MongoDB"],

  /* category: "web", "ai" or "concept"
     status:   "Live", "Completed" or "Concept"
     image:    path like "assets/projects/taxi.png" (add your screenshot, leave "" for the default preview)
     github / live: leave "" and the button is hidden */
  projects: [
    {
      title: "Baba Mahakal Taxi Service Website",
      category: "web", status: "Completed", period: "Bhopal taxi service",
      summary: "A dark, luxury-style booking website for a Bhopal taxi service.",
      features: ["Responsive layout for mobile and desktop", "AOS scroll animations and a Swiper slider", "On-page SEO for search visibility"],
      tech: ["HTML5", "CSS3", "JavaScript", "AOS", "Swiper"],
      image: "", github: "", live: ""
    },
    {
      title: "AI Body Posture Detection System",
      category: "web", status: "Completed", period: "Mar 2026 - Jun 2026",
      summary: "A real-time posture detection web app built under a research mentor.",
      features: ["Pose tracking with MediaPipe BlazePose in 0.6 ms", "71% faster than the MobileNetV2-SSD baseline", "React.js interface with reusable components", "Firebase as the cloud backend"],
      tech: ["React.js", "Firebase", "MediaPipe"],
      image: "", github: "", live: ""
    },
    {
      title: "Digital Learning Platform for Rural Students",
      category: "web", status: "Completed", period: "Nov 2025 - Jan 2026 · Team of 5",
      summary: "A cross-platform learning app for rural students, built in a team of five under Prof. Abhijit Dwivedi.",
      features: ["Flutter app with a Node.js backend and REST APIs", "Firebase for cloud data, SQLite for local storage", "My part: API integration, debugging and Git collaboration"],
      tech: ["Flutter", "Node.js", "Firebase", "SQLite", "REST APIs"],
      image: "", github: "", live: ""
    },
    {
      title: "Taxi Invoice Generator",
      category: "web", status: "Live", period: "Deployed on GitHub Pages",
      summary: "A browser tool that turns trip details into a downloadable PDF invoice.",
      features: ["Fill in trip details and export a PDF", "No backend needed, runs fully in the browser", "Deployed on GitHub Pages"],
      tech: ["HTML", "CSS", "JavaScript", "html2pdf.js"],
      image: "", github: "", live: "https://payalvishwakarma11.github.io/invoice/"
    },
    {
      title: "GreenByte Smart-Bin Dashboard",
      category: "web", status: "Completed", period: "Built during the InternNova internship",
      summary: "A dashboard that tracks smart-bin fill levels from live sensor data.",
      features: ["Reads live data from a Google Sheet", "Table of bin ID, sensor, distance, fill %, status and location", "Chart.js charts, structured for a Flask backend"],
      tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
      image: "", github: "", live: ""
    },
    {
      title: "Hand Gesture Controlled Games",
      category: "ai", status: "Completed", period: "Computer vision",
      summary: "Play Subway Surfers and another game with hand gestures through the webcam.",
      features: ["MediaPipe hand tracking", "Gesture model trained with TensorFlow/Keras", "PyAutoGUI sends the key presses, Tkinter control panel"],
      tech: ["MediaPipe", "TensorFlow", "Keras", "PyAutoGUI", "Tkinter"],
      image: "", github: "", live: ""
    },
    {
      title: "Olist E-Commerce Data Analytics",
      category: "ai", status: "Completed", period: "Data analytics",
      summary: "Analysis of the Olist Brazilian e-commerce dataset with a Power BI dashboard.",
      features: ["Cleaned and joined 9 data tables with Pandas", "Charts with Matplotlib", "Interactive Power BI dashboard"],
      tech: ["Python", "Pandas", "Matplotlib", "Power BI"],
      image: "", github: "https://github.com/payalvishwakarma11/olist-ecommerce-data-analytics", live: ""
    },
    {
      title: "Salesforce Service Agent Automation",
      category: "ai", status: "Completed", period: "Salesforce",
      summary: "A service agent on Salesforce that automates customer service requests.",
      features: ["Built with Agentforce", "Automation with Salesforce Flow", "Prompts written in Prompt Builder"],
      tech: ["Agentforce", "Salesforce Flow", "Prompt Builder"],
      image: "", github: "", live: ""
    },
    {
      title: "AI Change-Risk Intelligence Agent",
      category: "concept", status: "Concept", period: "Planned project",
      summary: "An idea for an agent that analyses GitHub repositories and flags risky code changes.",
      features: ["Analyses a repository's change history", "Highlights potentially risky code changes"],
      tech: ["GitHub", "AI"],
      image: "", github: "", live: ""
    },
    {
      title: "Printing E-commerce Website",
      category: "concept", status: "Concept", period: "Planned project",
      summary: "A website concept for printing products with browsing and WhatsApp-based enquiries.",
      features: ["Browse printing products", "Customers send enquiries on WhatsApp"],
      tech: ["HTML", "CSS", "JavaScript"],
      image: "", github: "", live: ""
    }
  ],

  bring: [
    { title: "Responsive websites", text: "Layouts that work on phones, tablets and desktops." },
    { title: "Clean, structured code", text: "Readable files that are easy to hand over and maintain." },
    { title: "Attention to detail", text: "Spacing, alignment and small interactions get checked." },
    { title: "Quick learning", text: "I pick up new tools fast when a project needs them." },
    { title: "Problem solving", text: "I trace bugs to their cause instead of patching symptoms." },
    { title: "Ready for real work", text: "Keen to work on live client projects and take feedback." }
  ],

  education: [
    { title: "B.Tech, Artificial Intelligence & Machine Learning", place: "SISTec-R (Sagar Group of Institutions), Bhopal", when: "2023 - 2027", note: "CGPA 7.89 / 10" },
    { title: "Class XII (MPBSE)", place: "Govt. Pandit Deendayal Upadhyay Higher Secondary School, Bhopal", when: "2023", note: "68.20%" },
    { title: "Class X (MPBSE)", place: "Govt. Pandit Deendayal Upadhyay Higher Secondary School, Bhopal", when: "2021", note: "75%" }
  ],

  certifications: [
    "Copado AI (Jul 2026)",
    "Salesforce Agentblazer Champion (SmartBridge)",
    "Python Essentials 1 & 2 (Cisco)",
    "Deloitte Data Analytics Job Simulation",
    "Infosys Springboard: AI Types"
  ]
};
