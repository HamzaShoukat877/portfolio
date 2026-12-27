import "./globals.css";
import { Manrope, Inter } from "next/font/google";
const display = Manrope({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata = {
  title: "Hamza Shoukat | Full-Stack Engineer",
  description: "Portfolio of Hamza Shoukat, a full-stack engineer working with React, Next.js, Node.js, NestJS and Ruby on Rails.",
};
const init = `try{var t=localStorage.getItem("theme");if(t!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>{children}</body>
    </html>
  );
}
