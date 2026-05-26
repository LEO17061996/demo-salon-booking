"use client";
import Navbar from "@/components/Navbar";
import BookingSection from "@/components/BookingSection";
import FloatingPetals from "@/components/FloatingPetals";

// ─── Data ────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    tag: "Nail",
    name: "Làm Nail Cao Cấp",
    desc: "Sơn gel, acrylic, nail art 3D thiết kế theo yêu cầu. Chất liệu nhập khẩu, lưu màu 3–4 tuần.",
    from: "150.000đ",
    accent: "#E8B4C8",
  },
  {
    tag: "Tóc",
    name: "Cắt & Tạo Kiểu Tóc",
    desc: "Cắt, uốn, nhuộm phong cách hiện đại. Chuyên gia tư vấn kiểu tóc phù hợp khuôn mặt.",
    from: "200.000đ",
    accent: "#DDA8C4",
  },
  {
    tag: "Spa",
    name: "Massage & Spa",
    desc: "Thư giãn toàn thân, đá nóng, aromatherapy. Không gian riêng tư, âm nhạc nhẹ nhàng.",
    from: "350.000đ",
    accent: "#C4956A",
  },
  {
    tag: "Da",
    name: "Chăm Sóc Da Mặt",
    desc: "Làm sạch sâu, trẻ hóa, công nghệ Hàn Quốc. Phù hợp mọi loại da, kể cả da nhạy cảm.",
    from: "280.000đ",
    accent: "#E8B4C8",
  },
  {
    tag: "Makeup",
    name: "Trang Điểm Chuyên Nghiệp",
    desc: "Trang điểm cô dâu, dự tiệc, sự kiện. Sản phẩm cao cấp, lâu trôi 12–16 tiếng.",
    from: "500.000đ",
    accent: "#9B4070",
  },
  {
    tag: "Phun",
    name: "Phun Xăm Thẩm Mỹ",
    desc: "Lông mày, môi, mí mắt tự nhiên & bền đẹp. Kỹ thuật vi điểm chân lông hiện đại.",
    from: "1.500.000đ",
    accent: "#6B2D56",
  },
];

const NAIL_PRICES: [string, string][] = [
  ["Sơn thường", "80.000đ"],
  ["Sơn gel", "150.000đ"],
  ["Acrylic full set", "350.000đ"],
  ["Nail art cơ bản", "+50.000đ"],
  ["Nail art 3D", "+100.000 – 200.000đ"],
  ["Tháo gel", "50.000đ"],
];

const HAIR_PRICES: [string, string][] = [
  ["Cắt tóc nữ", "150.000 – 250.000đ"],
  ["Cắt + gội + sấy", "200.000 – 350.000đ"],
  ["Nhuộm", "400.000 – 800.000đ"],
  ["Uốn", "500.000 – 1.200.000đ"],
  ["Duỗi / Ép", "600.000 – 1.500.000đ"],
  ["Phục hồi tóc", "300.000 – 500.000đ"],
];

const SPA_PRICES: [string, string][] = [
  ["Massage body 60 phút", "350.000đ"],
  ["Massage đá nóng", "450.000đ"],
  ["Chăm sóc da cơ bản", "280.000đ"],
  ["Chăm sóc da chuyên sâu", "450.000đ"],
  ["Trang điểm cô dâu", "1.500.000đ"],
  ["Phun lông mày", "1.500.000 – 2.500.000đ"],
];

const TESTIMONIALS = [
  {
    name: "Nguyễn Thị Thu",
    service: "Nail Art 3D",
    text: "Nail art ở đây quá đẹp! Thợ làm cẩn thận, tỉ mỉ từng chi tiết. Mình đã là khách quen 2 năm nay và không muốn đổi đi đâu hết.",
    avatar: "N",
  },
  {
    name: "Phạm Lan Anh",
    service: "Massage Đá Nóng",
    text: "Buổi massage đá nóng thực sự giúp mình thư giãn hoàn toàn sau tuần làm việc căng thẳng. Không gian sạch sẽ, nhân viên chuyên nghiệp.",
    avatar: "P",
  },
  {
    name: "Trần Mỹ Hạnh",
    service: "Trang Điểm Cô Dâu",
    text: "Bella làm makeup ngày cưới cho mình. Lâu trôi suốt 12 tiếng, chụp ảnh đẹp tự nhiên không bị \"lố\". Cảm ơn team Bella rất nhiều!",
    avatar: "T",
  },
];

const WHY_US = [
  {
    title: "Chuyên Gia Được Đào Tạo",
    body: "Tất cả chuyên viên được đào tạo tại Học Viện Làm Đẹp Quốc Tế, cập nhật xu hướng mỗi quý.",
    icon: "◈",
    color: "#E8B4C8",
  },
  {
    title: "Sản Phẩm Nhập Khẩu",
    body: "100% sản phẩm từ Hàn Quốc, Nhật Bản, Pháp — có nguồn gốc rõ ràng, kiểm định an toàn.",
    icon: "◈",
    color: "#C4956A",
  },
  {
    title: "Không Gian Riêng Tư",
    body: "Phòng riêng cách âm, âm nhạc thư giãn, đồ uống miễn phí — như spa 5 sao giữa lòng Sài Gòn.",
    icon: "◈",
    color: "#9B4070",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "100px 24px 80px",
          background:
            "radial-gradient(ellipse 90% 70% at 20% 30%, rgba(107,45,86,0.5), transparent)," +
            "radial-gradient(ellipse 70% 90% at 80% 70%, rgba(61,21,48,0.6), transparent)," +
            "linear-gradient(155deg, #1A0812 0%, #3D1530 40%, #6B2D56 75%, #9B4070 100%)",
          overflow: "hidden",
        }}
      >
        {/* Decorative mesh glow */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background:
            "radial-gradient(circle 500px at 60% 40%, rgba(196,149,106,0.07), transparent)," +
            "radial-gradient(circle 300px at 20% 80%, rgba(244,208,224,0.05), transparent)",
          pointerEvents: "none",
        }} />

        {/* Floating petals — hero-wide */}
        <FloatingPetals count={15} opacity={0.55} />

        {/* Content — above petals */}
        <div style={{ position: "relative", zIndex: 5, maxWidth: "760px" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 20px",
            borderRadius: "30px",
            border: "1px solid rgba(244,208,224,0.3)",
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(10px)",
            marginBottom: "32px",
          }}>
            <span style={{ fontSize: "14px" }}>✿</span>
            <span style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(244,208,224,0.9)",
            }}>
              Salon &amp; Spa Cao Cấp — TP.HCM
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 300,
            lineHeight: 1.06,
            margin: "0 0 6px",
          }}>
            <span style={{
              display: "block",
              fontSize: "clamp(52px, 8vw, 90px)",
              color: "#fff",
              letterSpacing: "-0.01em",
            }}>
              Vẻ đẹp của bạn
            </span>
            <span style={{
              display: "block",
              fontSize: "clamp(48px, 7.5vw, 84px)",
              fontStyle: "italic",
              color: "var(--blush)",
              letterSpacing: "0.01em",
            }}>
              là niềm tự hào của chúng tôi
            </span>
          </h1>

          {/* Divider */}
          <div style={{
            width: "60px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--rose-gold), transparent)",
            margin: "28px auto",
          }} />

          {/* Sub */}
          <p style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontStyle: "italic",
            fontSize: "20px",
            color: "rgba(255,255,255,0.65)",
            margin: "0 0 40px",
            lineHeight: 1.6,
          }}>
            10 năm kinh nghiệm &middot; Đội ngũ chuyên gia &middot; Sản phẩm nhập khẩu cao cấp
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center", marginBottom: "52px" }}>
            <a
              href="#dat-lich"
              style={{
                padding: "15px 40px",
                borderRadius: "50px",
                background: "linear-gradient(135deg, var(--rose-gold), #b07844)",
                color: "#fff",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                boxShadow: "0 8px 30px rgba(196,149,106,0.4)",
                transition: "box-shadow 0.3s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(196,149,106,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 30px rgba(196,149,106,0.4)";
              }}
            >
              Đặt lịch ngay
            </a>
            <a
              href="#dich-vu"
              style={{
                padding: "15px 40px",
                borderRadius: "50px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.3)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,0.9)",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textDecoration: "none",
                transition: "background 0.3s",
              }}
            >
              Khám phá dịch vụ
            </a>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            {[
              "★ 4.95 / 1,200+ đánh giá",
              "♡ 5,000+ khách hàng",
              "◇ 10 năm kinh nghiệm",
            ].map((s) => (
              <span
                key={s}
                style={{
                  padding: "8px 18px",
                  borderRadius: "30px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(6px)",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.8)",
                  letterSpacing: "0.05em",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          zIndex: 5,
        }}>
          <span style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "10px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
          }}>Cuộn xuống</span>
          <div style={{
            width: "1px",
            height: "36px",
            background: "linear-gradient(to bottom, rgba(196,149,106,0.6), transparent)",
            animation: "none",
          }} />
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────── */}
      <section id="dich-vu" style={{ padding: "100px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <p style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--rose-gold)",
              marginBottom: "14px",
            }}>
              ✦ Dịch vụ
            </p>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(36px,5vw,52px)",
              fontWeight: 400,
              color: "var(--plum-deep)",
              margin: "0 0 12px",
            }}>
              Trải Nghiệm Vẻ Đẹp Toàn Diện
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontSize: "18px",
              color: "var(--text-muted)",
              maxWidth: "460px",
              margin: "0 auto",
            }}>
              Từ nail, tóc đến spa và phun xăm — tất cả trong một không gian sang trọng
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            {SERVICES.map((svc) => (
              <div
                key={svc.name}
                className="service-card"
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "32px 28px",
                  border: "1px solid rgba(196,149,106,0.15)",
                  boxShadow: "0 2px 20px rgba(107,45,86,0.04)",
                  cursor: "pointer",
                }}
              >
                {/* Tag */}
                <div style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  background: `${svc.accent}22`,
                  border: `1px solid ${svc.accent}44`,
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: svc.accent,
                  marginBottom: "16px",
                }}>
                  {svc.tag}
                </div>

                <h3 style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "24px",
                  fontWeight: 600,
                  color: "var(--plum-deep)",
                  margin: "0 0 10px",
                  lineHeight: 1.2,
                }}>
                  {svc.name}
                </h3>

                <p style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "var(--text-muted)",
                  margin: "0 0 20px",
                }}>
                  {svc.desc}
                </p>

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(196,149,106,0.12)",
                }}>
                  <span style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.06em",
                  }}>
                    Từ
                  </span>
                  <span style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "var(--rose)",
                  }}>
                    {svc.from}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────── */}
      <section style={{
        padding: "90px 24px",
        background: "linear-gradient(135deg, var(--plum-deep) 0%, var(--plum) 60%, var(--rose) 100%)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Subtle petal decoration */}
        <FloatingPetals count={8} opacity={0.18} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 5 }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(34px,5vw,50px)",
              fontWeight: 400,
              color: "#fff",
              margin: "0 0 12px",
            }}>
              Tại Sao Chọn Bella?
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontSize: "18px",
              color: "rgba(244,208,224,0.7)",
            }}>
              Hơn 10 năm xây dựng niềm tin từng khách hàng
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
          }}>
            {WHY_US.map((w) => (
              <div
                key={w.title}
                style={{
                  padding: "36px 32px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: `${w.color}33`,
                  border: `1px solid ${w.color}55`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  color: w.color,
                  marginBottom: "20px",
                }}>
                  {w.icon}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "22px",
                  fontWeight: 600,
                  color: "#fff",
                  margin: "0 0 10px",
                }}>
                  {w.title}
                </h3>
                <p style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.75,
                  color: "rgba(255,255,255,0.65)",
                  margin: 0,
                }}>
                  {w.body}
                </p>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0",
            marginTop: "60px",
            paddingTop: "40px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}>
            {[
              { num: "5.000+", label: "Khách hàng tin yêu" },
              { num: "1.200+", label: "Lượt đánh giá 5 sao" },
              { num: "10", label: "Năm kinh nghiệm" },
              { num: "98%", label: "Khách quay lại" },
            ].map((s, i, arr) => (
              <div
                key={s.label}
                style={{
                  flex: "1 1 140px",
                  textAlign: "center",
                  padding: "16px 20px",
                  borderRight: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                }}
              >
                <div style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "44px",
                  fontWeight: 300,
                  color: "var(--blush)",
                  lineHeight: 1,
                  marginBottom: "6px",
                }}>
                  {s.num}
                </div>
                <div style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.5)",
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKING ─────────────────────────────────────────── */}
      <BookingSection />

      {/* ── PRICING ─────────────────────────────────────────── */}
      <section id="bang-gia" style={{ padding: "100px 24px", background: "var(--cream)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--rose-gold)",
              marginBottom: "12px",
            }}>✦ Bảng giá</p>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(34px,5vw,50px)",
              fontWeight: 400,
              color: "var(--plum-deep)",
              margin: "0 0 10px",
            }}>
              Minh Bạch — Không Phát Sinh
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontSize: "17px",
              color: "var(--text-muted)",
            }}>
              Giá niêm yết, tư vấn chi tiết trước khi thực hiện
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            {[
              { title: "Nail", rows: NAIL_PRICES, accent: "#E8B4C8" },
              { title: "Tóc", rows: HAIR_PRICES, accent: "#C4956A" },
              { title: "Spa & Da", rows: SPA_PRICES, accent: "#9B4070" },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid rgba(196,149,106,0.15)",
                  boxShadow: "0 2px 20px rgba(107,45,86,0.04)",
                }}
              >
                {/* Header */}
                <div style={{
                  padding: "20px 28px",
                  background: `linear-gradient(135deg, ${card.accent}33, ${card.accent}11)`,
                  borderBottom: `1px solid ${card.accent}33`,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: card.accent,
                  }} />
                  <span style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "var(--plum-deep)",
                  }}>
                    {card.title}
                  </span>
                </div>
                {/* Rows */}
                <div style={{ padding: "8px 0" }}>
                  {card.rows.map(([name, price]) => (
                    <div
                      key={name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "13px 28px",
                        borderBottom: "1px solid rgba(196,149,106,0.07)",
                      }}
                    >
                      <span style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "14px",
                        color: "var(--text-mid)",
                      }}>{name}</span>
                      <span style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--rose)",
                      }}>{price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--rose-gold)",
              marginBottom: "12px",
            }}>✦ Khách hàng nói gì</p>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(34px,5vw,50px)",
              fontWeight: 400,
              color: "var(--plum-deep)",
              margin: 0,
            }}>
              Cảm Nhận Thực Tế
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                style={{
                  background: "var(--light)",
                  borderRadius: "16px",
                  padding: "36px 32px",
                  border: "1px solid rgba(196,149,106,0.12)",
                  position: "relative",
                }}
              >
                {/* Big quote mark */}
                <div style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "72px",
                  lineHeight: 0.8,
                  color: "var(--petal)",
                  marginBottom: "16px",
                  userSelect: "none",
                }}>
                  &#8220;
                </div>

                <p style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "18px",
                  lineHeight: 1.7,
                  color: "var(--text-mid)",
                  margin: "0 0 24px",
                }}>
                  {t.text}
                </p>

                {/* Stars */}
                <div style={{ marginBottom: "16px", color: "var(--rose-gold)", letterSpacing: "2px" }}>
                  ★★★★★
                </div>

                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--blush), var(--plum))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#fff",
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--text-dark)",
                    }}>{t.name}</div>
                    <div style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "12px",
                      color: "var(--text-muted)",
                    }}>{t.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer
        id="footer"
        style={{
          padding: "70px 24px 32px",
          background: "linear-gradient(135deg, var(--wine) 0%, var(--plum-deep) 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <FloatingPetals count={6} opacity={0.12} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 5 }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "40px",
            marginBottom: "48px",
          }}>
            {/* Brand */}
            <div>
              <div style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "22px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: "#fff",
                marginBottom: "14px",
              }}>
                ✦ Bella Salon &amp; Spa
              </div>
              <p style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontStyle: "italic",
                fontSize: "16px",
                color: "rgba(232,180,200,0.7)",
                lineHeight: 1.7,
                maxWidth: "220px",
              }}>
                Nơi mỗi lần đến, bạn rời đi với phiên bản đẹp hơn của chính mình.
              </p>
            </div>

            {/* Hours */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--rose-gold)",
                marginBottom: "16px",
              }}>Giờ Mở Cửa</h4>
              <div style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                lineHeight: 2.2,
                color: "rgba(255,255,255,0.6)",
              }}>
                <div>Thứ 2 – Thứ 6: 08:00 – 20:00</div>
                <div>Thứ 7: 08:00 – 21:00</div>
                <div>Chủ nhật: 09:00 – 19:00</div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--rose-gold)",
                marginBottom: "16px",
              }}>Địa Chỉ</h4>
              <div style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                lineHeight: 2.2,
                color: "rgba(255,255,255,0.6)",
              }}>
                <div>456 Nguyễn Thị Minh Khai</div>
                <div>Phường 5, Quận 3, TP.HCM</div>
                <div style={{ marginTop: "8px" }}>0909 876 543</div>
                <div>hello@bellasalon.vn</div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h4 style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--rose-gold)",
                marginBottom: "16px",
              }}>Theo Dõi Bella</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {["Facebook", "Instagram", "Zalo", "TikTok"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.5)",
                      textDecoration: "none",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--blush)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "24px",
            textAlign: "center",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "12px",
            color: "rgba(255,255,255,0.3)",
          }}>
            © 2025 Bella Salon &amp; Spa &nbsp;—&nbsp; Website by{" "}
            <a
              href="https://leo-studio.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "rgba(196,149,106,0.7)",
                textDecoration: "none",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--rose-gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(196,149,106,0.7)")}
            >
              Leo Studio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
