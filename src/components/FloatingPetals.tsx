"use client";

// Cherry-blossom petal shapes — two layered paths per petal
const PETAL_A = "M10,2 C13,2 18,7 18,13 C18,20 14,25 10,27 C6,25 2,20 2,13 C2,7 7,2 10,2Z";
const PETAL_B = "M10,6 C12,6 15,9 15,13 C15,18 12,22 10,23 C8,22 5,18 5,13 C5,9 8,6 10,6Z";

const COLORS = ["#F4D0E0", "#E8B4C8", "#F0C4D8", "#F8DDE8", "#DDA8C4"];

// Fixed deterministic petal configs — no Math.random to avoid hydration mismatch
const PETALS = [
  { left: 5,  size: 12, dur: 16, delay: 0,    dx:  70, rot: 280, color: 0 },
  { left: 13, size: 9,  dur: 20, delay: 3.5,  dx: -60, rot: 340, color: 1 },
  { left: 22, size: 15, dur: 14, delay: 7,    dx:  90, rot: 260, color: 2 },
  { left: 31, size: 10, dur: 18, delay: 1.5,  dx: -80, rot: 310, color: 3 },
  { left: 40, size: 13, dur: 22, delay: 5,    dx:  50, rot: 390, color: 4 },
  { left: 48, size: 8,  dur: 17, delay: 9,    dx: -40, rot: 270, color: 0 },
  { left: 57, size: 14, dur: 15, delay: 2.5,  dx:  80, rot: 350, color: 1 },
  { left: 65, size: 11, dur: 19, delay: 6.5,  dx: -70, rot: 300, color: 2 },
  { left: 73, size: 9,  dur: 21, delay: 4,    dx:  60, rot: 380, color: 3 },
  { left: 80, size: 13, dur: 16, delay: 11,   dx: -50, rot: 250, color: 4 },
  { left: 88, size: 10, dur: 24, delay: 8,    dx:  40, rot: 320, color: 0 },
  { left: 94, size: 12, dur: 13, delay: 0.5,  dx: -90, rot: 290, color: 1 },
  { left: 18, size: 8,  dur: 26, delay: 13,   dx:  55, rot: 360, color: 2 },
  { left: 60, size: 11, dur: 18, delay: 15.5, dx: -65, rot: 310, color: 3 },
  { left: 35, size: 9,  dur: 23, delay: 17,   dx:  45, rot: 270, color: 4 },
];

interface FloatingPetalsProps {
  fixed?: boolean;  // true = fixed to viewport (page-wide), false = absolute (hero-only)
  opacity?: number;
  count?: number;
}

export default function FloatingPetals({
  fixed = false,
  opacity = 0.6,
  count = 15,
}: FloatingPetalsProps) {
  const petals = PETALS.slice(0, count);

  return (
    <div
      aria-hidden
      style={{
        position: fixed ? "fixed" : "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: fixed ? 3 : 2,
      }}
    >
      {petals.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: "-50px",
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.4,
            opacity,
            animation: `petal-rise ${p.dur}s ${p.delay}s infinite linear`,
            ["--petal-dx" as string]: `${p.dx}px`,
            ["--petal-r" as string]: `${p.rot}deg`,
          }}
        >
          <svg viewBox="0 0 20 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d={PETAL_A} fill={COLORS[p.color]} />
            <path d={PETAL_B} fill="#fff" opacity="0.3" />
            {/* Tiny center dot */}
            <circle cx="10" cy="13" r="1.2" fill={COLORS[(p.color + 2) % 5]} opacity="0.6" />
          </svg>
        </div>
      ))}
    </div>
  );
}
