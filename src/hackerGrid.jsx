import { useEffect, useRef } from "react";
import gsap from "gsap";

function HackerGrid() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const lines = container.querySelectorAll(".v-line, .h-line");

    // Sab lines ko pehle invisible karo
    gsap.set(lines, { opacity: 0 });

    // Ek ek line fade in karo randomly
    gsap.to(lines, {
      opacity: () => Math.random() * 0.4 + 0.1,
      duration: () => Math.random() * 2 + 1,
      stagger: 0.05,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
    });

  }, []);

  const COLS = 15;
  const ROWS = 10;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        background: "#050505",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Vertical Lines */}
      {Array.from({ length: COLS }).map((_, i) => (
        <div
          key={`v-${i}`}
          className="v-line"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${(i + 1) * (100 / (COLS + 1))}%`,
            width: "1px",
            background: "#00ff41",
          }}
        />
      ))}

      {/* Horizontal Lines */}
      {Array.from({ length: ROWS }).map((_, i) => (
        <div
          key={`h-${i}`}
          className="h-line"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${(i + 1) * (100 / (ROWS + 1))}%`,
            height: "1px",
            background: "#00ff41",
          }}
        />
      ))}
    </div>
  );
}

export default HackerGrid