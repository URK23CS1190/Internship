import React, { useState } from "react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Rules } from "./components/Rules";
import { Scanner } from "./components/Scanner";
import { EcoChoices } from "./components/EcoChoices";
import { Dashboard } from "./components/Dashboard";
import { Chatbot } from "./components/Chatbot";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <Home onSectionChange={setActiveSection} />;
      case "rules":
        return <Rules />;
      case "scanner":
        return <Scanner />;
      case "choices":
        return <EcoChoices />;
      case "dashboard":
        return <Dashboard />;
      default:
        return <Home onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main Content */}
      <main className="relative z-10">{renderSection()}</main>

      {/* Footer */}
      <Footer />

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
}