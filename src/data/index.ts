import { Project, Service, Skill } from "@/types";

export const personalInfo = {
  name: "Veer",
  tagline: "Full-Stack Developer · Web & Mobile · AI-Powered Products",
  bio: "Full-stack developer with a passion for building intelligent, real-world products. From responsive web apps to AI-integrated systems, I focus on writing clean code that solves actual problems. Currently available for freelance projects — websites, mobile apps, and smart solutions that make a difference.",
  email: "gargveer001@gmail.com", 
  github: "https://github.com/Veergarg", 
  linkedin: "https://linkedin.com/in/veergarg2702", 
};

export const projects: Project[] = [
  {
  title: "Project Portal",
  description:
    "An online marketplace where students can browse and purchase academic projects across streams like BTech, BBA, MBA and more — at affordable prices, with many available for free.",
  tech: ["React", "JavaScript", "Node.js", "MongoDB", "Tailwind CSS"],
  liveUrl: "https://freeprojectcodes.com",
  status: "Live",
},
  {
    title: "AI Postal Delivery System",
    description:
      "An AI-powered system to optimize and automate postal delivery logistics — reducing delays and improving route efficiency using machine learning.",
    tech: ["Python", "AI/ML", "React"],
    status: "In Development",
  },
];

export const services: Service[] = [
  {
    title: "Website Development",
    description:
      "Clean, fast, and responsive websites built with modern frameworks like Next.js and React.",
    icon: "🌐",
  },
  {
    title: "Mobile App Development",
    description:
      "Cross-platform mobile apps built with React Native that work seamlessly on iOS and Android.",
    icon: "📱",
  },
  {
    title: "UI/UX Design",
    description:
      "Intuitive and visually strong interfaces designed with the user experience at the center.",
    icon: "🎨",
  },
  {
    title: "AI Integration",
    description:
      "Smart features powered by AI — chatbots, recommendation engines, automation and more.",
    icon: "🤖",
  },
];

export const skills: Skill[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Backend" },
  { name: "Python", category: "AI/ML" },
  { name: "React Native", category: "Mobile" },
  { name: "Git & GitHub", category: "Tools" },
  { name: "Figma", category: "Tools" },
];