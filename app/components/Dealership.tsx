"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  User,
  Building2,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Store,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface DealerFormData {
  fullName: string;
  companyName: string;
  city: string;
  phone: string;
  email: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

// ─── Initial state ─────────────────────────────────────────────────────────────
const INITIAL_FORM: DealerFormData = {
  fullName: "",
  companyName: "",
  city: "",
  phone: "",
  email: "",
};

// ─── Field config ──────────────────────────────────────────────────────────────
const fields: {
  key: keyof DealerFormData;
  label: string;
  placeholder: string;
  type: string;
  icon: React.ElementType;
  colSpan?: string;
}[] = [
    {
      key: "fullName",
      label: "Ad Soyad",
      placeholder: "Ahmet Yılmaz",
      type: "text",
      icon: User,
    },
    {
      key: "companyName",
      label: "Şirket Adı",
      placeholder: "Yılmaz İnşaat Ltd. Şti.",
      type: "text",
      icon: Building2,
    },
    {
      key: "city",
      label: "Şehir",
      placeholder: "İstanbul",
      type: "text",
      icon: MapPin,
    },
    {
      key: "phone",
      label: "Telefon Numarası",
      placeholder: "0532 000 00 00",
      type: "tel",
      icon: Phone,
    },
    {
      key: "email",
      label: "E-posta Adresi",
      placeholder: "ahmet@sirket.com",
      type: "email",
      icon: Mail,
      colSpan: "md:col-span-2",
    },
  ];

const perks = [
  "Bölgesel münhasır satış hakkı",
  "Teknik eğitim ve saha desteği",
  "Özel bayi fiyat avantajı",
  "Pazarlama materyalleri desteği",
  "Öncelikli stok ve hızlı teslimat",
];

// ─── API call — MongoDB'ye kayıt için hazır yapı ───────────────────────────────
async function submitDealerApplication(data: DealerFormData): Promise<void> {
  /**
   * Backend hazır olduğunda bu endpoint'i aktif et:
   *
   * const response = await fetch("/api/dealers/apply", {
   *   method: "POST",
   *   headers: { "Content-Type": "application/json" },
   *   body: JSON.stringify({
   *     ...data,
   *     appliedAt: new Date().toISOString(),  // MongoDB'de timestamp
   *     status: "pending",                    // pending | approved | rejected
   *   }),
   * });
   * if (!response.ok) throw new Error("Sunucu hatası");
   */

  // Simüle edilmiş gecikme — backend bağlandığında kaldır
  await new Promise((res) => setTimeout(res, 1400));
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DealershipSection() {
  const [form, setForm] = useState<DealerFormData>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<DealerFormData>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Partial<DealerFormData> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Ad soyad gereklidir.";
    if (!form.companyName.trim()) newErrors.companyName = "Şirket adı gereklidir.";
    if (!form.city.trim()) newErrors.city = "Şehir gereklidir.";
    if (!form.phone.trim()) newErrors.phone = "Telefon numarası gereklidir.";
    if (!form.email.trim()) {
      newErrors.email = "E-posta adresi gereklidir.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Geçerli bir e-posta giriniz.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus("loading");
    try {
      await submitDealerApplication(form);
      setStatus("success");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (key: keyof DealerFormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <section style={{ backgroundColor: "#1C1F24" }} className="relative" id="dealership">
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* ── Header ── */}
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
              münhasır satış hakkıyla markalarımızı temsil edin binalara değer katan eşsiz tasarımları
              Türkiyenin her yerine birlikte ulaştıralım.
            </p>

            {/* Perks */}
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
                  <span
                    className="text-3xl font-black"
                    style={{ color: "#C8964F" }}
                  >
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

          {/* ── Right col — form ── */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              // ── Success state ──
              <div
                className="flex flex-col items-center justify-center text-center p-16"
                style={{
                  backgroundColor: "#22262C",
                  border: "1px solid #2E3138",
                  minHeight: "400px",
                }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6"
                  style={{ backgroundColor: "#C8964F15" }}
                >
                  <Store size={32} style={{ color: "#C8964F" }} />
                </div>
                <h3
                  className="text-2xl font-black mb-3"
                  style={{ color: "#F0EDE8" }}
                >
                  Başvurunuz Alındı
                </h3>
                <p
                  className="text-sm leading-relaxed mb-8 max-w-xs"
                  style={{ color: "#8A8F98" }}
                >
                  En kısa sürede ekibimiz sizinle iletişime geçecektir. Teşekkür
                  ederiz.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                  style={{ color: "#C8964F" }}
                >
                  Yeni Başvuru Yap
                </button>
              </div>
            ) : (
              // ── Form ──
              <div
                style={{
                  backgroundColor: "#22262C",
                  border: "1px solid #2E3138",
                }}
              >
                {/* Form header */}
                <div
                  className="px-8 py-5 flex items-center gap-3"
                  style={{ borderBottom: "1px solid #2E3138" }}
                >
                  <Store size={18} style={{ color: "#C8964F" }} />
                  <span
                    className="text-sm font-bold uppercase tracking-wider"
                    style={{ color: "#F0EDE8" }}
                  >
                    Bayi Başvuru Formu
                  </span>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {fields.map(
                      ({ key, label, placeholder, type, icon: FieldIcon, colSpan }) => {
                        const isFocused = focusedField === key;
                        const hasError = !!errors[key];
                        return (
                          <div key={key} className={colSpan ?? ""}>
                            <label
                              className="block text-xs font-bold uppercase tracking-wider mb-2"
                              style={{ color: hasError ? "#E07050" : "#8A8F98" }}
                            >
                              {label}
                            </label>
                            <div className="relative">
                              <FieldIcon
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                                style={{
                                  color: hasError
                                    ? "#E07050"
                                    : isFocused
                                      ? "#C8964F"
                                      : "#3E4148",
                                }}
                              />
                              <input
                                type={type}
                                value={form[key]}
                                placeholder={placeholder}
                                onChange={(e) => handleChange(key, e.target.value)}
                                onFocus={() => setFocusedField(key)}
                                onBlur={() => setFocusedField(null)}
                                className="w-full pl-9 pr-4 py-3 text-sm outline-none transition-all duration-150"
                                style={{
                                  backgroundColor: "#1C1F24",
                                  color: "#F0EDE8",
                                  border: hasError
                                    ? "1px solid #E07050"
                                    : isFocused
                                      ? "1px solid #C8964F"
                                      : "1px solid #2E3138",
                                  caretColor: "#C8964F",
                                }}
                              />
                            </div>
                            {hasError && (
                              <p
                                className="text-xs mt-1"
                                style={{ color: "#E07050" }}
                              >
                                {errors[key]}
                              </p>
                            )}
                          </div>
                        );
                      }
                    )}
                  </div>

                  {/* Error banner */}
                  {status === "error" && (
                    <div
                      className="flex items-center gap-3 mt-5 px-4 py-3 text-xs"
                      style={{
                        backgroundColor: "#E0705015",
                        border: "1px solid #E0705040",
                        color: "#E07050",
                      }}
                    >
                      Bir hata oluştu. Lütfen tekrar deneyin veya bize doğrudan
                      ulaşın.
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="group mt-8 w-full flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-200"
                    style={{
                      backgroundColor:
                        status === "loading" ? "#A07840" : "#C8964F",
                      color: "#1C1F24",
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                    }}
                    onMouseEnter={(e) => {
                      if (status !== "loading")
                        e.currentTarget.style.backgroundColor = "#D9A85E";
                    }}
                    onMouseLeave={(e) => {
                      if (status !== "loading")
                        e.currentTarget.style.backgroundColor = "#C8964F";
                    }}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Gönderiliyor...
                      </>
                    ) : (
                      <>
                        Başvuruyu Gönder
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                  <p
                    className="text-xs text-center mt-4 leading-relaxed"
                    style={{ color: "#8A8F98" }}
                  >
                    Bilgileriniz yalnızca bayi değerlendirme sürecinde kullanılır
                    ve üçüncü taraflarla paylaşılmaz.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
