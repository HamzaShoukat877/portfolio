export type Project = { s: string; n: string; t: string; d: string; h: number; href?: string };

export const L = { gh: "https://github.com/HamzaShoukat877", li: "https://www.linkedin.com/in/hamza-shoukat-2a676b238/", mail: "mailto:hamzashoukat129@gmail.com" };

export const STACK = ["React", "Next.js", "TypeScript", "Ruby on Rails", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redux Toolkit", "Tailwind CSS", "SCSS", "Ant Design", "NestJS (learning)"];

export const GROUPS: [string, string[]][] = [
  ["Front end", ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit"]],
  ["Back end", ["Ruby on Rails", "Node.js", "Express", "REST APIs", "Role-based access"]],
  ["Data", ["PostgreSQL", "MongoDB"]],
  ["Interface", ["Tailwind CSS", "SCSS", "Bootstrap", "Ant Design"]],
];

export const WORK = [
  "Lead UI development across several client projects and keep front-end quality consistent.",
  "Cut page load times by 35% through front-end optimization and workflow improvements.",
  "Build REST APIs in Rails and Node.js backed by PostgreSQL and MongoDB.",
  "Mentor junior developers through code reviews and technical guidance.",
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
  { s: "recruiting", n: "Recruiting & Outreach Platform", t: "Full-stack, Rails, PostgreSQL", d: "Campaigns, shortlists, settings, admin role-based permissions and CSV export, built from database to interface.", h: 215 },
  { s: "media", n: "Media Agency Web App", t: "Front end, Next.js", d: "Authentication, landing page and profile creation.", h: 225 },
  { s: "email", n: "Email Workflow Platform", t: "Full-stack, Rails", d: "Full-stack feature work in Ruby on Rails.", h: 195 },
  { s: "learnexus", n: "Learnexus", t: "Freelance, React, Redux Toolkit", d: "E-learning platform. I led the front end and coordinated tasks across mobile and desktop.", h: 205 },
  { s: "valuecare", n: "Value Care Medical", t: "React, Ant Design, Tailwind", d: "Health-monitoring dashboard for blood pressure and heart rate.", h: 185 },
  { s: "wpguppy", n: "WP Guppy", t: "WordPress plugin, PHP, SCSS", d: "Real-time messaging plugin, as a senior contributor.", h: 235 },
];
