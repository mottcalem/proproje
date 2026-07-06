import { ArrowRight, Blocks, Building2, Factory, Landmark, PanelsTopLeft, ShieldCheck, Sparkles } from "lucide-react";

const workItems = [
  {
    icon: PanelsTopLeft,
    title: "Cephe ve prekast sistemleri",
    description: "Konut, otel ve ticari projelerde estetik değer katan, hızlı montajlı ve uzun ömürlü çözüm alanları.",
  },
  {
    icon: Building2,
    title: "Restorasyon ve güçlendirme",
    description: "Mevcut yapının karakterini koruyarak modern tekniklerle yeniden değer kazandıran projeler.",
  },
  {
    icon: Factory,
    title: "Fabrika ve üretim alanı kurulumları",
    description: "Süreç verimliliğini artıran, işlevsel ve dayanıklı üretim ortamları tasarlıyoruz.",
  },
];

const references = [
  "Konut ve rezidans projeleri",
  "Otel, AVM ve ticari alanlar",
  "Kamu ve özel sektör yatırımları",
  "İç mekân dekorasyon danışmanlığı",
];

export default function WorkAndReferences() {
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
            'linear-gradient(120deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#C8964F]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#C8964F]">
                Yaptığımız işler & Referanslar
              </span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[#F0EDE8] sm:text-4xl lg:text-5xl">
              Tasarımın sadece görünüşü değil, <span className="text-[#C8964F]">katma değeri</span> de önemlidir.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
            Her projede estetik, dayanıklılık ve işlevselliği aynı anda düşünerek alanın ihtiyacına en uygun çözümü sunuyoruz.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-[#2E3138] bg-[#1C1F24]/95 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)] sm:p-10">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C8964F]">Yaptığımız işler</p>
                <h3 className="mt-2 text-2xl font-bold text-[#F0EDE8]">Alanı dönüştüren detaylar</h3>
              </div>
              <div className="rounded-full border border-[#C8964F]/30 bg-[#C8964F]/10 p-3 text-[#C8964F]">
                <Sparkles size={18} />
              </div>
            </div>

            <div className="space-y-4">
              {workItems.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-[#2E3138] bg-[#16191D] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8964F]/40"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 rounded-xl border border-[#C8964F]/20 bg-[#C8964F]/10 p-3 text-[#C8964F]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#F0EDE8]">{title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#8A8F98]">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-[#2E3138] bg-gradient-to-br from-[#22262C] to-[#17191D] p-8 sm:p-10">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C8964F]">Referanslar</p>
                  <h3 className="mt-2 text-2xl font-bold text-[#F0EDE8]">Güven veren iş birlikleri</h3>
                </div>
                <div className="rounded-full border border-[#C8964F]/20 bg-[#C8964F]/10 p-3 text-[#C8964F]">
                  <Landmark size={18} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {references.map((item) => (
                  <div key={item} className="rounded-2xl border border-[#2E3138] bg-[#1C1F24]/80 px-4 py-4 text-sm font-medium text-[#F0EDE8]">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#C8964F]/20 bg-[#C8964F]/10 p-8 sm:p-10">
              <div className="flex items-start gap-3">
                <div className="rounded-full border border-[#C8964F]/30 bg-[#1C1F24]/70 p-3 text-[#C8964F]">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C8964F]">Neden öne çıkıyoruz</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F0EDE8]">
                    Her proje için özgün üretim yaklaşımı, detay odaklı uygulama ve uzun vadeli kalite güvencesi sunuyoruz.
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F0EDE8] transition-colors duration-200 hover:text-[#C8964F]"
              >
                Projelerimizi inceleyin
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
