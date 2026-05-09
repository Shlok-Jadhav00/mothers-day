"use client";

import { useEffect, useState, useCallback } from "react";

// ===================================
// 🌸 FLOATING PETALS — Background particle effect
// ===================================

const petalColors = [
  "petal-pink",
  "petal-peach",
  "petal-lavender",
];

export default function FloatingPetals({ count = 15 }) {
  const [petals, setPetals] = useState([]);

  const generatePetals = useCallback(() => {
    const newPetals = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 16,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 15,
      colorClass: petalColors[Math.floor(Math.random() * petalColors.length)],
      useAlt: Math.random() > 0.5,
      opacity: 0.2 + Math.random() * 0.4,
    }));
    setPetals(newPetals);
  }, [count]);

  useEffect(() => {
    generatePetals();
  }, [generatePetals]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className={`petal ${petal.colorClass}`}
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            animation: `${petal.useAlt ? "floatPetalAlt" : "floatPetal"} ${petal.duration}s linear ${petal.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
