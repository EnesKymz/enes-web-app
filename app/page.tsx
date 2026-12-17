"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import GitHubSection from "./components/GitHubSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import CodeEditorView from "./components/CodeEditorView";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {

    return (
        <div className="relative min-h-screen bg-[#080b11] text-gray-100 selection:bg-indigo-500/30 selection:text-indigo-200">
            {/* Global Navbar with View Switcher */}
            <Navbar />

            {/* Main Content dependent on chosen mode */}
            <main className="space-y-4">
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <GitHubSection />
                <ContactSection />
            </main>

            {/* Floating WhatsApp Quick Contact Button */}
            <WhatsAppButton />

            {/* Footer */}
            <Footer />
        </div>
    );
}
