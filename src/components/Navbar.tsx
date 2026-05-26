"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Dịch Vụ", href: "#dich-vu" },
    { label: "Đặt Lịch", href: "#dat-lich" },
    { label: "Bảng Giá", href: "#bang-gia" },
    { label: "Liên Hệ", href: "#footer" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
        >
          ✨ Bella Salon &amp; Spa
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-[#8B4B7A]"
              style={{ color: scrolled ? "#2D1B2E" : "white" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#dat-lich"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#8B4B7A" }}
          >
            Đặt Lịch Ngay
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          style={{ color: scrolled ? "#2D1B2E" : "white" }}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-4 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#2D1B2E] hover:text-[#8B4B7A]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#dat-lich"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-2 rounded-full text-sm font-semibold text-white text-center"
            style={{ backgroundColor: "#8B4B7A" }}
          >
            Đặt Lịch Ngay
          </a>
        </div>
      )}
    </nav>
  );
}
