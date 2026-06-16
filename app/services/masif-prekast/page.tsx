"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Images,
  ZoomIn,
  Layers,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// VERİ YAPISI
// Fotoğrafları public/images/prodekor/{is-adi}/ klasörüne koy
// coverImage ve images dizisindeki yolları buna göre güncelle
// ─────────────────────────────────────────────────────────────────────────────
interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  description: string;
  coverImage: string;  // örn: "/images/prodekor/villa-1/cover.jpg"
  images: string[];    // örn: ["/images/prodekor/villa-1/1.jpg", ...]
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "ffff",
    location: "İstanbul",
    year: "2024",
    description: "dddddd",
    coverImage: "/images/prodekor/almanya_neska/1.jpg",
    images: [
      "/images/prodekor/almanya_neska/1.jpg",
      "/images/prodekor/almanya_neska/2.jpg",
      "/images/prodekor/almanya_neska/3.jpg",
      "/images/prodekor/almanya_neska/4.jpg",
      "/images/prodekor/almanya_neska/5.jpg",
    ],
    featured: true,
  },
  {
    id: "2",
    title: "ffff",
    location: "İstanbul",
    year: "2024",
    description: "dddddd",
    coverImage: "/images/prodekor/antalya_kamelya/1.jpg",
    images: [
      "/images/prodekor/antalya_kamelya/1.jpg",
      "/images/prodekor/antalya_kamelya/2.jpg",
      "/images/prodekor/antalya_kamelya/3.jpg",
      "/images/prodekor/antalya_kamelya/4.jpg", 
    ],
    featured: true,
  },
  {
    id: "3",
    title: "ffff",
    location: "İstanbul",
    year: "2024",
    description: "dddddd",
    coverImage: "/images/prodekor/antalya_kemer/1.jpg",
    images: [
      "/images/prodekor/antalya_kemer/1.jpg",
      "/images/prodekor/antalya_kemer/2.jpg",
      "/images/prodekor/antalya_kemer/3.jpg",
      "/images/prodekor/antalya_kemer/4.jpg",
      "/images/prodekor/antalya_kemer/5.jpg",
      "/images/prodekor/antalya_kemer/6.jpg",
    ],
    featured: true,
  },
 
];

// ─────────────────────────────────────────────────────────────────────────────
// LIGHTBOX
// ─────────────────────────────────────────────────────────────────────────────
function Lightbox({
  project,
  startIndex,
  onClose,
}: {
  project: Project;
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const total = project.images.length;

  const goPrev = useCallback(
    () => setIdx((i) => (i - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setIdx((i) => (i + 1) % total),
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor: "rgba(14,16,18,0.98)" }}
    >
      {/* ── Top bar ── */}
      <div
        className="flex items-center justify-between px-6 py-4 shrink-0"
        style={{ borderBottom: "1px solid #2E3138" }}
      >
        <div>
          <p className="text-sm font-black" style={{ color: "#F0EDE8" }}>
            {project.title}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#8A8F98" }}>
            {project.location} · {project.year}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Counter */}
          <span
            className="text-xs font-bold tabular-nums px-3 py-1"
            style={{ backgroundColor: "#22262C", color: "#C8964F", border: "1px solid #2E3138" }}
          >
            {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 flex items-center justify-center transition-all duration-150"
            style={{ border: "1px solid #2E3138", color: "#8A8F98" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8964F"; e.currentTarget.style.color = "#C8964F"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2E3138"; e.currentTarget.style.color = "#8A8F98"; }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* ── Main image area ── */}
      <div className="flex-1 relative flex items-center justify-center px-16 py-6 min-h-0">
        {/* Image */}
        <div className="relative w-full h-full max-w-5xl max-h-full">
          <Image
            key={idx}
            src={project.images[idx]}
            alt={`${project.title} fotoğraf ${idx + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        </div>

        {/* Prev button */}
        <button
          onClick={goPrev}
          aria-label="Önceki fotoğraf"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center transition-all duration-150"
          style={{ backgroundColor: "#1C1F24", border: "1px solid #2E3138", color: "#8A8F98" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8964F"; e.currentTarget.style.color = "#C8964F"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2E3138"; e.currentTarget.style.color = "#8A8F98"; }}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next button */}
        <button
          onClick={goNext}
          aria-label="Sonraki fotoğraf"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center transition-all duration-150"
          style={{ backgroundColor: "#C8964F", border: "1px solid #C8964F", color: "#1C1F24" }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#D9A85E"; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#C8964F"; }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* ── Thumbnail strip ── */}
      <div
        className="shrink-0 px-6 py-4 flex items-center gap-2 overflow-x-auto"
        style={{ borderTop: "1px solid #2E3138", backgroundColor: "#1C1F24" }}
      >
        {project.images.map((img, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Fotoğraf ${i + 1}`}
            className="relative shrink-0 overflow-hidden transition-all duration-150"
            style={{
              width: "72px",
              height: "52px",
              border: i === idx ? "2px solid #C8964F" : "2px solid transparent",
              opacity: i === idx ? 1 : 0.45,
              backgroundColor: "#22262C",
            }}
          >
            <Image
              src={img}
              alt={`Küçük resim ${i + 1}`}
              fill
              className="object-cover"
              sizes="72px"
            />
          </button>
        ))}

        {/* Keyboard hint */}
        <span
          className="ml-auto shrink-0 text-[10px] uppercase tracking-widest"
          style={{ color: "#3E4148" }}
        >
          ← → tuşları ile gezin · ESC kapat
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROJECT CARD
// ─────────────────────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <article
      className="group flex flex-col cursor-pointer"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #D6D2CA" }}
      onClick={() => onOpen(project)}
    >
      {/* Cover */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "4/3", backgroundColor: "#22262C" }}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />{project.coverImage}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ backgroundColor: "rgba(20,22,24,0.55)" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
          >
            <ZoomIn size={13} />
            {project.images.length} Fotoğraf
          </div>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <span
            className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider px-2 py-1"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
          >
            Öne Çıkan
          </span>
        )}

        {/* Image count chip */}
        <div
          className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1"
          style={{ backgroundColor: "rgba(20,22,24,0.8)", color: "#F0EDE8" }}
        >
          <Images size={11} style={{ color: "#C8964F" }} />
          <span className="text-[10px] font-bold">{project.images.length}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-5">
        <h2
          className="text-base font-black tracking-tight leading-snug"
          style={{ color: "#1C1F24" }}
        >
          {project.title}
        </h2>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "#8A8F98" }}
        >
          {project.description}
        </p>

        {/* Meta row */}
        <div
          className="flex items-center gap-4 pt-3 mt-1"
          style={{ borderTop: "1px solid #E8E4DE" }}
        >
          <span className="flex items-center gap-1.5 text-[11px]" style={{ color: "#B0ACA6" }}>
            <MapPin size={11} style={{ color: "#C8964F" }} />
            {project.location}
          </span>
          <span className="flex items-center gap-1.5 text-[11px]" style={{ color: "#B0ACA6" }}>
            <Calendar size={11} style={{ color: "#C8964F" }} />
            {project.year}
          </span>
          <span
            className="ml-auto text-[11px] font-bold flex items-center gap-1 transition-colors duration-150"
            style={{ color: "#C8964F" }}
          >
            Fotoğrafları Gör
            <ArrowRight size={11} />
          </span>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ANA SAYFA
// ─────────────────────────────────────────────────────────────────────────────
export default function ProdekorProjectsPage() {
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const openLightbox = (p: Project) => setLightboxProject(p);
  const closeLightbox = () => setLightboxProject(null);

  return (
    <>
      <main style={{ backgroundColor: "#F0EDE8", minHeight: "100vh" }}>
        {/* ── Page header ── */}
        <section style={{ backgroundColor: "#1C1F24" }}>
          <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

          <div className="px-6 md:px-20 py-16 md:py-20">
            {/* Breadcrumb */}
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-10 transition-colors duration-150"
              style={{ color: "#3E4148" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#3E4148")}
            >
              <ArrowLeft size={13} />
              Tüm Markalar
            </Link>

            <div className="flex items-start gap-5">
              {/* Icon */}
              <div
                className="shrink-0 w-14 h-14 flex items-center justify-center mt-1"
                style={{ backgroundColor: "#C8964F15", border: "1px solid #C8964F30" }}
              >
                <Layers size={26} style={{ color: "#C8964F" }} />
              </div>

              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-2"
                  style={{ color: "#C8964F" }}
                >
                  Alçı Sistemleri
                </span>
                <h1
                  className="font-black tracking-tight leading-[1.05] mb-3"
                  style={{ color: "#F0EDE8", fontSize: "clamp(32px, 5vw, 52px)" }}
                >
                  Prodekor
                  <br />
                  <span style={{ color: "#C8964F" }}>Projelerimiz</span>
                </h1>
                <p
                  className="text-sm leading-relaxed max-w-lg"
                  style={{ color: "#8A8F98" }}
                >
                  Prodekor markamızla tamamlanan iç mekan alçı uygulamalarından seçkiler. Fotoğrafları görmek için projeye tıklayın.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div
              className="flex items-center gap-8 mt-10 pt-8"
              style={{ borderTop: "1px solid #2E3138" }}
            >
              <div>
                <span className="text-2xl font-black" style={{ color: "#C8964F" }}>
                  {PROJECTS.length}
                </span>
                <span className="text-xs uppercase tracking-widest ml-2" style={{ color: "#8A8F98" }}>
                  Proje
                </span>
              </div>
              <div
                className="w-px h-8"
                style={{ backgroundColor: "#2E3138" }}
              />
              <div>
                <span className="text-2xl font-black" style={{ color: "#C8964F" }}>
                  {PROJECTS.reduce((a, p) => a + p.images.length, 0)}
                </span>
                <span className="text-xs uppercase tracking-widest ml-2" style={{ color: "#8A8F98" }}>
                  Fotoğraf
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Project grid ── */}
        <section className="px-6 md:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={openLightbox}
              />
            ))}
          </div>
        </section>

        {/* ── Bottom bar ── */}
        <div
          className="px-6 md:px-20 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: "1px solid #D6D2CA", backgroundColor: "#1C1F24" }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
            style={{ color: "#8A8F98" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8A8F98")}
          >
            <ArrowLeft size={13} />
            Tüm Markalara Dön
          </Link>

          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D9A85E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C8964F")}
          >
            Teklif Al
            <ArrowRight size={13} />
          </Link>
        </div>
      </main>

      {/* ── Lightbox ── */}
      {lightboxProject && (
        <Lightbox
          project={lightboxProject}
          startIndex={0}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}