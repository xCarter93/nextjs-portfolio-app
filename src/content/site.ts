export const site = {
  url: "https://www.xcarter93.com",
  name: "Patrick Carter",
  title: "Full Stack Developer",
  role: "Senior Sales Systems Analyst",
  employer: "Datadog",
  location: "Boston, MA",
  availability: "Open to opportunities",
  yearsOfExperience: 8,
  email: "xcarter93@gmail.com",
  phone: "(617) 217-1785",
  resume: "/Patrick_Carter_Resume.pdf",
  greeting: "Hi, I'm Patrick Carter",
  intro:
    "Full Stack Developer specializing in modern web applications. I craft elegant solutions using Next.js, TypeScript, and cutting-edge technologies.",
  belief:
    "I believe that great software is born from a combination of technical excellence and creative innovation. Let's build something amazing together.",
};

export const about = {
  bio: "Hi, I'm Patrick Carter, a passionate Full Stack Developer with a deep love for creating elegant solutions to complex problems. With a background in both front-end and back-end development, I bring a comprehensive approach to web development.",
  whatIDo:
    "I specialize in building modern web applications and Salesforce solutions using cutting-edge technologies. My expertise includes:",
  expertise: [
    "Full-stack development with Next.js and TypeScript",
    "Salesforce development and administration",
    "Building responsive and accessible user interfaces",
    "Database design and optimization",
    "API development and integration",
    "Performance optimization and scalability",
  ],
  approach:
    "I believe in writing clean, maintainable code that solves real-world problems. I'm constantly learning and adapting to new technologies while maintaining a strong foundation in software development principles.",
  connect:
    "I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just want to connect, feel free to reach out through any of my social platforms or the contact form.",
};

export const workIntro =
  "My professional journey in technology and business operations.";

export const skills = [
  "React/Next.js",
  "TypeScript",
  "Salesforce Development",
  "Node.js",
  "Process Automation",
  "Team Leadership",
  "Project Management",
  "System Integration",
];

export const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Python",
  "Salesforce",
  "MongoDB",
  "PostgreSQL",
];

export const certifications = [
  { name: "Salesforce JavaScript Developer I", image: "/jd1_cert.png" },
  { name: "Salesforce Platform App Builder", image: "/pba_cert.png" },
  { name: "Salesforce Administrator", image: "/sfadmin_cert.png" },
  { name: "Salesforce Platform Developer I", image: "/pd1_cert.png" },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/xCarter93" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/patrick-carter-306746a8/",
  },
  {
    name: "Salesforce Trailblazer",
    url: "https://www.salesforce.com/trailblazer/pcarter8",
  },
];

export const pages = [
  { path: "/", title: "Home" },
  { path: "/about", title: "About" },
  { path: "/work-experience", title: "Work Experience" },
  { path: "/projects", title: "Projects" },
  { path: "/coding-stats", title: "Coding Stats" },
  { path: "/git-history", title: "Git History" },
  { path: "/guest-book", title: "Guest Book" },
  { path: "/contact", title: "Contact" },
] as const;
