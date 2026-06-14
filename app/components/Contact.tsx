"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  ArrowRight,
  Loader2,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const INITIAL_FORM: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
};

// ─── Field config ──────────────────────────────────────────────────────────────
const fields: {
  key: keyof ContactFormData;
  label: string;
  placeholder: string;
  type: string;
  icon: React.ElementType;
  multiline?: boolean;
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
    key: "email",
    label: "E-posta",
    placeholder: "ahmet@ornek.com",
    type: "email",
    icon: Mail,
  },
  {
    key: "phone",
    label: "Telefon",
    placeholder: "0532 000 00 00",
    type: "tel",
    icon: Phone,
    colSpan: "md:col-span-2",
  },
  {
    key: "message",
    label: "Mesajınız",
    placeholder: "Ürünleriniz veya projeleriniz hakkında bilgi almak istiyorum...",
    type: "text",
    icon: MessageSquare,
    multiline: true,
    colSpan: "md:col-span-2",
  },
];

const contactInfo = [
  {
    icon: MapPin,
    label: "Adres",
    value: "İnönü Mahallesi On Sekizinci Sokak No:32/D Kastamonu / Türkiye",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+90 532 059 73 26",
  },
  {
    icon: Mail,
    label: "E-posta",
    value: "info@proprojeyapi.com.tr",
  },
  {
    icon: Clock,
    label: "Çalışma Saatleri",
    value: "Pzt–Cts  09:00–19:00",
  },
];

// ─── Main Component ────────────────────────────────────────────────────────────
export default function ContactSection() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const e: Partial<ContactFormData> = {};
    if (!form.fullName.trim()) e.fullName = "Ad soyad gereklidir.";
    if (!form.email.trim()) {
      e.email = "E-posta gereklidir.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Geçerli bir e-posta giriniz.";
    }
    if (!form.phone.trim()) e.phone = "Telefon gereklidir.";
    if (!form.message.trim()) e.message = "Mesajınızı yazınız.";
    else if (form.message.trim().length < 10)
      e.message = "Mesajınız en az 10 karakter olmalıdır.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Sunucu hatası");
      setStatus("success");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (key: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <section style={{ backgroundColor: "#F0EDE8" }} className="relative" id="contact">
      <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

      <div className="px-8 md:px-20 py-24">
        {/* ── Header ── */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px w-8" style={{ backgroundColor: "#C8964F" }} />
          <span
            className="text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "#C8964F" }}
          >
            İletişim
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start mb-0">
          {/* ── Left — info ── */}
          <div className="lg:col-span-2">
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-6"
              style={{ color: "#1C1F24" }}
            >
              Bizimle
              <br />
              <span style={{ color: "#C8964F" }}>İletişime</span>
              <br />
              Geçin.
            </h2>

            <p
              className="text-sm leading-relaxed mb-10"
              style={{ color: "#8A8F98" }}
            >
              Projeleriniz, ürünlerimiz veya bayilik hakkında her türlü sorunuz
              için bize yazın. Ekibimiz en kısa sürede dönüş yapar.
            </p>

            {/* Contact info list */}
            <ul className="space-y-0">
              {contactInfo.map(({ icon: Icon, label, value }, idx) => (
                <li
                  key={label}
                  className="flex items-start gap-4 py-4"
                  style={{
                    borderTop: idx === 0 ? "1px solid #D6D2CA" : "none",
                    borderBottom: "1px solid #D6D2CA",
                  }}
                >
                  <div
                    className="w-9 h-9 flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "#C8964F15" }}
                  >
                    <Icon size={16} style={{ color: "#C8964F" }} />
                  </div>
                  <div>
                    <p
                      className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
                      style={{ color: "#8A8F98" }}
                    >
                      {label}
                    </p>
                    <p className="text-sm font-semibold" style={{ color: "#1C1F24" }}>
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right — form ── */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <div
                className="flex flex-col items-center justify-center text-center p-16"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #D6D2CA",
                  minHeight: "460px",
                }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6"
                  style={{ backgroundColor: "#C8964F15" }}
                >
                  <CheckCircle2 size={32} style={{ color: "#C8964F" }} />
                </div>
                <h3
                  className="text-2xl font-black mb-3"
                  style={{ color: "#1C1F24" }}
                >
                  Mesajınız İletildi
                </h3>
                <p
                  className="text-sm leading-relaxed mb-8 max-w-xs"
                  style={{ color: "#8A8F98" }}
                >
                  En kısa sürede size dönüş yapacağız. İlginiz için teşekkür
                  ederiz.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                  style={{ color: "#C8964F" }}
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #D6D2CA",
                }}
              >
                {/* Form header */}
                <div
                  className="px-8 py-5 flex items-center gap-3"
                  style={{ borderBottom: "1px solid #D6D2CA" }}
                >
                  <MessageSquare size={18} style={{ color: "#C8964F" }} />
                  <span
                    className="text-sm font-bold uppercase tracking-wider"
                    style={{ color: "#1C1F24" }}
                  >
                    Mesaj Gönder
                  </span>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {fields.map(
                      ({ key, label, placeholder, type, icon: FieldIcon, multiline, colSpan }) => {
                        const isFocused = focusedField === key;
                        const hasError = !!errors[key];
                        const borderColor = hasError
                          ? "#E07050"
                          : isFocused
                          ? "#C8964F"
                          : "#D6D2CA";
                        const iconColor = hasError
                          ? "#E07050"
                          : isFocused
                          ? "#C8964F"
                          : "#B0ACA6";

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
                                className="absolute left-3 pointer-events-none"
                                style={{
                                  color: iconColor,
                                  top: multiline ? "14px" : "50%",
                                  transform: multiline ? "none" : "translateY(-50%)",
                                }}
                              />
                              {multiline ? (
                                <textarea
                                  value={form[key]}
                                  placeholder={placeholder}
                                  rows={5}
                                  onChange={(e) => handleChange(key, e.target.value)}
                                  onFocus={() => setFocusedField(key)}
                                  onBlur={() => setFocusedField(null)}
                                  className="w-full pl-9 pr-4 py-3 text-sm outline-none resize-none transition-all duration-150"
                                  style={{
                                    backgroundColor: "#FAFAF8",
                                    color: "#1C1F24",
                                    border: `1px solid ${borderColor}`,
                                    caretColor: "#C8964F",
                                  }}
                                />
                              ) : (
                                <input
                                  type={type}
                                  value={form[key]}
                                  placeholder={placeholder}
                                  onChange={(e) => handleChange(key, e.target.value)}
                                  onFocus={() => setFocusedField(key)}
                                  onBlur={() => setFocusedField(null)}
                                  className="w-full pl-9 pr-4 py-3 text-sm outline-none transition-all duration-150"
                                  style={{
                                    backgroundColor: "#FAFAF8",
                                    color: "#1C1F24",
                                    border: `1px solid ${borderColor}`,
                                    caretColor: "#C8964F",
                                  }}
                                />
                              )}
                            </div>
                            {hasError && (
                              <p className="text-xs mt-1" style={{ color: "#E07050" }}>
                                {errors[key]}
                              </p>
                            )}
                          </div>
                        );
                      }
                    )}
                  </div>

                  {status === "error" && (
                    <div
                      className="flex items-center gap-3 mt-5 px-4 py-3 text-xs"
                      style={{
                        backgroundColor: "#E0705015",
                        border: "1px solid #E0705040",
                        color: "#E07050",
                      }}
                    >
                      Bir hata oluştu. Lütfen tekrar deneyin.
                    </div>
                  )}

                  <button
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="group mt-8 w-full flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-200"
                    style={{
                      backgroundColor: status === "loading" ? "#A07840" : "#C8964F",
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
                        Mesajı Gönder
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                  <p
                    className="text-xs text-center mt-4 leading-relaxed"
                    style={{ color: "#B0ACA6" }}
                  >
                    Bilgileriniz gizli tutulur ve yalnızca iletişim amacıyla
                    kullanılır.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom footer strip */}
      {/* <div
        className="flex flex-col md:flex-row items-center justify-between gap-3 px-8 md:px-20 py-5"
        style={{ backgroundColor: "#1C1F24", borderTop: "1px solid #2E3138" }}
      >
        <p className="text-xs" style={{ color: "#8A8F98" }}>
          © {new Date().getFullYear()} — Tüm Hakları Saklıdır
        </p>
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#C8964F" }}>
          Türkiye Geneli Hizmet
        </p>
      </div> */}
    </section>
  );
}