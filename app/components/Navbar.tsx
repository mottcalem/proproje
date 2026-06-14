"use client";

import { useState, useEffect } from "react";
import { Menu, X, HardHat, ChevronDown } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Hakkımızda", href: "/#aboutus" },
  { label: "Hizmetler", href: "/#services" },
  {
    label: "Markalar",
    href: "/#services",
    children: [
      { label: "Prodekor", href: "/services/prodekor", sub: "Alçı Sanatı" },
      { label: "Masif Prekast", href: "/services/masif-prekast", sub: "Klasik Prekast" },
      { label: "Hafifletilmiş Prekast", href: "/services/hafif-prekast", sub: "Ar-Ge Ürünü" },
      { label: "Pro Piyer", href: "/services/pro-piyer", sub: "Cephe Sistemleri" },
      { label: "Pro Levha", href: "/services/pro-levha", sub: "Cephe Kaplaması" },
    ],
  },
  { label: "SSS", href: "/#faq" },
  { label: "Kataloglar", href: "/#catalogs" },
  { label: "Bayilik", href: "/#dealership" },
  { label: "İletişim", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const close = () => setDropdownOpen(false);
    if (dropdownOpen) window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [dropdownOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "#1C1F24F5" : "#1C1F24",
          borderBottom: scrolled ? "1px solid #2E3138" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="px-8 md:px-16 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-3 shrink-0 group"
          >
            <div
              className="w-9 h-9 flex items-center justify-center transition-colors duration-200"
              // style={{ backgroundColor: "#C8964F" }}
            >
              <Image alt="" width={100} height={100} src="/logo6.png" />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-sm font-black tracking-tight"
                style={{ color: "#F0EDE8" }}
              >
                PROPROJE YAPI
              </span>
              <span
                className="text-[9px] font-bold uppercase tracking-[0.2em]"
                style={{ color: "#C8964F" }}
              >
                İnşaat
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDropdownOpen((v) => !v);
                  }}
                >
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
                    style={{ color: dropdownOpen ? "#C8964F" : "#8A8F98" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#C8964F")
                    }
                    onMouseLeave={(e) => {
                      if (!dropdownOpen)
                        e.currentTarget.style.color = "#8A8F98";
                    }}
                  >
                    {link.label}
                    <ChevronDown
                      size={12}
                      style={{
                        transform: dropdownOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.2s",
                      }}
                    />
                  </button>

                  {/* Dropdown */}
                  {dropdownOpen && (
                    <div
                      className="absolute top-full left-0 mt-1 w-56 py-1"
                      style={{
                        backgroundColor: "#22262C",
                        border: "1px solid #2E3138",
                      }}
                    >
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="flex flex-col px-4 py-3 transition-colors duration-150 group/item"
                          style={{ borderBottom: "1px solid #2E3138" }}
                          onClick={() => setDropdownOpen(false)}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "#1C1F24")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = "transparent")
                          }
                        >
                          <span
                            className="text-xs font-bold"
                            style={{ color: "#F0EDE8" }}
                          >
                            {child.label}
                          </span>
                          <span
                            className="text-[10px] mt-0.5"
                            style={{ color: "#C8964F" }}
                          >
                            {child.sub}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
                  style={{ color: "#8A8F98" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8A8F98")}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#iletisim"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
              style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#D9A85E")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C8964F")
              }
            >
              İletişim
            </a>

            <button
              className="lg:hidden flex items-center justify-center w-9 h-9 transition-colors duration-150"
              style={{ color: "#F0EDE8" }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menüyü aç/kapat"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="lg:hidden"
            style={{
              backgroundColor: "#1C1F24",
              borderTop: "1px solid #2E3138",
            }}
          >
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    className="w-full flex items-center justify-between px-8 py-4 text-xs font-bold uppercase tracking-wider"
                    style={{
                      color: "#8A8F98",
                      borderBottom: "1px solid #2E3138",
                    }}
                    onClick={() => setMobileDropdownOpen((v) => !v)}
                  >
                    {link.label}
                    <ChevronDown
                      size={12}
                      style={{
                        transform: mobileDropdownOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.2s",
                        color: "#C8964F",
                      }}
                    />
                  </button>
                  {mobileDropdownOpen &&
                    link.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="flex items-center justify-between pl-12 pr-8 py-3 text-xs font-semibold"
                        style={{
                          color: "#F0EDE8",
                          borderBottom: "1px solid #2E3138",
                          backgroundColor: "#22262C",
                        }}
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.label}
                        <span style={{ color: "#C8964F", fontSize: "10px" }}>
                          {child.sub}
                        </span>
                      </a>
                    ))}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center px-8 py-4 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
                  style={{
                    color: "#8A8F98",
                    borderBottom: "1px solid #2E3138",
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              )
            )}
          </div>
        )}
      </header>

      {/* Spacer for fixed navbar */}
      <div style={{ height: "64px" }} />
    </>
  );
}