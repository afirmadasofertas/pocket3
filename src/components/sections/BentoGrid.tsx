"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const CARDS = [
  {
    id: "01",
    video:
      "https://www-cdn.djiits.com/reactor/assets/_next/static/videos/cf1ff797-29a0-4d7a-afc4-659fa592dbde.webm",
    tag: "4K / 120fps",
    title: "Be a\nSlow-Mo-Pro",
    body: "Shoot in 4K/120fps to capture experiences in dynamic and incredibly smooth detail — magnify every moment in slow motion.",
    area: "c1",
    gradient: false,
  },
  {
    id: "02",
    video:
      "https://www-cdn.djiits.com/reactor/assets/_next/static/videos/1fbc0ff7-6cce-442b-a4bb-bb670a1d565b.webm",
    tag: "Night Mode",
    title: "Stunning\nnight shots",
    body: "Through specialized image quality optimization, Pocket 3's night shots bring low-light scenes to life with clarity and authentic colors.",
    area: "c2",
    gradient: false,
  },
  {
    id: "03",
    video:
      "https://www-cdn.djiits.com/reactor/assets/_next/static/videos/3e5884eb-730e-45d6-9dbd-560905f9a8e8.mp4",
    tag: "3-Axis Gimbal",
    title: "Ready to\nsteady",
    body: "Three-axis mechanical stabilization keeps the camera steady even in dynamic movements.",
    area: "c3",
    gradient: false,
  },
  {
    id: "04",
    video:
      "https://www-cdn.djiits.com/reactor/assets/_next/static/videos/d9e50d00-57e9-4cf3-9569-2c43bdf3e6a6.webm",
    tag: "ActiveTrack 6.0",
    title: "Be the Star",
    body: "Face Auto-Detect and Dynamic Framing for smooth and cinematic footage with one hand.",
    area: "c4",
    gradient: false,
  },
  {
    id: "05",
    video:
      "https://www-cdn.djiits.com/reactor/assets/_next/static/videos/1a46b9ab-dbc8-494b-8fd3-5965ed5c8351.mp4",
    tag: "Creative Modes",
    title: "Endless Possibilities",
    body: "SpinShot, Motionlapse, digital zoom, Panorama, and much more — all just a few taps away.",
    area: "c5",
    gradient: false,
  },
] as const;

/* ─────────────────────────────────────────
   HOOK — IntersectionObserver
───────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─────────────────────────────────────────
   SECTION
───────────────────────────────────────── */
export default function BentoGrid() {
  const { ref: headRef, visible: headVisible } = useReveal(0.3);

  return (
    <section
      id="features"
      className="bento-section"
      style={{ background: "#080808" }}
    >
      <style>{`
        .bento-section { padding: 96px 0 112px; }
        .bento-container { padding: 0 48px; }
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: 420px 380px 260px;
          grid-template-areas: "c1 c1 c2" "c3 c4 c4" "c5 c5 c5";
          gap: 10px;
        }
        .bento-card { min-height: 100%; }
        @media (max-width: 900px) {
          .bento-section { padding: 64px 0 80px; }
          .bento-container { padding: 0 24px; }
          .bento-grid {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .bento-card { height: 420px; }
        }
      `}</style>
      {/* Section label */}
      <div
        ref={headRef}
        className="bento-container"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          marginBottom: "48px",
          opacity: headVisible ? 1 : 0,
          transform: headVisible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontWeight: 500,
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#E05D26",
            display: "block",
            marginBottom: "12px",
          }}
        >
          Features
        </span>
        <h2
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontWeight: 500,
            fontSize: "clamp(28px, 3.2vw, 44px)",
            letterSpacing: "-0.022em",
            lineHeight: 1.08,
            color: "#f5f5f5",
            margin: "0 auto",
          }}
        >
          Technology you{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #FFD092 0%, #E05D26 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            can feel.
          </span>
        </h2>
      </div>

      <div
        className="bento-container bento-grid"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {CARDS.map((card, i) => (
          <BentoCard key={card.id} card={card} delay={i * 80} />
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   CARD
───────────────────────────────────────── */
function BentoCard({
  card,
  delay,
}: {
  card: (typeof CARDS)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal(0.08);
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pause/play on visibility (perf)
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (visible) vid.play().catch(() => {});
  }, [visible]);

  const isWide = card.area === "c1" || card.area === "c4" || card.area === "c5";

  return (
    <div
      ref={ref}
      className="bento-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridArea: card.area,
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "default",
        background: "#111",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(28px) scale(0.98)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={card.video}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: hovered ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
          willChange: "transform",
        }}
      />

      {/* Mask gradient — bottom fade para legibilidade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: card.area === "c5"
            ? "linear-gradient(to right, rgba(8,8,8,0.80) 0%, rgba(8,8,8,0.40) 40%, transparent 70%)"
            : card.area === "c2"
            ? "linear-gradient(160deg, rgba(8,8,8,0.30) 0%, rgba(8,8,8,0.85) 100%)"
            : "linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.45) 45%, rgba(8,8,8,0.10) 100%)",
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Hover tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.12)",
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: card.area === "c2" ? "flex-end" : "flex-end",
          padding: card.area === "c5" ? "32px 40px" : "28px 28px",
        }}
      >
        {/* Tag */}
        <div style={{ marginBottom: "10px" }}>
          <span
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontWeight: 500,
              fontSize: "10px",
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.55)",
              padding: "3px 8px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(8px)",
            }}
          >
            {card.tag}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontWeight: 500,
            fontSize: card.area === "c1"
              ? "clamp(22px, 2.2vw, 30px)"
              : card.area === "c5"
              ? "clamp(20px, 2vw, 28px)"
              : "clamp(18px, 1.8vw, 22px)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 8px 0",
            whiteSpace: "pre-line",
            ...(card.gradient
              ? {
                  background:
                    "linear-gradient(135deg, #FFD092 0%, #E05D26 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }
              : { color: "#ffffff" }),
          }}
        >
          {card.title}
        </h3>

        {/* Body */}
        {card.body && (
          <p
            style={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontWeight: 400,
              fontSize: "13px",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.50)",
              margin: 0,
              maxWidth: card.area === "c5" ? "440px" : "280px",
              opacity: hovered ? 1 : 0.75,
              transform: hovered ? "translateY(0)" : "translateY(4px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            {card.body}
          </p>
        )}
      </div>

      {/* Border glow on hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "20px",
          border: hovered
            ? "1px solid rgba(255,208,146,0.22)"
            : "1px solid rgba(255,255,255,0.06)",
          transition: "border-color 0.4s ease",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
