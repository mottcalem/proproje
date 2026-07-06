"use client";

import { useEffect, useRef, useState } from "react";
import {
  HardHat,
  Award,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  Hammer,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

// ─── Animated counter hook ───────────────────────────────────────────────────
function useCounter(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── Stat item ────────────────────────────────────────────────────────────────
function StatItem({
  target,
  suffix,
  label,
  started,
}: {
  target: number;
  suffix: string;
  label: string;
  started: boolean;
}) {
  const count = useCounter(target, 1800, started);
  return (
    <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <span
        className="text-5xl font-black tracking-tight leading-none"
        style={{ color: "#C8964F" }}
      >
        {count}
        {suffix}
      </span>
      <span
        className="mt-1 text-sm font-medium uppercase tracking-widest"
        style={{ color: "#8A8F98" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: ShieldCheck,
      title: "Güvenlik Önceliğimiz",
      desc: "Her projede TSE ve ISO standartlarına tam uyum, sıfır iş kazası hedefi. Ayrıca TSE onaylı 6 markamızla hizmet etmekten gurur duyuyoruz.",
    },
    {
      icon: Hammer,
      title: "Ustaca İşçilik",
      desc: "Onlarca yıllık deneyimli ekibimizle ham malzemeden bitmiş yapıya kusursuz süreç.",
    },
    {
      icon: Award,
      title: "Kalite Güvencesi",
      desc: "Kullandığımız her malzeme sertifikalı, her aşama bağımsız denetimden geçer.",
    },
  ];

  const highlights = [
    "Binaya değer katan dokunuş",
    "Restorasyon ve güçlendirme projeleri",
    "Hem iç hem dem dış dekorasyon",
    "Proje yönetimi ve danışmanlık",
    "Yurtiçi ve yurt dışı fabrika kurulumu ve işleyişi danışmanlığı",
  ];

  return (
    <section
      id="aboutus"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: "#1C1F24" }}
    >
      {/* Subtle concrete texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none "
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Vertical EST label — signature element */}
      <div
        className="absolute left-0 top-0 bottom-0 hidden w-12 md:flex items-center justify-center"
        style={{ borderRight: "1px solid #2E3138" }}
      >
        <span
          className="text-xs font-bold tracking-[0.35em] uppercase select-none"
          style={{
            color: "#C8964F",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
        >
          EST. 1983
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="ml-0 px-4 py-16 sm:px-6 sm:py-20 md:ml-12 md:px-8 md:py-24 lg:px-16">
          {/* ── Top eyebrow ── */}
          <div className="flex items-center gap-3 mb-8">
            <HardHat size={18} style={{ color: "#C8964F" }} />
            <span
              className="text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: "#C8964F" }}
            >
              Hakkımızda
            </span>
            <div className="h-px w-12" style={{ backgroundColor: "#C8964F" }} />
          </div>

          {/* ── Two-column layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* LEFT — headline + stats */}
            <div>
              <h2
                className="mb-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
                style={{ color: "#F0EDE8" }}
              >
                Temelden
                <br />
                <span style={{ color: "#C8964F" }}>Tavana</span>
                <br />
                Her Detay.
              </h2>


              <h2
                className="mb-6 text-xl font-black leading-[1.2] tracking-tight sm:text-2xl"
                style={{ color: "#F0EDE8" }}
              >
                YILLARI KAPLAYAN KALİTE VE SANAT
              </h2>


              <p
                className="mb-2 max-w-md text-base leading-relaxed"
                style={{ color: "#8A8F98" }}
              >
                1983 yılında başladık deneyimlerimize...
              </p>

              <p
                className="mb-10 max-w-md text-base leading-relaxed"
                style={{ color: "#8A8F98" }}
              >
                Alçıya kalite kattık, sanatla tasarladık ve birçok projelerimizi başarıyla tasarlayıp uyguladık.
                2006 yılında kurduğumuz ticari ortakalığımızın sonunda gelecek nesile daha güzel bir gelecek bırakmak için PROPROJE - PROKAST - PRODEKOR isimlerini tescilledik vede yaptığımız her iş kalemine göre geçmişimizi isimlendirdik ve bugünümüze emin adımlarla geldik.
                PROKAST ile dış cephe prekast uygulamalarına yeni bir boyut kazandırıyoruz. Yükselen projelerinize estetik katan, kaliteli malzeme ile hayal gücünün sınırlarını zorlayan prekasttaki uygulamalarımızla KONUT, OTEL ve AVM gibi projelerinizle çıtasını yükseltip değerlerine değer katıyoruz.
              </p>


              {/* Stats row */}
              <div
                className="grid grid-cols-1 gap-6 border-t border-b py-8 sm:grid-cols-3 sm:gap-8"
                style={{ borderColor: "#2E3138" }}
              >
                <StatItem
                  target={30}
                  suffix="+"
                  label="Yıllık Deneyim"
                  started={inView}
                />
                <StatItem
                  target={140}
                  suffix="+"
                  label="Tamamlanan Proje"
                  started={inView}
                />
                <StatItem
                  target={98}
                  suffix="%"
                  label="Müşteri Memnuniyeti"
                  started={inView}
                />
              </div>

              {/* Highlights */}
              <ul className="mt-8 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={16}
                      style={{ color: "#C8964F", flexShrink: 0 }}
                    />
                    <span className="text-sm" style={{ color: "#F0EDE8" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#services"
                className="group mt-10 inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-200 sm:w-auto sm:justify-start"
                style={{
                  backgroundColor: "#C8964F",
                  color: "#1C1F24",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#D9Aa85E")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#C8964F")
                }
              >
                Projelerimizi Keşfet
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* RIGHT — visual card stack + values */}
            <div className="flex flex-col gap-6">

              <div
                className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]"
                style={{ backgroundColor: "#2E3138" }}
              >
                {/* Replace this div with <Image src="..." fill alt="..." /> */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <Building2 size={48} style={{ color: "#3E4148" }} />
                  <span className="text-xs" style={{ color: "#3E4148" }}>
                    <Image
                      src="/images/aboutus2.jpg"
                      alt="Slider"
                      className="w-full"
                      width={1920}
                      height={1080}
                    />
                  </span>
                </div>

                {/* Floating badge */}
                <div
                  className="absolute bottom-4 left-4 right-4 flex items-center gap-2 px-4 py-2 sm:right-auto"
                  style={{ backgroundColor: "#1C1F24", border: "1px solid #2E3138" }}
                >
                  <Users size={14} style={{ color: "#C8964F" }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#F0EDE8" }}
                  >
                    25 Kişilik Uzman Ekip
                  </span>
                </div>
              </div>

              {/* Value cards */}
              <div className="grid grid-cols-1 gap-4">
                {values.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex flex-col gap-4 p-5 transition-colors duration-200 sm:flex-row"
                    style={{
                      backgroundColor: "#22262C",
                      border: "1px solid #2E3138",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.borderColor = "#C8964F40")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.borderColor = "#2E3138")
                    }
                  >
                    <div
                      className="shrink-0 w-10 h-10 flex items-center justify-center"
                      style={{ backgroundColor: "#C8964F15" }}
                    >
                      <Icon size={18} style={{ color: "#C8964F" }} />
                    </div>
                    <div>
                      <p
                        className="text-sm font-bold mb-1"
                        style={{ color: "#F0EDE8" }}
                      >
                        {title}
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: "#8A8F98" }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
