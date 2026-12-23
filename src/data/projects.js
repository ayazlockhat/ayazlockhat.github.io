/**
 * Projects ordered with strongest work first. Every card renders at the exact
 * same size in a consistent 3x2 grid.
 */
export const projects = [
  {
    id: "chatotp",
    title: "ChatOTP",
    featured: false,
    description:
      "Full-stack RAG AI chatbot built with FastAPI, React, OpenAI, and ChromaDB using vector embeddings for fast, accurate answers.",
    image: "/images/chatotp.png",
    technologies: ["Python", "FastAPI", "React", "OpenAI", "ChromaDB"],
    githubLink: "https://github.com/ayazlockhat/COTO-ChatBot",
    demoLink: null,
  },
  {
    id: "sharewize",
    title: "ShareWize",
    featured: false,
    description:
      "Full-stack group expense-splitting web application built with React, Node.js, AWS, and Bootstrap for simple shared bill tracking.",
    image: "/images/shareWize.png",
    technologies: ["React", "Node.js", "AWS", "Bootstrap"],
    githubLink: "https://github.com/ayazlockhat/ShareWize",
    demoLink: null,
  },
  {
    id: "cs-coursebook",
    title: "CS Coursebook",
    description:
      "Grade management web app with reliable storage for tracking courses and assignments, built with React, JavaScript, CSS, and Node.js.",
    image: "/images/CSC.jpg",
    technologies: ["React", "JavaScript", "CSS", "Node.js"],
    githubLink: "https://github.com/naseer-rehman/Common-Sense-Coursebook",
    demoLink: "https://common-sense-coursebook.vercel.app/",
  },
  {
    id: "finance-bot",
    title: "Finance Bot",
    description:
      "Dockerized Discord bot built with Python and the Yahoo Finance API to deliver real-time stock and crypto data via user commands.",
    image: "/images/financebot.png",
    technologies: ["Python", "Docker", "yFinance"],
    githubLink: "https://github.com/ayazlockhat/finance-bot",
    demoLink: null,
  },
  {
    id: "ethereum-bot",
    title: "Ethereum Bot",
    description:
      "Node.js Discord bot querying web APIs to give users live Ethereum pricing and current gas fees on demand.",
    image: "/images/ethbot.jpg",
    technologies: ["JavaScript", "discord.js", "Web APIs"],
    githubLink: "https://github.com/ayazlockhat/Ethereum-Discord-Bot",
    demoLink: null,
  },
  {
    id: "ios-stock-widget",
    title: "iOS Stock Widget",
    description:
      "Portfolio tracking iOS widget built with JavaScript, Google Sheets JSON endpoints, and the Google Finance API.",
    image: "/images/widget.jpg",
    technologies: ["JavaScript", "JSON APIs", "Google Sheets"],
    githubLink: "https://github.com/ayazlockhat/IOS-Stock-Widget-Sheets",
    demoLink: null,
  },
];
