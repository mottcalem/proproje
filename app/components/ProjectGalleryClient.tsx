"use client";

import Image from "next/image";
import {
  ArrowRight,
  Blocks,
  Building2,
  Factory,
  Layers,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

type BrandData = {
  title: string;
  folder: string;
  accent: string;
  images: string[];
  hasProjects: boolean;
};

type ProjectGalleryClientProps = {
  brands: BrandData[];
  initialBrandTitle: string;
};

export default function ProjectGalleryClient({
  brands,
  initialBrandTitle,
}: ProjectGalleryClientProps) {
  const [activeBrandTitle, setActiveBrandTitle] = useState(initialBrandTitle);

  const activeBrand =
    brands.find((brand) => brand.title === activeBrandTitle) ?? brands[0];

  const allBrandsLabel = "Hepsi";
  const isAllSelected = activeBrandTitle === allBrandsLabel;

  const visibleBrands = isAllSelected
    ? brands
    : brands.filter((brand) => brand.title === activeBrandTitle);

  const brandIcons: Record<string, typeof PanelsTopLeft> = {
    Prodekor: PanelsTopLeft,
    "Masif Prekast": Building2,
    "Hafifletilmiş Prekast": Layers,
    "Pro Piyer": Factory,
    "Pro Levha": Blocks,
  };

  return (
    <section
      id="work-and-references"
      className="relative overflow-hidden border-y border-[#2E3138]"
      style={{ backgroundColor: "#111315" }}
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#C8964F]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#C8964F]">
                Projelerimiz
              </span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[#F0EDE8] sm:text-4xl lg:text-5xl">
              <span className="text-[#C8964F]">Projelerimiz</span>
            </h2>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveBrandTitle(allBrandsLabel)}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300"
            style={{
              backgroundColor: isAllSelected ? "#C8964F" : "transparent",
              color: isAllSelected ? "#111315" : "#F0EDE8",
              borderColor: isAllSelected ? "#C8964F" : "#2E3138",
            }}
          >
            <PanelsTopLeft size={14} />
            {allBrandsLabel}
          </button>

          {brands.map((brand) => {
            const isActive = brand.title === activeBrandTitle;
            const Icon = brandIcons[brand.title] ?? PanelsTopLeft;

            return (
              <button
                key={brand.title}
                onClick={() => setActiveBrandTitle(brand.title)}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300"
                style={{
                  backgroundColor: isActive ? "#C8964F" : "transparent",
                  color: isActive ? "#111315" : "#F0EDE8",
                  borderColor: isActive ? "#C8964F" : "#2E3138",
                }}
              >
                <Icon size={14} />
                {brand.title}
              </button>
            );
          })}
        </div>

        <div className="mb-6 rounded-[1.5rem] border border-[#2E3138] bg-[#1C1F24]/80 p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C8964F]">
                Seçili marka
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#F0EDE8]">
                {isAllSelected ? "Tüm markalar" : activeBrand.title}
              </h3>
            </div>
            <p className="text-sm text-[#8A8F98]">
              {isAllSelected ? "Tüm markalara ait projeleri birlikte görüntüle" : activeBrand.accent}
            </p>
          </div>
        </div>

        {visibleBrands.some((brand) => brand.hasProjects) ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleBrands.flatMap((brand) =>
              brand.images.map((image, imageIndex) => (
                <div
                  key={`${brand.title}-${imageIndex}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-[#2E3138] bg-[#1C1F24] shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={image}
                      alt={`${brand.title} projesi ${imageIndex + 1}`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101215] via-[#101215]/20 to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F0EDE8]">
                      {brand.title}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-[#2E3138] bg-[#1C1F24]/80 p-10 text-center text-[#8A8F98]">
            Bu markaya ait proje eklenmemiştir.
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 rounded-[1.5rem] border border-[#2E3138] bg-[#1C1F24]/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-[#C8964F]/20 bg-[#C8964F]/10 p-3 text-[#C8964F]">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F0EDE8]">
                Projelerin detaylarını keşfetmek ister misiniz?
              </p>
              <p className="text-sm text-[#8A8F98]">
                Hedeflerinize uygun çözümlerimizle birlikte bir sonraki adımı planlayalım.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C8964F]/30 bg-[#C8964F] px-5 py-3 text-sm font-semibold text-[#111315] transition-all duration-300 hover:bg-[#D9A95D]"
          >
            İletişime geç
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
