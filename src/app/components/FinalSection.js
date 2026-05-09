"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { finalContent } from "../data/content";

// ===================================
// 🙏 FINAL PAGE — Gratitude and closure
// ===================================

function GlowingParticle({ index, total }) {
  const angle = (index / total) * Math.PI * 2;
  const radius = 100 + Math.random() * 80;
  const size = 3 + Math.random() * 5;
  const duration = 4 + Math.random() * 4;
  const delay = Math.random() * 3;

  return (
    <motion.div
      animate={{
        opacity: [0, 0.6, 0],
        scale: [0.5, 1.2, 0.5],
        x: [
          Math.cos(angle) * radius * 0.5,
          Math.cos(angle) * radius,
          Math.cos(angle) * radius * 0.7,
        ],
        y: [
          Math.sin(angle) * radius * 0.5,
          Math.sin(angle) * radius,
          Math.sin(angle) * radius * 0.7,
        ],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        background: `hsl(${340 + Math.random() * 40}, 70%, ${75 + Math.random() * 15}%)`,
        top: "50%",
        left: "50%",
        filter: "blur(1px)",
      }}
    />
  );
}

export default function FinalSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      id="final"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, var(--cream-deep) 0%, var(--cream) 30%, #FFF5F0 70%, var(--cream) 100%)",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(500px, 80vw)",
          height: "500px",
          background: "radial-gradient(ellipse, rgba(248,187,208,0.12) 0%, transparent 60%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Floating particles */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 300,
          height: 300,
          pointerEvents: "none",
        }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <GlowingParticle key={i} index={i} total={20} />
        ))}
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.5 }}
        style={{
          textAlign: "center",
          zIndex: 2,
          position: "relative",
          maxWidth: 600,
          padding: "0 20px",
        }}
      >
        {/* Heart icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          style={{ marginBottom: 32 }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--soft-pink)" opacity="0.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </motion.div>

        {/* Thank You headline */}
        <motion.h2
          className="display-text"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            marginBottom: 24,
            background: "linear-gradient(135deg, var(--warm-brown), var(--warm-brown-light))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {finalContent.headline}
        </motion.h2>

        {/* Main message */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
            color: "var(--warm-brown)",
            fontStyle: "italic",
            marginBottom: 20,
            lineHeight: 1.6,
          }}
        >
          &ldquo;{finalContent.message}&rdquo;
        </motion.p>

        {/* Sub message */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="body-lg"
          style={{
            color: "var(--warm-brown-light)",
            fontFamily: "var(--font-heading)",
            marginBottom: 40,
            lineHeight: 1.8,
          }}
        >
          {finalContent.subMessage}
        </motion.p>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 1.4 }}
          style={{
            width: 80,
            height: 1,
            background: "linear-gradient(90deg, transparent, var(--soft-pink), transparent)",
            margin: "0 auto 32px",
          }}
        />

        {/* Dedication */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.7 }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.05rem",
            color: "var(--dusty-rose)",
            fontStyle: "italic",
            marginBottom: 48,
          }}
        >
          {finalContent.dedication}
        </motion.p>

        {/* Final heart flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 0.6, scale: 1 } : {}}
          transition={{ duration: 1, delay: 2 }}
        >
          <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
            <path
              d="M2 8 Q8 2, 16 8 Q24 2, 30 8"
              stroke="var(--soft-pink)"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
          style={{
            marginTop: 80,
            fontSize: "0.8rem",
            color: "var(--dusty-rose)",
            opacity: 0.6,
          }}
        >
          Made with ❤️ and gratitude
        </motion.p>
      </motion.div>
    </section>
  );
}
