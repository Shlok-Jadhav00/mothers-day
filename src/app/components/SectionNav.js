"use client";

import { motion } from "framer-motion";
import { useRef, useCallback } from "react";

// ===================================
// 🧭 SECTION NAVIGATION — Soft floating dots
// ===================================

const sections = [
  { id: "landing", label: "Welcome" },
  { id: "mothers", label: "Three Hearts" },
  { id: "flowers", label: "Flowers" },
  { id: "gallery", label: "Memories" },
  { id: "letter", label: "Letter" },
  { id: "final", label: "Thank You" },
];

export default function SectionNav({ activeSection }) {
  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      style={{
        position: "fixed",
        right: 16,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        alignItems: "center",
      }}
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            aria-label={`Go to ${section.label}`}
            title={section.label}
            style={{
              width: isActive ? 10 : 6,
              height: isActive ? 10 : 6,
              borderRadius: "50%",
              border: "none",
              background: isActive
                ? "var(--soft-pink)"
                : "var(--dusty-rose)",
              opacity: isActive ? 1 : 0.4,
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: 0,
            }}
          />
        );
      })}
    </motion.nav>
  );
}
