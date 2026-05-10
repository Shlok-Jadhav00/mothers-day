"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { mothers } from "../data/content";

function MotherCard({ mother, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
      className="card-warm"
      style={{
        maxWidth: 420,
        width: "100%",
        textAlign: "center",
        borderTop: `3px solid ${mother.accent}`,
      }}
    >
      {/* Photo */}
      <motion.div
        style={{
          width: 130,
          height: 130,
          borderRadius: "50%",
          margin: "0 auto 24px",
          background: `linear-gradient(135deg, ${mother.accent}40, ${mother.accent}20)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          border: `3px solid ${mother.accent}50`,
          position: "relative",
        }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        {mother.photo && !imgError ? (
          <Image
            src={mother.photo}
            alt={mother.name}
            fill
            style={{ objectFit: "cover" }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 48,
            }}
          >
            💐
          </div>
        )}
      </motion.div>

      {/* Name */}
      <h3
        className="heading-md"
        style={{
          marginBottom: 16,
          fontFamily: "var(--font-display)",
          color: "var(--warm-brown)",
        }}
      >
        {mother.name}
      </h3>

      {/* Decorative line */}
      <div
        style={{
          width: 40,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${mother.accent}, transparent)`,
          margin: "0 auto 20px",
          borderRadius: 1,
        }}
      />

      {/* Message */}
      <p
        className="body-md"
        style={{
          color: "var(--warm-brown-light)",
          lineHeight: 1.8,
          marginBottom: 20,
          fontStyle: "italic",
        }}
      >
        &ldquo;{mother.message}&rdquo;
      </p>

      {/* Memory */}
      <div
        style={{
          background: `${mother.accent}10`,
          borderRadius: 16,
          padding: "16px 20px",
          borderLeft: `3px solid ${mother.accent}40`,
        }}
      >
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--warm-brown-light)",
            lineHeight: 1.6,
            fontFamily: "var(--font-heading)",
          }}
        >
          ✨ {mother.memory}
        </p>
      </div>
    </motion.div>
  );
}

export default function MothersSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="mothers"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, var(--cream-deep) 0%, var(--cream) 50%, var(--cream-deep) 100%)",
      }}
    >
      <div style={{ maxWidth: 1200, width: "100%", zIndex: 2, position: "relative" }}>
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 60 }}
        >
          <h2 className="heading-lg" style={{ marginBottom: 12 }}>
            The Three Hearts That Made Me
          </h2>
          <p
            className="body-md"
            style={{
              color: "var(--warm-brown-light)",
              fontStyle: "italic",
              fontFamily: "var(--font-heading)",
            }}
          >
            Each of you holds a special place in my heart
          </p>
        </motion.div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          {mothers.map((mother, index) => (
            <MotherCard key={mother.id} mother={mother} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
