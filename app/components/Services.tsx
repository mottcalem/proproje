"use client";

import { useState } from "react";
import {
  Layers,
  Blocks,
  Feather,
  PanelTop,
  ArrowRight,
  CheckCircle2,
  Star,
  ChartBar
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "prodekor",
    icon: Layers,
    tag: "Alçı Sistemleri",
    name: "Prodekor",
    tagline: "Bugüne kadar alçı dekorasyonunda ticari boyuttan daha önemli olarak gördüğümüz nokta, kaliteli ve estetik duruş oldu. Bugün için her zaman geçmişimizin tarihi dokularını kaybetmeden modern çizgiler arasında alçıyı ve prekastı, sanatla, tasarımlarımızı harmanlayı uyguladık.",
    description:
      "Yüksek dayanımlı alçı sistemlerimizle iç mekânlarda estetik ve işlevselliği bir arada sunuyoruz. Konut, otel ve ticari yapılarda uyguladığımız Prodekor sistemi; hızlı uygulama, düzgün yüzey ve uzun ömür garantisi sunar.",
    features: [
      "Çatlama ve dökülmeye karşı dirençli formül",
      "Hızlı kuruma süresi",
      "Ses yalıtımı destekli uygulama seçenekleri",
      "Her türlü iç yüzeye uyumlu",
    ],
    badge: null,
  },
  {
    id: "masif-prekast",
    icon: Blocks,
    tag: "Klasik Prekast",
    name: "Masif Prekast",
    tagline: "Kanıtlanmış sağlamlık, yılların uygulaması.",
    description:
      "Onlarca yıllık birikim ve fabrika üretiminin disipliniyle üretilen masif prekast elemanlarımız; köprü, bina ve altyapı projelerinde standart çözüm olarak tercih edilmektedir.",
    features: [
      "Fabrikada kontrollü üretim",
      "Yüksek basınç dayanımı",
      "Taşıma ve montaj kolaylığı",
      "TS EN standartlarına uygunluk",
    ],
    badge: null,
  },
  {
    id: "hafifletilmis-prekast",
    icon: Feather,
    tag: "Yenilikçi Prekast",
    name: "Hafifletilmiş Prekast",
    tagline: "Klasiğin rakibi, kendi buluşumuz. Klasik prekast'a göre binaya yük bindirmeyen uygulaması ve montajı çok daha kolay modern prekast sistemi",
    description:
      "Kendi Ar-Ge sürecimizde geliştirdiğimiz hafifletilmiş prekast sistemi; masif prekastan %30'a kadar daha hafif olmasına rağmen eşdeğer dayanım sunar. Hem zamandan hem maliyetten tasarruf ettiren özgün bir çözüm.",
    features: [
      "Masife kıyasla %30 daha hafif",
      "Eşdeğer yapısal dayanım",
      "Daha hızlı montaj ve lojistik avantajı",
      "Özgün patent sürecinde",
    ],
    badge: "Özel Geliştirme",
  },
  {
    id: "pro-piyer",
    icon: ChartBar,
    tag: "Hızlı piyer",
    name: "Propiyer",
    tagline: "XPS muadili ürünlere göre daha kaliteli.",
    description:
      "maliyeti olmadan imal edilebilme olanağı sunar ayrıca, uygulanabilirliği hızlı ve kolay",
    features: [
      "Masife kıyasla %30 daha hafif",
      "Eşdeğer yapısal dayanım",
      "Daha hızlı montaj ve lojistik avantajı",
      "Özgün patent sürecinde",
    ],
    badge: "Ar-Ge Ürünü",
  },
  {
    id: "pro-levha",
    icon: PanelTop,
    tag: "Cephe Sistemleri",
    name: "Pro Levha",
    tagline: "Cepheye yeni bir dil. Blok blok ve renk renk cephe kaplamada hız ve estetik açısından çağ atlayan arge ürünümüzü incelemelisiniz.",
    description:
      "Bina cephelerinde estetik ve koruma sağlamak amacıyla geliştirdiğimiz Pro Levha, yüksek hava ve nem direnci ile mimari özgürlük sunmaktadır. Hem yeni yapılara hem de renovasyon projelerine entegre edilebilir.",
    features: [
      "Yüksek nem ve UV direnci",
      "Çeşitli renk ve doku seçenekleri",
      "Mevcut cepheye uygulama imkânı",
      "Hafif yapı, düşük taşıyıcı yük",
    ],
    badge: "Ar-Ge Ürünü",
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState("prodekor");

  const current = services.find((s) => s.id === active)!;
  const Icon = current.icon;

  return (
    <section id="services"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#F0EDE8" }}
    >
      {/* Top border accent */}
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="h-px w-8"
            style={{ backgroundColor: "#C8964F" }}
          />
          <span
            className="text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "#C8964F" }}
          >
            Hizmetlerimiz
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05]"
            style={{ color: "#1C1F24" }}
          >
            Ürettiğimiz
            <br />
            <span style={{ color: "#C8964F" }}>Çözümler</span>
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "#8A8F98" }}
          >
            Standart ürünlerden kendi geliştirdiğimiz sistemlere kadar dört ana
            alanda hizmet veriyoruz.
          </p>
        </div>

        {/* Tab selectors */}
        <div className="flex flex-wrap gap-2 mb-12">
          {services.map((s) => {
            const TabIcon = s.icon;
            const isActive = s.id === active;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className="flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-200"
                style={{
                  backgroundColor: isActive ? "#1C1F24" : "transparent",
                  color: isActive ? "#F0EDE8" : "#8A8F98",
                  border: isActive
                    ? "2px solid #1C1F24"
                    : "2px solid #D6D2CA",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = "#1C1F24";
                    e.currentTarget.style.color = "#1C1F24";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = "#D6D2CA";
                    e.currentTarget.style.color = "#8A8F98";
                  }
                }}
              >
                <TabIcon size={15} />
                {s.name}
                {s.badge && (
                  <span
                    className="text-[10px] px-2 py-0.5 font-bold"
                    style={{
                      backgroundColor: isActive ? "#C8964F" : "#C8964F20",
                      color: isActive ? "#1C1F24" : "#C8964F",
                    }}
                  >
                    {s.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div
          key={active}
          className="grid grid-cols-1 lg:grid-cols-5 gap-0"
          style={{
            border: "1px solid #D6D2CA",
            backgroundColor: "#FFFFFF",
          }}
        >
          {/* Left — visual identity strip */}
          <div
            className="lg:col-span-2 p-10 flex flex-col justify-between"
            style={{ backgroundColor: "#1C1F24", minHeight: "360px" }}
          >
            <div>
              {/* Service tag */}
              <span
                className="text-[10px] font-bold uppercase tracking-[0.3em]"
                style={{ color: "#C8964F" }}
              >
                {current.tag}
              </span>

              {/* Big icon */}
              <div className="my-8">
                <Icon
                  size={56}
                  strokeWidth={1.2}
                  style={{ color: "#C8964F" }}
                />
              </div>

              <h3
                className="text-4xl font-black tracking-tight mb-3"
                style={{ color: "#F0EDE8" }}
              >
                {current.name}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#8A8F98" }}
              >
                {current.tagline}
              </p>
            </div>

            {/* Badge if special product */}
            {current.badge && (
              <div
                className="mt-8 inline-flex items-center gap-2 px-4 py-2 self-start"
                style={{
                  border: "1px solid #C8964F40",
                  backgroundColor: "#C8964F10",
                }}
              >
                <Star size={12} style={{ color: "#C8964F" }} />
                <span
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: "#C8964F" }}
                >
                  {current.badge}
                </span>
              </div>
            )}
          </div>

          {/* Right — description & features */}
          <div className="lg:col-span-3 p-10 flex flex-col justify-between">
            <div>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "#5A5A5A", maxWidth: "520px" }}
              >
                {current.description}
              </p>

              {/* Divider */}
              <div
                className="h-px mb-8"
                style={{ backgroundColor: "#E8E4DE" }}
              />

              {/* Feature list */}
              <ul className="space-y-3">
                {current.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: "#C8964F" }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "#1C1F24" }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA row */}
            <div className="flex items-center gap-4 mt-10 pt-8" style={{ borderTop: "1px solid #E8E4DE" }}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-200"
                style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#D9A85E")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#C8964F")
                }
              >
                Teklif Al
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
              <button
                className="text-sm font-semibold underline underline-offset-4 transition-colors duration-200"
                style={{ color: "#8A8F98" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#1C1F24")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "#8A8F98")
                }
              >

                <Link href={`/services/${current.id}`} >
                  Detaylı Bilgi
                </Link>



              </button>
            </div>
          </div>
        </div>

        {/* Bottom mini strip — all services summary */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 mt-px"
          style={{ borderTop: "none" }}
        >
          {services.map((s, i) => {
            const SmIcon = s.icon;
            const isActive = s.id === active;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className="flex items-center gap-3 p-5 text-left transition-colors duration-150"
                style={{
                  backgroundColor: isActive ? "#C8964F10" : "#FAFAF8",
                  borderTop: "1px solid #D6D2CA",
                  borderLeft: i > 0 ? "1px solid #D6D2CA" : "none",
                }}
              >
                <SmIcon
                  size={18}
                  style={{ color: isActive ? "#C8964F" : "#8A8F98", flexShrink: 0 }}
                />
                <div>
                  <p
                    className="text-xs font-bold"
                    style={{ color: isActive ? "#1C1F24" : "#8A8F98" }}
                  >
                    {s.name}
                  </p>
                  <p className="text-[10px]" style={{ color: "#B0ACA6" }}>
                    {s.tag}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
