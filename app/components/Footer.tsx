"use client";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Layers,
  Blocks,
  Feather,
  PanelTop,
  Handshake,
} from "lucide-react";
import Image from "next/image";

const brands = [
  { icon: Layers, name: "Prodekor", sub: "Alçı Sistemleri", href: "#prodekor" },
  { icon: Blocks, name: "Masif Prekast", sub: "Klasik Prekast", href: "#masif-prekast" },
  { icon: Feather, name: "Hafifletilmiş Prekast", sub: "Ar-Ge Ürünü", href: "#hafif-prekast", badge: true },
  { icon: PanelTop, name: "Pro Levha", sub: "Cephe Sistemleri", href: "#pro-levha" },
];

const quickLinks = [
  { label: "Hakkımızda", href: "#aboutus" },
  { label: "Hizmetlerimiz", href: "#services" },
  { label: "SSS", href: "#faq" },
  { label: "Kataloglar", href: "#catalogs" },
  { label: "Bayilik", href: "#dealership" },
  { label: "İletişim", href: "#contact" },
];

const contactItems = [
  { icon: MapPin, value: "Kastamonu Ofisimiz: İnönü Mahallesi On Sekizinci Sokak No:32/D Kastamonu / Türkiye" },
  { icon: MapPin, value: "Kastamonu Fabrikamız: Devrekani / Kastamonu" },
  { icon: Phone, value: "+90 532 059 73 26" },
  { icon: Mail, value: "info@proprojeyapi.com.tr" },
];

const socials = [
  { icon: Handshake, label: "Instagram", href: "https://www.instagram.com/proprojeyapiinsaat/" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#141618" }}>
      {/* Top gold bar */}
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      {/* Main footer grid */}
      <div className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── Col 1: Brand ── */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 mb-6 group w-fit">
              <div
                className="w-10 h-10 flex items-center justify-center"
                // style={{ backgroundColor: "#C8964F" }}
              >
                <Image alt="" width={100} height={100} src="/logo6.png" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-base font-black tracking-tight"
                  style={{ color: "#F0EDE8" }}
                >
                  PROPROJE YAPI
                </span>
                <span
                  className="text-[9px] font-bold uppercase tracking-[0.25em]"
                  style={{ color: "#C8964F" }}
                >
                  İNŞAAT
                </span>
              </div>
            </a>

            <p
              className="text-xs leading-relaxed mb-8"
              style={{ color: "#5A5A5A" }}
            >
              1983'den bu yana inşaat sektöründe güvenilir çözümler üretiyoruz.
              Ar-Ge'den sahaya uzanan yolculuğumuzda kalite hiç değişmedi.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  className="w-9 h-9 flex items-center justify-center transition-colors duration-200"
                  style={{
                    backgroundColor: "#22262C",
                    border: "1px solid #2E3138",
                    color: "#5A5A5A",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#C8964F15";
                    e.currentTarget.style.borderColor = "#C8964F40";
                    e.currentTarget.style.color = "#C8964F";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#22262C";
                    e.currentTarget.style.borderColor = "#2E3138";
                    e.currentTarget.style.color = "#5A5A5A";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* EST badge */}
            <div
              className="mt-8 inline-flex items-center gap-2 px-3 py-1.5"
              style={{ border: "1px solid #2E3138" }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "#C8964F" }}
              />
              <span
                className="text-[10px] font-bold uppercase tracking-[0.25em]"
                style={{ color: "#5A5A5A" }}
              >
                Est. 1983
              </span>
            </div>
          </div>

          {/* ── Col 2: Markalar ── */}
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.25em] mb-6"
              style={{ color: "#C8964F" }}
            >
              Markalarımız
            </p>
            <ul className="space-y-0">
              {brands.map(({ icon: Icon, name, sub, href, badge }) => (
                <li key={name}>
                  <a
                    href={href}
                    className="flex items-center gap-3 py-3 group transition-colors duration-150"
                    style={{ borderBottom: "1px solid #1E2124" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.querySelectorAll("[data-name]").forEach(
                        (el) => ((el as HTMLElement).style.color = "#C8964F")
                      );
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.querySelectorAll("[data-name]").forEach(
                        (el) => ((el as HTMLElement).style.color = "#8A8F98")
                      );
                    }}
                  >
                    <Icon size={15} style={{ color: "#C8964F", flexShrink: 0 }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          data-name
                          className="text-xs font-bold transition-colors duration-150"
                          style={{ color: "#8A8F98" }}
                        >
                          {name}
                        </span>
                        {badge && (
                          <span
                            className="text-[8px] font-bold uppercase px-1.5 py-0.5"
                            style={{
                              backgroundColor: "#C8964F20",
                              color: "#C8964F",
                            }}
                          >
                            Ar-Ge
                          </span>
                        )}
                      </div>
                      <span
                        className="text-[10px]"
                        style={{ color: "#3E4148" }}
                      >
                        {sub}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={13}
                      style={{ color: "#2E3138", flexShrink: 0 }}
                      className="group-hover:text-[#C8964F] transition-colors duration-150"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Hızlı Linkler ── */}
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.25em] mb-6"
              style={{ color: "#C8964F" }}
            >
              Hızlı Erişim
            </p>
            <ul className="space-y-1">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-2 py-2 text-xs font-semibold transition-colors duration-150"
                    style={{ color: "#5A5A5A" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#5A5A5A")}
                  >
                    <div
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ backgroundColor: "#C8964F" }}
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: İletişim ── */}
          <div>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.25em] mb-6"
              style={{ color: "#C8964F" }}
            >
              İletişim
            </p>
            <ul className="space-y-4 mb-8">
              {contactItems.map(({ icon: Icon, value }) => (
                <li key={value} className="flex items-start gap-3">
                  <Icon
                    size={14}
                    className="mt-0.5 shrink-0"
                    style={{ color: "#C8964F" }}
                  />
                  <span className="text-xs leading-relaxed" style={{ color: "#5A5A5A" }}>
                    {value}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#iletisim"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
              style={{ backgroundColor: "#C8964F", color: "#141618" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#D9A85E")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C8964F")
              }
            >
              Mesaj Gönder
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", backgroundColor: "#1E2124" }} />

      {/* Bottom bar */}
      <div className="px-8 md:px-20 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-[11px]" style={{ color: "#3E4148" }}>
          © {year} PROPROJE YAPI — Tüm hakları saklıdır.
        </p>

        <div className="flex items-center gap-6">
          {["Gizlilik Politikası", "Kullanım Koşulları", "KVKK"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[11px] transition-colors duration-150"
              style={{ color: "#3E4148" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#3E4148")}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
