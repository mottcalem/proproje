"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";

// ─── Slide data ────────────────────────────────────────────────────────────────
// imgSrc: /images/slide-1.jpg gibi public klasöründeki fotoğraflarını ekle
const slides = [
  {
    id: 1,
    imgSrc: "/images/slides/slide-1.jpg",
    eyebrow: "30+ Yıllık Deneyim",
    headline: "Temelden Tavana\nHer Detay.",
    sub: "Konut, ticari yapı ve altyapıdan Ar-Ge ürünlerine uzanan geniş yelpazede güvenilir çözümler.",
    cta: { label: "Hakkımızda", href: "#aboutus" },
    ctaSecondary: { label: "Projelerimiz", href: "#services" },
    accentLine: "Türkiye Geneli Hizmet",
  },
  {
    id: 2,
    imgSrc: "/images/slides/slide-2.jpg",
    eyebrow: "Yeni Nesil Ürün",
    headline: "Hafifletilmiş\nPrekast.",
    sub: "Masif prekastan %30 daha hafif, %40 daha uygun maliyetli. Kendi Ar-Ge sürecimizde geliştirilen özgün sistem.",
    cta: { label: "Ürünü İncele", href: "/services/hafifletilmis-prekast" },
    ctaSecondary: { label: "Kataloglar", href: "#catalogs" },
    accentLine: "Ar-Ge & Patent Sürecinde",
  },
  {
    id: 3,
    imgSrc: "/images/slides/slide-3.jpg",
    eyebrow: "Cephe Sistemleri",
    headline: "Pro Levha ile\nCepheye Yeni Dil.",
    sub: "Yüksek nem ve UV direnciyle geliştirilen Pro Levha; hem yeni yapılara hem de renovasyon projelerine uyum sağlar.",
    cta: { label: "Pro Levha", href: "/services/pro-levha" },
    ctaSecondary: null,
    accentLine: "Özel Geliştirme Ürünü",
  },
  {
    id: 4,
    imgSrc: "/images/slides/slide-4.jpg",
    eyebrow: "Bayilik Fırsatı",
    headline: "Bayi Ağımıza\nKatılın.",
    sub: "Türkiye genelinde büyüyen bayi ağımızda bölgesel münhasır satış hakkıyla yer alın.",
    cta: { label: "Başvur", href: "/dealership" },
    ctaSecondary: { label: "Detaylı Bilgi", href: "#hakkimizda" },
    accentLine: "2+ Aktif Bayi · 81 İl Hedefi",
  },
];

const AUTO_INTERVAL = 6000;

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animating, setAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number, dir: "next" | "prev" = "next") => {
      if (animating) return;
      setDirection(dir);
      setPrev(current);
      setAnimating(true);
      setProgress(0);
      setTimeout(() => {
        setCurrent(index);
        setPrev(null);
        setAnimating(false);
      }, 300);
    },
    [animating, current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, "next");
  }, [current, goTo]);

  const prev_ = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, "prev");
  }, [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, AUTO_INTERVAL);
    return () => clearInterval(timerRef.current!);
  }, [paused, next]);

  // Progress bar
  useEffect(() => {
    if (paused) return;
    setProgress(0);
    progressRef.current = setInterval(() => {
      setProgress((p) => Math.min(p + 100 / (AUTO_INTERVAL / 50), 100));
    }, 50);
    return () => clearInterval(progressRef.current!);
  }, [current, paused]);

  const slide = slides[current];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: "600px", maxHeight: "900px", backgroundColor: "#1C1F24" }}
    >
      {/* ── Background images ── */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity"
          style={{
            opacity: i === current ? 1 : 0,
            transitionDuration: "400ms",
            transitionTimingFunction: "ease-in-out",
          }}
        >
          {/* Replace div with Image when real photos are available */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: i % 2 === 0 ? "#22262C" : "#1A1D22" }}
          />
          <Image src={s.imgSrc} alt={s.headline} fill className="object-cover" priority={i === 0} /> 

          {/* Overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(20,22,24,0.92) 0%, rgba(20,22,24,0.65) 55%, rgba(20,22,24,0.15) 100%)",
            }}
          />
          {/* Bottom fade */}
          <div
            className="absolute inset-x-0 bottom-0 h-48"
            style={{
              background: "linear-gradient(to top, #141618 0%, transparent 100%)",
            }}
          />
        </div>
      ))}

      {/* ── Decorative vertical lines ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.04 }}>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{ left: `${(i + 1) * (100 / 7)}%`, backgroundColor: "#F0EDE8" }}
          />
        ))}
      </div>

      {/* ── Left accent bar ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 pointer-events-none"
        style={{ backgroundColor: "#C8964F" }}
      />

      {/* ── Content ── */}
      <div className="absolute inset-0 flex items-center px-12 md:px-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div
            key={`eyebrow-${current}`}
            className="flex items-center gap-3 mb-6"
            style={{ animation: "fadeUp 0.5s ease 0.1s both" }}
          >
            <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
            <span
              className="text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: "#C8964F" }}
            >
              {slide.eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1
            key={`h1-${current}`}
            className="font-black leading-[1.02] tracking-tight mb-6"
            style={{
              color: "#F0EDE8",
              fontSize: "clamp(40px, 7vw, 80px)",
              whiteSpace: "pre-line",
              animation: "fadeUp 0.55s ease 0.18s both",
            }}
          >
            {slide.headline}
          </h1>

          {/* Sub */}
          <p
            key={`sub-${current}`}
            className="leading-relaxed mb-10 max-w-lg"
            style={{
              color: "#8A8F98",
              fontSize: "clamp(13px, 1.4vw, 16px)",
              animation: "fadeUp 0.6s ease 0.26s both",
            }}
          >
            {slide.sub}
          </p>

          {/* CTAs */}
          <div
            key={`cta-${current}`}
            className="flex flex-wrap items-center gap-4"
            style={{ animation: "fadeUp 0.65s ease 0.34s both" }}
          >
            <a
              href={slide.cta.href}
              className="group inline-flex items-center gap-2 px-7 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-200"
              style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#D9A85E")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C8964F")
              }
            >
              {slide.cta.label}
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            {slide.ctaSecondary && (
              <a
                href={slide.ctaSecondary.href}
                className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-200"
                style={{
                  color: "#F0EDE8",
                  border: "1px solid #3E4148",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#C8964F";
                  e.currentTarget.style.color = "#C8964F";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#3E4148";
                  e.currentTarget.style.color = "#F0EDE8";
                }}
              >
                {slide.ctaSecondary.label}
              </a>
            )}
          </div>

          {/* Accent line */}
          {slide.accentLine && (
            <p
              key={`accent-${current}`}
              className="mt-8 text-xs uppercase tracking-widest"
              style={{ color: "#3E4148", animation: "fadeUp 0.7s ease 0.42s both" }}
            >
              — {slide.accentLine}
            </p>
          )}
        </div>
      </div>

      {/* ── Slide counter (right side vertical) ── */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
        <span
          className="text-xs font-black tabular-nums"
          style={{ color: "#C8964F", writingMode: "vertical-rl" }}
        >
          {String(current + 1).padStart(2, "0")}
        </span>
        <div
          className="w-px flex-1"
          style={{ backgroundColor: "#2E3138", height: "64px" }}
        />
        <span
          className="text-xs tabular-nums"
          style={{ color: "#3E4148", writingMode: "vertical-rl" }}
        >
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {/* ── Controls ── */}
      <div className="absolute bottom-10 left-12 md:left-24 flex items-center gap-4">
        {/* Prev */}
        <button
          onClick={prev_}
          aria-label="Önceki slayt"
          className="w-12 h-12 cursor-pointer flex items-center justify-center transition-all duration-200"
          style={{
            backgroundColor: "transparent",
            border: "1px solid #2E3138",
            color: "#8A8F98",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#C8964F";
            e.currentTarget.style.color = "#C8964F";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#2E3138";
            e.currentTarget.style.color = "#8A8F98";
          }}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Sonraki slayt"
          className="w-12 h-12 flex cursor-pointer items-center justify-center transition-all duration-200"
          style={{
            backgroundColor: "#C8964F",
            border: "1px solid #C8964F",
            color: "#1C1F24",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#D9A85E")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#C8964F")
          }
        >
          <ChevronRight size={20} />
        </button>

        {/* Pause / Play */}
        <button
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Oynat" : "Duraklat"}
          className="w-12 h-12 cursor-pointer flex items-center justify-center transition-all duration-200"
          style={{
            backgroundColor: "transparent",
            border: "1px solid #2E3138",
            color: "#8A8F98",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#C8964F";
            e.currentTarget.style.color = "#C8964F";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#2E3138";
            e.currentTarget.style.color = "#8A8F98";
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-2 ml-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? "next" : "prev")}
              aria-label={`Slayt ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width: i === current ? "24px" : "6px",
                height: "6px",
                backgroundColor: i === current ? "#C8964F" : "#2E3138",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ backgroundColor: "#2E3138" }}
      >
        <div
          className="h-full transition-none"
          style={{
            width: `${progress}%`,
            backgroundColor: "#C8964F",
            transition: paused ? "none" : "width 50ms linear",
          }}
        />
      </div>

      {/* ── CSS Animations ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}