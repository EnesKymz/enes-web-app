import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { PERSONAL_INFO } from "../data/portfolioData";

export const metadata: Metadata = {
  title: `Projelerim — ${PERSONAL_INFO.name}`,
  description:
    "Next.js, React, TypeScript, Firebase ve C# ile geliştirdiğim tüm projeler ve sistem mimarileri.",
};

export default function ProjectsIndexPage() {
  return (
    <div className="relative min-h-screen bg-[#080b11] text-gray-100 selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-12">
        <ProjectsSection />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
