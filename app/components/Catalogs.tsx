"use client";

import { FileText, ArrowUpRight, Download, Layers, Blocks, Feather, PanelTop } from "lucide-react";

const catalogs = [
  {
    id: "prodekor",
    icon: Layers,
    brand: "Prodekor",
    category: "Alçı Sistemleri",
    description:
      "İç mekân alçı sistemleri, uygulama teknikleri ve teknik özellikler.",
    pages: "24 Sayfa",
    year: "2024",
    pdfUrl: "/catalogs/prodekor-katalog.pdf",
    accent: "#C8964F",
  },
  {
    id: "masif-prekast",
    icon: Blocks,
    brand: "Masif Prekast",
    category: "Klasik Prekast",
    description:
      "Standart prekast elemanlar, boyut tabloları ve statik yük değerleri.",
    pages: "36 Sayfa",
    year: "2024",
    pdfUrl: "/catalogs/masif-prekast-katalog.pdf",
    accent: "#C8964F",
  },
  {
    id: "hafif-prekast",
    icon: Feather,
    brand: "Hafifletilmiş Prekast",
    category: "Ar-Ge Ürünü",
    description:
      "Özgün hafifletilmiş sistem; ağırlık karşılaştırmaları, montaj kılavuzu ve test sonuçları.",
    pages: "28 Sayfa",
    year: "2024",
    pdfUrl: "/catalogs/hafif-prekast-katalog.pdf",
    accent: "#C8964F",
    badge: "Yeni",
  },
  {
    id: "pro-piyer",
    icon: PanelTop,
    brand: "Pro Piyer",
    category: "Cephe Sistemleri",
    description:
      "Cephe kaplama sistemleri, renk & doku seçenekleri ve uygulama detayları.",
    pages: "20 Sayfa",
    year: "2024",
    pdfUrl: "/catalogs/propiyer-katalog.pdf",
    accent: "#C8964F",
  },
];

export default function CatalogsSection() {
  return (
    <section style={{ backgroundColor: "#F0EDE8" }} className="relative" id="catalogs">
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
              <span
                className="text-xs font-bold uppercase tracking-[0.3em]"
                style={{ color: "#C8964F" }}
              >
                Kataloglarımız
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05]"
              style={{ color: "#1C1F24" }}
            >
              Markalarımızın
              <br />
              <span style={{ color: "#C8964F" }}>Teknik Dosyaları</span>
            </h2>
          </div>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "#8A8F98" }}
          >
            Her markamıza ait teknik katalogları indirebilir, detaylı ürün
            bilgilerine ve uygulama kılavuzlarına ulaşabilirsiniz.
          </p>
        </div>

        {/* Catalog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ backgroundColor: "#D6D2CA" }}>
          {catalogs.map((cat) => {
            const Icon = cat.icon;
            return (
              <a
                key={cat.id}
                href={cat.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between p-8 transition-colors duration-200"
                style={{ backgroundColor: "#FFFFFF", minHeight: "280px" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#1C1F24";
                  e.currentTarget.querySelectorAll("[data-light]").forEach(
                    (el) => ((el as HTMLElement).style.color = "#F0EDE8")
                  );
                  e.currentTarget.querySelectorAll("[data-muted]").forEach(
                    (el) => ((el as HTMLElement).style.color = "#8A8F98")
                  );
                  e.currentTarget.querySelectorAll("[data-meta]").forEach(
                    (el) => ((el as HTMLElement).style.borderColor = "#2E3138")
                  );
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#FFFFFF";
                  e.currentTarget.querySelectorAll("[data-light]").forEach(
                    (el) => ((el as HTMLElement).style.color = "#1C1F24")
                  );
                  e.currentTarget.querySelectorAll("[data-muted]").forEach(
                    (el) => ((el as HTMLElement).style.color = "#8A8F98")
                  );
                  e.currentTarget.querySelectorAll("[data-meta]").forEach(
                    (el) => ((el as HTMLElement).style.borderColor = "#E8E4DE")
                  );
                }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 flex items-center justify-center"
                      style={{ backgroundColor: "#C8964F15" }}
                    >
                      <Icon size={20} style={{ color: "#C8964F" }} />
                    </div>
                    <div>
                      <p
                        className="text-[10px] font-bold uppercase tracking-widest"
                        style={{ color: "#C8964F" }}
                      >
                        {cat.category}
                      </p>
                      {cat.badge && (
                        <span
                          className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5"
                          style={{
                            backgroundColor: "#C8964F",
                            color: "#1C1F24",
                          }}
                        >
                          {cat.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Arrow icon — shows on hover via CSS group */}
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "#C8964F" }}
                  />
                </div>

                {/* Brand name */}
                <div className="flex-1">
                  <h3
                    data-light
                    className="text-2xl font-black tracking-tight mb-3 transition-colors duration-200"
                    style={{ color: "#1C1F24" }}
                  >
                    {cat.brand}
                  </h3>
                  <p
                    data-muted
                    className="text-sm leading-relaxed transition-colors duration-200"
                    style={{ color: "#8A8F98" }}
                  >
                    {cat.description}
                  </p>
                </div>

                {/* Bottom meta */}
                <div
                  data-meta
                  className="flex items-center justify-between mt-8 pt-5 transition-colors duration-200"
                  style={{ borderTop: "1px solid #E8E4DE" }}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: "#8A8F98" }}>
                      <FileText size={13} style={{ color: "#C8964F" }} />
                      {cat.pages}
                    </span>
                    <span className="text-xs" style={{ color: "#8A8F98" }}>
                      {cat.year}
                    </span>
                  </div>

                  <span
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                    style={{ color: "#C8964F" }}
                  >
                    <Download size={13} />
                    PDF İndir
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom strip */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 mt-px p-6"
          style={{ backgroundColor: "#1C1F24" }}
        >
          <p className="text-xs leading-relaxed" style={{ color: "#8A8F98" }}>
            Kataloglar PDF formatındadır. Görüntülemek için Adobe Acrobat veya
            uyumlu bir PDF okuyucu gereklidir.
          </p>
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "#C8964F" }}
          >
            © {new Date().getFullYear()} — Tüm Hakları Saklıdır
          </span>
        </div>
      </div>
    </section>
  );
}
