"use client";

import { MapPin, Phone, Mail, CheckCircle2, ArrowUpRight } from "lucide-react";

const perks = [
  "Bölgesel münhasır satış hakkı",
  "Teknik eğitim ve saha desteği",
  "Özel bayi fiyat avantajı",
  "Pazarlama materyalleri desteği",
  "Öncelikli stok ve hızlı teslimat",
];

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
];

export default function DealershipSection() {
  return (
    <section style={{ backgroundColor: "#1C1F24" }} className="relative" id="dealership">
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
          <span
            className="text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "#C8964F" }}
          >
            Bayilik
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* ── Left col — info ── */}
          <div className="lg:col-span-2">
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-6"
              style={{ color: "#F0EDE8" }}
            >
              Bayi
              <br />
              Ağımıza
              <br />
              <span style={{ color: "#C8964F" }}>Katılın.</span>
            </h2>

            <p
              className="text-sm leading-relaxed mb-10"
              style={{ color: "#8A8F98" }}
            >
              Türkiye genelinde güçlenen bayi ağımızda yerinizi alın. Bölgenizde
              münhasır satış hakkıyla markalarımızı temsil edin, teknik
              desteğimizden yararlanın.
            </p>

            <ul className="space-y-3 mb-12">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0"
                    style={{ color: "#C8964F" }}
                  />
                  <span className="text-sm" style={{ color: "#F0EDE8" }}>
                    {p}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stat strip */}
            <div
              className="grid grid-cols-2 gap-px"
              style={{ backgroundColor: "#2E3138" }}
            >
              {[
                { num: "2+", label: "Aktif Bayi" },
                { num: "81", label: "İl Hedefi" },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className="flex flex-col p-5"
                  style={{ backgroundColor: "#22262C" }}
                >
                  <span className="text-3xl font-black" style={{ color: "#C8964F" }}>
                    {num}
                  </span>
                  <span
                    className="text-xs uppercase tracking-widest mt-1"
                    style={{ color: "#8A8F98" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right col — iletişim bilgileri (form yok) ── */}
          <div className="lg:col-span-3">
            <div
              className="px-8 py-5 flex items-center gap-3"
              style={{ backgroundColor: "#22262C", border: "1px solid #2E3138", borderBottom: "none" }}
            >
              <span
                className="text-sm font-bold uppercase tracking-wider"
                style={{ color: "#F0EDE8" }}
              >
                Bayilik Başvurusu İçin İletişim
              </span>
            </div>

            <div
              className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
              style={{ backgroundColor: "#22262C", border: "1px solid #2E3138" }}
            >
              {directContacts.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <div
                    className="group flex flex-col gap-4 p-6 h-full transition-all duration-200"
                    style={{ backgroundColor: "#1C1F24", border: "1px solid #2E3138" }}
                    onMouseEnter={(e) => {
                      if (href) e.currentTarget.style.borderColor = "#C8964F40";
                    }}
                    onMouseLeave={(e) => {
                      if (href) e.currentTarget.style.borderColor = "#2E3138";
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className="w-10 h-10 flex items-center justify-center"
                        style={{ backgroundColor: "#C8964F15" }}
                      >
                        <Icon size={18} style={{ color: "#C8964F" }} />
                      </div>
                      {href && (
                        <ArrowUpRight
                          size={14}
                          style={{ color: "#3E4148" }}
                          className="transition-colors duration-200 group-hover:text-[#C8964F]"
                        />
                      )}
                    </div>
                    <div>
                      <p
                        className="text-[10px] font-bold uppercase tracking-widest mb-1"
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

              {/* Note */}
              <div className="sm:col-span-2 mt-2">
                <p className="text-xs leading-relaxed" style={{ color: "#3E4148" }}>
                  Bayilik başvurunuz için yukarıdaki telefon veya e-posta
                  adresinden bize ulaşabilirsiniz. Şirket bilgilerinizi ve
                  bulunduğunuz şehri iletmeniz değerlendirme sürecini
                  hızlandıracaktır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}