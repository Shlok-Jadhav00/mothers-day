"use client";

import { motion } from "framer-motion";
import { landingContent } from "../data/content";

// ===================================
// 🏠 LANDING SECTION — First impression
// ===================================

export default function LandingSection({ onStart }) {
  return (
    <section
      id="landing"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, var(--cream) 0%, var(--cream-deep) 100%)",
        position: "relative",
        textAlign: "center",
      }}
    >
      {/* Soft ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(600px, 90vw)",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(248,187,208,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        style={{ position: "relative", zIndex: 2, maxWidth: 600 }}
      >
        {/* Decorative flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ marginBottom: 24 }}
        >
          <svg width="60" height="30" viewBox="0 0 60 30" fill="none" style={{ margin: "0 auto" }}>
            <path
              d="M5 25 Q15 5, 30 15 Q45 5, 55 25"
              stroke="var(--soft-pink)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="30" cy="12" r="3" fill="var(--soft-pink)" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="display-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{
            marginBottom: 20,
            background: "linear-gradient(135deg, var(--warm-brown), var(--warm-brown-light))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {landingContent.headline}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="body-lg"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{
            color: "var(--warm-brown-light)",
            fontStyle: "italic",
            fontFamily: "var(--font-heading)",
            marginBottom: 48,
            lineHeight: 1.8,
          }}
        >
          {landingContent.subtitle}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className="btn-primary"
          onClick={onStart}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {landingContent.buttonText}
        </motion.button>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          style={{ marginTop: 60 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--dusty-rose)" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
