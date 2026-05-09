"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { letterContent } from "../data/content";

// ===================================
// 💌 EMOTIONAL LETTER — Typewriter-style reading experience
// ===================================

function TypewriterText({ text, speed = 30, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView || isStarted) return;

    const startTimer = setTimeout(() => {
      setIsStarted(true);
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [isInView, text, speed, delay, isStarted]);

  return (
    <span ref={ref}>
      {displayedText}
      {isStarted && displayedText.length < text.length && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: "1em",
            background: "var(--soft-pink)",
            marginLeft: 2,
            animation: "blink 1s infinite",
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </span>
  );
}

export default function LetterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Split letter body into paragraphs
  const paragraphs = letterContent.body.split("\n\n");

  return (
    <section
      id="letter"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, #FFF8F2 0%, var(--cream) 50%, var(--cream-deep) 100%)",
      }}
    >
      <div style={{ maxWidth: 700, width: "100%", zIndex: 2, position: "relative" }}>
        {/* Section title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 40 }}
        >
          <h2 className="heading-lg" style={{ marginBottom: 12 }}>
            A Letter From My Heart
          </h2>
          <p
            className="body-md"
            style={{
              color: "var(--warm-brown-light)",
              fontStyle: "italic",
              fontFamily: "var(--font-heading)",
            }}
          >
            Words I&apos;ve always wanted to say
          </p>
        </motion.div>

        {/* Letter paper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="letter-paper"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.3rem",
              color: "var(--warm-brown)",
              marginBottom: 28,
            }}
          >
            {letterContent.greeting}
          </motion.p>

          {/* Letter body paragraphs with fade-in */}
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
              viewport={{ once: true, margin: "-30px" }}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1rem",
                color: "var(--warm-brown-light)",
                lineHeight: 2,
                marginBottom: 20,
              }}
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Closing */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            style={{ marginTop: 36, textAlign: "right" }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                color: "var(--warm-brown)",
                fontStyle: "italic",
                marginBottom: 8,
              }}
            >
              {letterContent.closing}
            </p>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                color: "var(--soft-pink-deep)",
              }}
            >
              {letterContent.signature}
            </p>
          </motion.div>

          {/* Decorative corner flourish */}
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
              opacity: 0.2,
            }}
          >
            <path
              d="M5 35 Q5 20, 20 15 Q10 25, 15 35"
              stroke="var(--golden)"
              strokeWidth="1.5"
              fill="none"
            />
            <circle cx="20" cy="12" r="2" fill="var(--golden)" opacity="0.5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
