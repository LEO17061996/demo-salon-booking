"use client";
import { useState } from "react";

const SERVICES = [
  "Làm Nail",
  "Cắt & Tạo Kiểu Tóc",
  "Massage & Spa",
  "Chăm Sóc Da Mặt",
  "Trang Điểm",
  "Phun Xăm Thẩm Mỹ",
];

const STAFF = [
  "Thanh (Nail Expert)",
  "Lan (Hair Stylist)",
  "Mai (Spa Therapist)",
  "Hoa (Skin Care)",
  "Nhân viên bất kỳ",
];

const TIME_SLOTS = [
  "09:00","10:00","11:00","13:00",
  "14:00","15:00","16:00","17:00","19:00",
];

interface Step1 { service: string; staff: string; date: string; time: string }
interface Step2 { name: string; phone: string; email: string; note: string }

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(155,64,112,0.22)",
  padding: "10px 0",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "14px",
  color: "var(--text-dark)",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase" as const,
  color: "var(--text-muted)",
  marginBottom: "6px",
};

export default function BookingSection() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const [s1, setS1] = useState<Step1>({ service: "", staff: "", date: "", time: "" });
  const [s2, setS2] = useState<Step2>({ name: "", phone: "", email: "", note: "" });

  const step1Valid = s1.service && s1.staff && s1.date && s1.time;

  const handleConfirm = () => {
    setBookingCode("BL" + Math.floor(1000 + Math.random() * 9000));
    setDone(true);
  };

  const handleReset = () => {
    setStep(1); setDone(false);
    setS1({ service: "", staff: "", date: "", time: "" });
    setS2({ name: "", phone: "", email: "", note: "" });
    setBookingCode("");
  };

  return (
    <section
      id="dat-lich"
      style={{
        padding: "100px 24px",
        background: "linear-gradient(180deg, var(--cream) 0%, #fff 100%)",
      }}
    >
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        {/* Section heading */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--rose-gold)",
            marginBottom: "12px",
          }}>
            ✦ Đặt chỗ trước
          </p>
          <h2 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(36px, 5vw, 52px)",
            fontWeight: 400,
            color: "var(--plum-deep)",
            lineHeight: 1.1,
            margin: "0 0 12px",
          }}>
            Đặt Lịch Hẹn
          </h2>
          <p style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontStyle: "italic",
            fontSize: "18px",
            color: "var(--text-muted)",
          }}>
            Chọn dịch vụ và thời gian phù hợp với bạn
          </p>
        </div>

        {/* Step indicator */}
        {!done && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0", marginBottom: "40px" }}>
            {[
              { n: 1, label: "Dịch vụ & Thời gian" },
              { n: 2, label: "Thông tin" },
            ].map(({ n, label }, i) => (
              <div key={n} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && (
                  <div style={{
                    width: "60px",
                    height: "1px",
                    background: step >= n ? "var(--rose-gold)" : "rgba(155,64,112,0.15)",
                    transition: "background 0.4s",
                    margin: "0 4px",
                  }} />
                )}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <div style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    transition: "all 0.4s",
                    background: step >= n ? "var(--rose)" : "transparent",
                    color: step >= n ? "#fff" : "var(--text-muted)",
                    border: `1.5px solid ${step >= n ? "var(--rose)" : "rgba(155,64,112,0.25)"}`,
                  }}>
                    {step > n ? "✓" : n}
                  </div>
                  <span style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: step >= n ? "var(--rose)" : "var(--text-muted)",
                    whiteSpace: "nowrap",
                  }}>
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Card */}
        <div style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "40px 36px",
          boxShadow: "0 8px 60px rgba(107,45,86,0.08), 0 1px 3px rgba(107,45,86,0.06)",
          border: "1px solid rgba(196,149,106,0.12)",
        }}>

          {done ? (
            /* ── Success ── */
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{
                width: "72px", height: "72px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, var(--blush), var(--petal))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                fontSize: "32px",
              }}>✿</div>
              <h3 style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "var(--plum-deep)",
                margin: "0 0 8px",
              }}>
                Đặt lịch thành công!
              </h3>
              <div style={{
                display: "inline-block",
                padding: "8px 24px",
                borderRadius: "30px",
                background: "linear-gradient(135deg, var(--plum), var(--rose))",
                color: "#fff",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                margin: "12px 0",
              }}>
                #{bookingCode}
              </div>
              <p style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "14px",
                color: "var(--text-mid)",
                margin: "8px 0 4px",
              }}>
                Chúng tôi sẽ nhắn Zalo xác nhận trong vòng <strong>15 phút</strong>.
              </p>
              <p style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontStyle: "italic",
                fontSize: "15px",
                color: "var(--text-muted)",
                margin: "4px 0 28px",
              }}>
                {s1.service} &middot; {s1.staff} &middot; {s1.date} lúc {s1.time}
              </p>
              <button
                onClick={handleReset}
                style={{
                  padding: "12px 32px",
                  borderRadius: "30px",
                  background: "transparent",
                  border: "1.5px solid var(--rose-gold)",
                  color: "var(--rose-gold)",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                Đặt lịch mới
              </button>
            </div>

          ) : step === 1 ? (
            /* ── Step 1 ── */
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

              {/* Service select */}
              <div>
                <label style={labelStyle}>Dịch vụ <span style={{ color: "var(--rose)" }}>*</span></label>
                <select
                  className="bella-input"
                  style={inputStyle}
                  value={s1.service}
                  onChange={(e) => setS1({ ...s1, service: e.target.value })}
                >
                  <option value="">— Chọn dịch vụ —</option>
                  {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Staff select */}
              <div>
                <label style={labelStyle}>Chuyên viên <span style={{ color: "var(--rose)" }}>*</span></label>
                <select
                  className="bella-input"
                  style={inputStyle}
                  value={s1.staff}
                  onChange={(e) => setS1({ ...s1, staff: e.target.value })}
                >
                  <option value="">— Chọn chuyên viên —</option>
                  {STAFF.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>

              {/* Date */}
              <div>
                <label style={labelStyle}>Ngày hẹn <span style={{ color: "var(--rose)" }}>*</span></label>
                <input
                  type="date"
                  className="bella-input"
                  style={inputStyle}
                  value={s1.date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setS1({ ...s1, date: e.target.value })}
                />
              </div>

              {/* Time slots */}
              <div>
                <label style={labelStyle}>Giờ hẹn <span style={{ color: "var(--rose)" }}>*</span></label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
                  {TIME_SLOTS.map((t) => {
                    const active = s1.time === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setS1({ ...s1, time: t })}
                        style={{
                          padding: "8px 16px",
                          borderRadius: "30px",
                          border: "1px solid",
                          borderColor: active ? "var(--rose)" : "rgba(155,64,112,0.2)",
                          background: active
                            ? "linear-gradient(135deg, var(--plum), var(--rose))"
                            : "transparent",
                          color: active ? "#fff" : "var(--text-muted)",
                          fontFamily: "var(--font-inter), sans-serif",
                          fontSize: "13px",
                          fontWeight: active ? 600 : 400,
                          cursor: "pointer",
                          transition: "all 0.25s",
                        }}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                disabled={!step1Valid}
                onClick={() => setStep(2)}
                style={{
                  padding: "14px",
                  borderRadius: "30px",
                  background: step1Valid
                    ? "linear-gradient(135deg, var(--plum) 0%, var(--rose) 100%)"
                    : "rgba(155,64,112,0.15)",
                  color: step1Valid ? "#fff" : "var(--text-muted)",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: step1Valid ? "pointer" : "not-allowed",
                  transition: "all 0.3s",
                  marginTop: "8px",
                }}
              >
                Tiếp theo →
              </button>
            </div>

          ) : (
            /* ── Step 2 ── */
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

              {/* Summary card */}
              <div style={{
                padding: "16px 20px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, rgba(244,208,224,0.25), rgba(232,180,200,0.15))",
                border: "1px solid rgba(196,149,106,0.2)",
              }}>
                <p style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--rose-gold)",
                  marginBottom: "10px",
                }}>
                  Thông tin đặt lịch
                </p>
                {[
                  ["Dịch vụ", s1.service],
                  ["Chuyên viên", s1.staff],
                  ["Ngày giờ", `${s1.date} lúc ${s1.time}`],
                ].map(([k, v]) => (
                  <div key={k} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    marginBottom: "4px",
                  }}>
                    <span style={{ color: "var(--text-muted)" }}>{k}</span>
                    <span style={{ color: "var(--text-dark)", fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* Name */}
              <div>
                <label style={labelStyle}>Họ và tên <span style={{ color: "var(--rose)" }}>*</span></label>
                <input
                  type="text"
                  placeholder="Nguyễn Thị Lan"
                  style={inputStyle}
                  value={s2.name}
                  onChange={(e) => setS2({ ...s2, name: e.target.value })}
                />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Số điện thoại <span style={{ color: "var(--rose)" }}>*</span></label>
                <input
                  type="tel"
                  placeholder="0901 234 567"
                  style={inputStyle}
                  value={s2.phone}
                  onChange={(e) => setS2({ ...s2, phone: e.target.value })}
                />
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email <span style={{ color: "var(--text-muted)", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(không bắt buộc)</span></label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  style={inputStyle}
                  value={s2.email}
                  onChange={(e) => setS2({ ...s2, email: e.target.value })}
                />
              </div>

              {/* Note */}
              <div>
                <label style={labelStyle}>Ghi chú</label>
                <textarea
                  placeholder="Dị ứng hóa chất, yêu cầu đặc biệt..."
                  rows={2}
                  style={{ ...inputStyle, resize: "none" }}
                  value={s2.note}
                  onChange={(e) => setS2({ ...s2, note: e.target.value })}
                />
              </div>

              <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    flex: 1,
                    padding: "13px",
                    borderRadius: "30px",
                    background: "transparent",
                    border: "1px solid rgba(155,64,112,0.2)",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  ← Quay lại
                </button>
                <button
                  disabled={!s2.name || !s2.phone}
                  onClick={handleConfirm}
                  style={{
                    flex: 2,
                    padding: "13px",
                    borderRadius: "30px",
                    background: (s2.name && s2.phone)
                      ? "linear-gradient(135deg, var(--rose-gold) 0%, var(--rose) 100%)"
                      : "rgba(155,64,112,0.15)",
                    color: (s2.name && s2.phone) ? "#fff" : "var(--text-muted)",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: (s2.name && s2.phone) ? "pointer" : "not-allowed",
                    transition: "all 0.3s",
                  }}
                >
                  Xác nhận đặt lịch
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
