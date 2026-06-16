"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";

const faqs = [
  {
    id: 1,
    category: "Malzeme",
    question: "EPS kaç dansite ve yanmaz özelliği var mı?",
    answer:
      "Kullanılan EPS 30 dansitede olup yanmaz özelliği bulunmamaktadır. Alev almaya başladığında erir; ancak alev durduğunda yanma da durur. Dolayısıyla ürünümüz için alev yürütmeme özelliği taşıdığını söyleyebiliriz.",
  },
  {
    id: 2,
    category: "Ürün",
    question: "Hafifletilmiş prekast tam olarak nedir?",
    answer:
      "Hafifletilmiş prekast; EPS'nin üzerine yarım santimetre kalınlığında, masif prekastta kullanılan beton harcının birebir aynı özelliğine sahip, kimyasal takviyeli bir harçla oluşturulan özgün bir üründür.",
  },
  {
    id: 3,
    category: "Üretim & Montaj",
    question: "Hafifletilmiş prekastın imalat ve montaj özelliği nasıldır?",
    answer:
      "Üretim bandı ve yarı kalıp sistemiyle çalışan hafifletilmiş prekast, istenilen boyda üretilebilmektedir. Masif prekastta projelendirme ve kalıp süresi geçerken hafifletilmiş prekast imalatı bu sürede tamamlanabilir. Montajda da büyük fark ortaya çıkar: masif prekastta bir ekip günde 8–10 parça montaj yapabilirken hafifletilmiş prekastta bu rakam 3–5 kat artmaktadır.",
  },
  {
    id: 4,
    category: "Fiyat",
    question: "Hafifletilmiş prekastın fiyatı nedir?",
    answer:
      "Hafifletilmiş prekast, masif prekast fiyatına kıyasla %40'a kadar daha uygun maliyetle sunulmaktadır. Hem üretim hem lojistik hem de montaj avantajlarıyla toplam proje maliyetinde ciddi tasarruf sağlar.",
  },
  {
    id: 5,
    category: "Üretim & Montaj",
    question: "Hafifletilmiş prekastın montajı nasıl yapılır?",
    answer:
      "Hafif yapısı sayesinde daha az iş gücüyle montaj mümkündür. Özel yapıştırıcılarla desteklenen montaj süreci, masif prekaста kıyasla çok daha kısa sürede tamamlanır. Bu durum hem iş gücü maliyetini hem de saha süresini önemli ölçüde düşürür.",
  },
  {
    id: 6,
    category: "Ürün",
    question: "Hafifletilmiş prekastın avantajları nelerdir?",
    answer:
      "Geleneksel prekastan daha hafif olması sayesinde taşıma ve montaj kolaylaşır. Enerji verimliliğini artırır, yapının estetik görünümünü iyileştirir. Bunların yanı sıra yüksek dayanıklılığı ve uzun ömrüyle toplam yaşam döngüsü maliyetini de düşürür.",
  },
  {
    id: 7,
    category: "Dayanıklılık",
    question: "Hafifletilmiş prekastın dayanıklılığı nedir?",
    answer:
      "Hafif olmasına karşın yüksek kaliteli malzeme ve kimyasal takviyeler sayesinde yapısal bütünlüğünü korur. Dış etkenlere karşı dirençlidir; nem, sıcaklık değişimleri ve mekanik yüklere uzun süre dayanım gösterir.",
  },
];

const categories = ["Tümü", ...Array.from(new Set(faqs.map((f) => f.category)))];

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filtered =
    activeCategory === "Tümü"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  const toggle = (id: number) => setOpenId(openId === id ? null : id);

  return (
    <section style={{ backgroundColor: "#1C1F24" }} className="relative" id="faq">
      {/* Top gold accent */}
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
              <span
                className="text-xs font-bold uppercase tracking-[0.3em]"
                style={{ color: "#C8964F" }}
              >
                SSS
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-6"
              style={{ color: "#F0EDE8" }}
            >
              Sıkça
              <br />
              Sorulan
              <br />
              <span style={{ color: "#C8964F" }}>Sorular</span>
            </h2>

            <p className="text-sm leading-relaxed mb-8" style={{ color: "#8A8F98" }}>
              Ürünlerimiz ve süreçlerimiz hakkında en çok merak edilen soruları
              derledik. Aradığınızı bulamazsanız bize doğrudan ulaşabilirsiniz.
            </p>

            <button
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-200"
              style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#D9A85E")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C8964F")
              }
            >
              <a href="#contact">Bize Ulaşın</a>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {/* Stat */}
            <div
              className="mt-12 pt-8"
              style={{ borderTop: "1px solid #2E3138" }}
            >
              <span
                className="text-5xl font-black"
                style={{ color: "#C8964F" }}
              >
                7
              </span>
              <p
                className="text-xs uppercase tracking-widest mt-1"
                style={{ color: "#8A8F98" }}
              >
                Soru & Yanıt
              </p>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-2">
            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150"
                  style={{
                    backgroundColor:
                      activeCategory === cat ? "#C8964F" : "transparent",
                    color:
                      activeCategory === cat ? "#1C1F24" : "#8A8F98",
                    border:
                      activeCategory === cat
                        ? "1px solid #C8964F"
                        : "1px solid #2E3138",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Accordion items */}
            <div className="flex flex-col">
              {filtered.map((faq, idx) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    style={{
                      borderTop:
                        idx === 0 ? "1px solid #2E3138" : "none",
                      borderBottom: "1px solid #2E3138",
                    }}
                  >
                    <button
                      onClick={() => toggle(faq.id)}
                      className="w-full flex items-start gap-4 py-5 text-left group transition-colors duration-150"
                    >
                      {/* Number */}
                      <span
                        className="text-xs font-bold tabular-nums mt-0.5 shrink-0 w-5"
                        style={{
                          color: isOpen ? "#C8964F" : "#3E4148",
                        }}
                      >
                        {String(faq.id).padStart(2, "0")}
                      </span>

                      {/* Question */}
                      <span
                        className="flex-1 text-sm font-bold leading-snug transition-colors duration-150"
                        style={{
                          color: isOpen ? "#F0EDE8" : "#8A8F98",
                        }}
                      >
                        {faq.question}
                      </span>

                      {/* Category pill */}
                      <span
                        className="hidden md:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-1 shrink-0"
                        style={{
                          backgroundColor: isOpen ? "#C8964F15" : "#2E3138",
                          color: isOpen ? "#C8964F" : "#5A5A5A",
                        }}
                      >
                        {faq.category}
                      </span>

                      {/* Toggle icon */}
                      <span className="shrink-0 mt-0.5">
                        {isOpen ? (
                          <Minus size={16} style={{ color: "#C8964F" }} />
                        ) : (
                          <Plus size={16} style={{ color: "#3E4148" }} />
                        )}
                      </span>
                    </button>

                    {/* Answer */}
                    {isOpen && (
                      <div className="pl-9 pb-5 pr-4">
                        <div
                          className="h-px mb-4"
                          style={{ backgroundColor: "#2E3138" }}
                        />
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "#8A8F98" }}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom note */}
            <div
              className="flex items-center gap-3 mt-8 p-5"
              style={{
                backgroundColor: "#22262C",
                border: "1px solid #2E3138",
              }}
            >
              <HelpCircle size={18} style={{ color: "#C8964F", flexShrink: 0 }} />
              <p className="text-xs leading-relaxed" style={{ color: "#8A8F98" }}>
                Sorunuzun yanıtını bulamadınız mı?{" "}
                <span
                  className="font-bold cursor-pointer"
                  style={{ color: "#C8964F" }}
                >
                  Uzmanlarımızla iletişime geçin.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
