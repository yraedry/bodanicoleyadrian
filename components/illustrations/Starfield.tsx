"use client";

const pseudo = (n: number) => ((Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;

const STARS = Array.from({ length: 100 }, (_, i) => ({
  left: `${(pseudo(i * 3) * 100).toFixed(2)}%`,
  top: `${(pseudo(i * 3 + 1) * 100).toFixed(2)}%`,
  size: `${(pseudo(i * 3 + 2) * 2 + 1).toFixed(1)}px`,
  delay: `${(pseudo(i * 7) * 7).toFixed(1)}s`,
  duration: `${(pseudo(i * 11) * 5 + 4).toFixed(1)}s`,
  opacity: (pseudo(i * 13) * 0.5 + 0.3).toFixed(2),
  slow: i % 6 === 0,
}));

export default function Starfield({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} overflow-hidden`} aria-hidden="true">
      {STARS.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: s.opacity,
            animation: `${s.slow ? "twinkle-slow" : "twinkle"} ${s.duration} ${s.delay} ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
