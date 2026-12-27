export type Project = { s: string; n: string; t: string; d: string; h: number; href?: string };

export const L = { gh: "https://github.com/HamzaShoukat877", li: "https://www.linkedin.com/in/hamza-shoukat-2a676b238/", mail: "mailto:hamzashoukat129@gmail.com" };

export const STACK = ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Node.js", "Express.js", "Ruby on Rails", "REST APIs", "PostgreSQL", "MongoDB", "HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap", "Ant Design", "jQuery", "WordPress", "PHP", "NestJS", "Prisma", "Docker"];

export const GROUPS: [string, string[]][] = [
  ["Front end", ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "jQuery"]],
  ["Back end", ["Node.js", "NestJS", "Express.js", "Ruby on Rails", "RESTful APIs", "Role-based access control"]],
  ["Databases", ["PostgreSQL", "MongoDB", "Prisma"]],
  ["UI and styling", ["HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap", "Ant Design"]],
  ["CMS and plugins", ["WordPress", "PHP", "Plugin development"]],
  ["Engineering", ["Full-stack development", "Responsive web development", "Performance optimization", "Cross-browser compatibility", "Code reviews and mentoring"]],
];

export const WORK = [
  "Led UI development across several client projects and kept front-end quality consistent.",
  "Cut page load times by 35% through front-end optimization and workflow improvements.",
  "Built REST APIs in Rails and Node.js backed by PostgreSQL and MongoDB.",
  "Mentored junior developers through code reviews and technical guidance.",
];

export const CODE = `class Campaign < ApplicationRecord
  belongs_to :account
  has_many :shortlists
  scope :live, -> { where(status: "live") }
end

// app/page.tsx
export default function Home() {
  return <Portfolio theme="yours" />;
}`;

export const link = "ul pb-1 hover:text-acc";

export const PROJECTS: Project[] = [
  { s: "spendwise", n: "Spendwise", t: "Full-stack, Next.js, NestJS, PostgreSQL", d: "Expense approval app with four roles, approval limits and an audit log. My own project, with the source on GitHub.", h: 160, href: "https://spendwise-web-phi.vercel.app" },
  { s: "recruiting", n: "Recruiting & Outreach Platform", t: "Full-stack, Rails, PostgreSQL", d: "Campaigns, shortlists, settings, admin role-based permissions and CSV export, built from database to interface.", h: 215, href: "https://topline.com/home" },
  { s: "media", n: "Media Agency Web App", t: "Front end, Next.js", d: "Authentication, landing page and profile creation.", h: 225, href: "https://infin8.media/" },
  { s: "email", n: "Email Workflow Platform", t: "Full-stack, Rails", d: "Full-stack feature work in Ruby on Rails.", h: 195, href: "https://mailfold.com/" },
  { s: "learnexus", n: "Learnexus", t: "Freelance, React, Redux Toolkit", d: "E-learning platform. I led the front end and coordinated tasks across mobile and desktop.", h: 205 },
  { s: "valuecare", n: "Value Care Medical", t: "React, Ant Design, Tailwind", d: "Health-monitoring dashboard for blood pressure and heart rate.", h: 185 },
  { s: "wpguppy", n: "WP Guppy", t: "WordPress plugin, PHP, SCSS", d: "Real-time messaging plugin, as a senior contributor.", h: 235 },
];
