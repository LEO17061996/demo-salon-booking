"use client";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Dịch Vụ", href: "#dich-vu" },
  { label: "Đặt Lịch", href: "#dat-lich" },
  { label: "Bảng Giá", href: "#bang-gia" },
  { label: "Liên Hệ", href: "#footer" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logoColor = scrolled ? "var(--plum)" : "#fff";
  const linkColor = scrolled ? "var(--text-mid)" : "rgba(255,255,255,0.88)";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: "background 0.5s, box-shadow 0.5s",
        background: scrolled ? "rgba(253,248,251,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        boxShadow: scrolled ? "0 1px 30px rgba(26,8,18,0.06)" : "none",
        borderBottom: scrolled ? "1px solid rgba(196,149,106,0.12)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: logoColor,
              transition: "color 0.4s",
            }}
          >
            ✦ Bella Salon &amp; Spa
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: "36px" }}>
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: linkColor,
                textDecoration: "none",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--rose-gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}
            >
              {l.label}
            </a>
          ))}

          <a
            href="#dat-lich"
            style={{
              padding: "10px 26px",
              borderRadius: "30px",
              background: scrolled ? "var(--rose)" : "rgba(255,255,255,0.18)",
              border: "1px solid",
              borderColor: scrolled ? "transparent" : "rgba(255,255,255,0.4)",
              backdropFilter: "blur(8px)",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
              transition: "background 0.4s, opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Đặt Lịch
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: scrolled ? "var(--text-mid)" : "#fff",
            padding: "8px",
          }}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
            {menuOpen ? (
              <path strokeLinecap="round" d="M4 4 L18 18 M18 4 L4 18" />
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
                <line x1="3" y1="17" x2="21" y2="17" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(253,248,251,0.97)",
            backdropFilter: "blur(20px)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-mid)",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#dat-lich"
            onClick={() => setMenuOpen(false)}
            style={{
              padding: "12px",
              borderRadius: "30px",
              background: "var(--rose)",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              textAlign: "center",
              color: "#fff",
              textDecoration: "none",
              letterSpacing: "0.1em",
            }}
          >
            Đặt Lịch Ngay
          </a>
        </div>
      )}
    </nav>
  );
}
