"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

// Dynamic imports for better code splitting
const FloatingPetals = dynamic(() => import("./components/FloatingPetals"), { ssr: false });
const MusicPlayer = dynamic(() => import("./components/MusicPlayer"), { ssr: false });
const LoadingScreen = dynamic(() => import("./components/LoadingScreen"), { ssr: false });
const SectionNav = dynamic(() => import("./components/SectionNav"), { ssr: false });
const LandingSection = dynamic(() => import("./components/LandingSection"), { ssr: false });
const MothersSection = dynamic(() => import("./components/MothersSection"), { ssr: false });
const FlowerSection = dynamic(() => import("./components/FlowerSection"), { ssr: false });
const GallerySection = dynamic(() => import("./components/GallerySection"), { ssr: false });
const LetterSection = dynamic(() => import("./components/LetterSection"), { ssr: false });
const FinalSection = dynamic(() => import("./components/FinalSection"), { ssr: false });

// ===================================
// 🏠 MAIN PAGE — Orchestrates the entire experience
// ===================================

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeSection, setActiveSection] = useState("landing");

  // Track which section is in view
  useEffect(() => {
    if (!hasStarted) return;

    const sectionIds = ["landing", "mothers", "flowers", "gallery", "letter", "final"];
    const observers = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [hasStarted]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleStart = useCallback(() => {
    setHasStarted(true);
    // Smooth scroll to mothers section
    setTimeout(() => {
      const mothersSection = document.getElementById("mothers");
      if (mothersSection) {
        mothersSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Floating Petals — always visible */}
      <FloatingPetals count={18} />

      {/* Music Player */}
      <MusicPlayer />

      {/* Section Navigation */}
      {hasStarted && <SectionNav activeSection={activeSection} />}

      {/* Main Content */}
      <main>
        {/* 1. Landing Page */}
        <LandingSection onStart={handleStart} />

        {/* 2. Three Mothers */}
        <MothersSection />

        {/* 3. Flower Interaction */}
        <FlowerSection />

        {/* 4. Photo Gallery */}
        <GallerySection />

        {/* 5. Emotional Letter */}
        <LetterSection />

        {/* 6. Final Thank You */}
        <FinalSection />
      </main>
    </>
  );
}
