"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { flowers } from "../data/content";

// ===================================
// 🌹 FLOWER INTERACTION — Tap a flower, feel the love
// ===================================

function LightParticle({ color, index }) {
  const angle = (index / 8) * Math.PI * 2;
  const distance = 60 + Math.random() * 40;

  return (
    <motion.div
      initial={{ 
        opacity: 0.8, 
        scale: 1,
        x: 0,
        y: 0,
      }}
      animate={{ 
        opacity: 0,
        scale: 0.3,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      style={{
        position: "absolute",
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: color,
        top: "50%",
        left: "50%",
        pointerEvents: "none",
      }}
    />
  );
}

function FlowerCard({ flower, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleClick = useCallback(() => {
    if (!isExpanded) {
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 1500);
    }
    setIsExpanded(!isExpanded);
  }, [isExpanded]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{ flex: 1, minWidth: 200, maxWidth: 340 }}
    >
      <motion.div
        className={`flower-card ${isExpanded ? "expanded" : ""}`}
        onClick={handleClick}
        animate={{
          backgroundColor: isExpanded
            ? flower.bgColor.replace("0.15", "0.25")
            : "rgba(255, 255, 255, 0.6)",
        }}
        transition={{ duration: 0.6 }}
        style={{ cursor: "pointer", position: "relative" }}
      >
        {/* Particle burst on tap */}
        {showParticles && (
          <div style={{ position: "absolute", top: "40%", left: "50%", zIndex: 10 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <LightParticle key={i} color={flower.particleColor} index={i} />
            ))}
          </div>
        )}

        {/* Flower image */}
        <motion.div
          animate={{
            scale: isExpanded ? 1.15 : 1,
            y: isExpanded ? -10 : 0,
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            width: 140,
            height: 140,
            margin: "0 auto 16px",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Glow behind flower */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.3 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.6 }}
                style={{
                  position: "absolute",
                  inset: -20,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${flower.accentColor}30 0%, transparent 70%)`,
                }}
              />
            )}
          </AnimatePresence>

          <Image
            src={flower.image}
            alt={flower.name}
            width={130}
            height={130}
            style={{ objectFit: "contain", position: "relative", zIndex: 1 }}
          />
        </motion.div>

        {/* Flower name */}
        <h3
          className="heading-md"
          style={{
            marginBottom: 6,
            fontFamily: "var(--font-display)",
            fontSize: "1.3rem",
          }}
        >
          {flower.name}
        </h3>

        {/* Meaning */}
        <p
          style={{
            fontSize: "0.85rem",
            color: flower.accentColor,
            fontWeight: 500,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            marginBottom: isExpanded ? 20 : 8,
            fontFamily: "var(--font-body)",
          }}
        >
          {flower.meaning}
        </p>

        {/* Hidden message — revealed on tap */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  borderTop: `1px solid ${flower.accentColor}30`,
                  paddingTop: 16,
                }}
              >
                <p
                  className="body-md"
                  style={{
                    color: "var(--warm-brown-light)",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.95rem",
                  }}
                >
                  {flower.hiddenMessage}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tap hint */}
        {!isExpanded && (
          <motion.p
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              fontSize: "0.75rem",
              color: "var(--dusty-rose)",
              marginTop: 8,
            }}
          >
            tap to reveal ✨
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function FlowerSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="flowers"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, var(--cream) 0%, #FFF5F0 50%, var(--cream) 100%)",
      }}
    >
      <div style={{ maxWidth: 1100, width: "100%", zIndex: 2, position: "relative" }}>
        {/* Section title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <h2 className="heading-lg" style={{ marginBottom: 12 }}>
            Touch a Flower, Feel the Love
          </h2>
          <p
            className="body-md"
            style={{
              color: "var(--warm-brown-light)",
              fontStyle: "italic",
              fontFamily: "var(--font-heading)",
            }}
          >
            Each flower holds a secret message of love
          </p>
        </motion.div>

        {/* Flower cards */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          {flowers.map((flower, index) => (
            <FlowerCard key={flower.id} flower={flower} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
