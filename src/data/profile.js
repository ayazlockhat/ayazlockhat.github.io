/**
 * Single source of truth for personal info, hero copy, bio, and core skills.
 */
export const profile = {
  name: "Ayaz Lockhat",
  firstName: "Ayaz",
  handle: "alockhat",
  subtitle: "Systems Analyst | Software Developer",
  tagline:
    "McMaster Computer Science grad working across enterprise systems and full-stack development — focused on clean design, practical code, and solving real problems.",
  shortBio: "Systems Analyst bridging software development, UI/UX, and AI.",
  role: "Junior Systems Analyst",
  education: {
    school: "McMaster University",
    url: "https://future.mcmaster.ca/programs/computer-science/",
  },
  location: "Ontario, Canada",
  email: "ayazzlockhat@gmail.com",
  resume: "/resources/AyazLockhat_Resume.pdf",
  photo: "/images/selfimage.jpg",
  socials: {
    github: "https://github.com/ayazlockhat",
    linkedin: "https://www.linkedin.com/in/ayazlockhat/",
  },
};

/**
 * "Who I am" paragraphs. Wrap key phrases in **double asterisks** to apply
 * the signature gradient highlight (rendered by <RichText />).
 */
export const bio = [
  "Hi, I'm **Ayaz Lockhat** - a **Systems Analyst** and **Computer Science** graduate from **McMaster University**. I work where business needs meet engineering: gathering requirements, prototyping interfaces in Figma, analyzing data with SQL, and shipping real software.",
  "Across my full-time work and 16+ months of software and consulting co-ops, I've helped roll out enterprise platforms to thousands of users, built React and TypeScript front-ends, and explored practical AI and automation tools.",
  "Outside of work, I enjoy playing and following sports (soccer, hockey, basketball, and baseball), tinkering with smart-home tech, gaming, travelling, and spending time with family and friends.",
];

/** 10 core skills showcased inside the "Who I am" card. */
export const coreSkills = [
  "Python",
  "TypeScript",
  "React",
  "SQL",
  "Docker",
  "Figma",
  "ServiceNow",
  "AI & Automation",
  "Systems Analysis",
  "UI/UX Prototyping",
  "QA Testing",
];
