"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { galleryPhotos } from "../data/content";

// ===================================
// 📸 PHOTO GALLERY — Polaroid scrapbook memories
// ===================================

function PolaroidCard({ photo, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotate: photo.rotation }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotate: photo.rotation }
          : {}
      }
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        rotate: 0,
        scale: 1.05,
        zIndex: 10,
        transition: { duration: 0.3 },
      }}
      style={{
        background: "white",
        padding: "12px 12px 48px 12px",
        borderRadius: 6,
        boxShadow: "0 4px 20px rgba(93, 64, 55, 0.08)",
        cursor: "pointer",
        position: "relative",
        width: "100%",
        maxWidth: 260,
      }}
    >
      {/* Photo area */}
      <div
        style={{
          width: "100%",
          aspectRatio: "4/3",
          borderRadius: 3,
          overflow: "hidden",
          background: `linear-gradient(135deg, var(--cream-deep) 0%, var(--warm-beige) 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 
          REPLACE: Add your photos to /public/images/ and update the
          paths in src/app/data/content.js → galleryPhotos array
        */}
        <div
          style={{
            fontSize: 40,
            opacity: 0.4,
          }}
        >
          📷
        </div>
      </div>

      {/* Caption */}
      <p
        style={{
          position: "absolute",
          bottom: 14,
          left: 12,
          right: 12,
          textAlign: "center",
          fontFamily: "var(--font-heading)",
          fontSize: "0.85rem",
          color: "var(--warm-brown-light)",
          fontStyle: "italic",
        }}
      >
        {photo.caption}
      </p>

      {/* Tape decoration */}
      <div
        style={{
          position: "absolute",
          top: -6,
          left: "50%",
          transform: "translateX(-50%) rotate(-2deg)",
          width: 50,
          height: 16,
          background: "rgba(212, 165, 116, 0.25)",
          borderRadius: 2,
        }}
      />
    </motion.div>
  );
}

export default function GallerySection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="gallery"
      className="section-wrapper"
      style={{
        background: "linear-gradient(180deg, var(--cream-deep) 0%, var(--cream) 50%, #FFF8F2 100%)",
      }}
    >
      <div style={{ maxWidth: 1000, width: "100%", zIndex: 2, position: "relative" }}>
        {/* Section title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <h2 className="heading-lg" style={{ marginBottom: 12 }}>
            Memories We Treasure
          </h2>
          <p
            className="body-md"
            style={{
              color: "var(--warm-brown-light)",
              fontStyle: "italic",
              fontFamily: "var(--font-heading)",
            }}
          >
            Moments frozen in time, forever close to my heart
          </p>
        </motion.div>

        {/* Photo grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 32,
            justifyItems: "center",
            padding: "0 16px",
          }}
        >
          {galleryPhotos.map((photo, index) => (
            <PolaroidCard key={photo.id} photo={photo} index={index} />
          ))}
        </div>

        {/* Decorative scrapbook element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            marginTop: 48,
            fontFamily: "var(--font-heading)",
            color: "var(--dusty-rose)",
            fontSize: "0.9rem",
            fontStyle: "italic",
          }}
        >
          ✿ Every photo is a chapter of love ✿
        </motion.div>
      </div>
    </section>
  );
}
