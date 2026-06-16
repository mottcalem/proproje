"use client";

import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

const directContacts = [
  {
    icon: Phone,
    label: "Bizi Arayın",
    value: "+90 532 059 73 26",
    href: "tel:+905320597326",
  },
  {
    icon: Mail,
    label: "E-posta Gönderin",
    value: "info@proprojeyapi.com.tr",
    href: "mailto:info@proprojeyapi.com.tr",
  },
  {
    icon: MapPin,
    label: "Adresimiz",
    value: "İnönü Mahallesi On Sekizinci Sokak No:32/D Kastamonu / Türkiye",
    href: null,
  },
  {
    icon: Clock,
    label: "Çalışma Saatleri",
    value: "Pzt–Cts  09:00–19:00",
    href: null,
  },
];

export default function ContactSection() {
  return (
    <section style={{ backgroundColor: "#1C1F24" }} className="relative" id="contact">
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
          <span
            className="text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "#C8964F" }}
          >
            İletişim
          </span>
        </div>

        <h2
          className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-6"
          style={{ color: "#F0EDE8" }}
        >
          Bize
          <span style={{ color: "#C8964F" }}> Ulaşın.</span>
        </h2>
        <p
          className="text-sm leading-relaxed max-w-lg mb-16"
          style={{ color: "#8A8F98" }}
        >
          Sorularınız, projeleriniz veya bayilik talepleriniz için aşağıdaki
          kanallardan bize doğrudan ulaşabilirsiniz.
        </p>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {directContacts.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div
                className="group flex flex-col gap-4 p-7 h-full transition-all duration-200"
                style={{ backgroundColor: "#22262C", border: "1px solid #2E3138" }}
                onMouseEnter={(e) => {
                  if (href) e.currentTarget.style.borderColor = "#C8964F40";
                }}
                onMouseLeave={(e) => {
                  if (href) e.currentTarget.style.borderColor = "#2E3138";
                }}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 flex items-center justify-center"
                    style={{ backgroundColor: "#C8964F15" }}
                  >
                    <Icon size={20} style={{ color: "#C8964F" }} />
                  </div>
                  {href && (
                    <ArrowUpRight
                      size={15}
                      style={{ color: "#3E4148" }}
                      className="transition-colors duration-200 group-hover:text-[#C8964F]"
                    />
                  )}
                </div>
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-widest mb-1.5"
                    style={{ color: "#8A8F98" }}
                  >
                    {label}
                  </p>
                  <p className="text-sm font-bold leading-snug" style={{ color: "#F0EDE8" }}>
                    {value}
                  </p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} className="block">
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}