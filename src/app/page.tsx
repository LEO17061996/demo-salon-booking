import Navbar from "@/components/Navbar";
import BookingSection from "@/components/BookingSection";

const services = [
  {
    icon: "💅",
    name: "Làm Nail",
    desc: "Sơn gel, acrylic, nail art 3D — thiết kế độc đáo theo yêu cầu.",
    from: "150.000đ",
  },
  {
    icon: "💇",
    name: "Cắt & Tạo Kiểu Tóc",
    desc: "Cắt, uốn, nhuộm — phong cách hiện đại, sản phẩm chất lượng cao.",
    from: "200.000đ",
  },
  {
    icon: "💆",
    name: "Massage & Spa",
    desc: "Thư giãn toàn thân, đá nóng, liệu pháp aromatherapy cao cấp.",
    from: "350.000đ",
  },
  {
    icon: "🌸",
    name: "Chăm Sóc Da Mặt",
    desc: "Làm sạch sâu, trẻ hóa da, công nghệ Hàn Quốc hiện đại.",
    from: "280.000đ",
  },
  {
    icon: "💋",
    name: "Trang Điểm",
    desc: "Trang điểm cô dâu, dự tiệc — chuyên nghiệp và lâu trôi.",
    from: "500.000đ",
  },
  {
    icon: "👄",
    name: "Phun Xăm Thẩm Mỹ",
    desc: "Lông mày, môi, mí mắt — tự nhiên, bền đẹp, an toàn.",
    from: "1.500.000đ",
  },
];

const nailPrices: [string, string][] = [
  ["Sơn thường", "80.000đ"],
  ["Sơn gel", "150.000đ"],
  ["Acrylic full set", "350.000đ"],
  ["Nail art cơ bản", "+50.000đ"],
  ["Nail art 3D", "+100.000 – 200.000đ"],
  ["Tháo gel", "50.000đ"],
];

const hairPrices: [string, string][] = [
  ["Cắt tóc nữ", "150.000 – 250.000đ"],
  ["Cắt + gội + sấy", "200.000 – 350.000đ"],
  ["Nhuộm", "400.000 – 800.000đ"],
  ["Uốn", "500.000 – 1.200.000đ"],
  ["Duỗi / Ép", "600.000 – 1.500.000đ"],
  ["Phục hồi tóc", "300.000 – 500.000đ"],
];

const spaPrices: [string, string][] = [
  ["Massage body 60 phút", "350.000đ"],
  ["Massage đá nóng", "450.000đ"],
  ["Chăm sóc da cơ bản", "280.000đ"],
  ["Chăm sóc da chuyên sâu", "450.000đ"],
  ["Trang điểm cô dâu", "1.500.000đ"],
  ["Phun lông mày", "1.500.000 – 2.500.000đ"],
];

const testimonials = [
  {
    name: "Nguyễn Thị Thu",
    service: "Làm Nail",
    text: "Nail art ở đây quá đẹp! Thợ làm cẩn thận, tỉ mỉ từng chi tiết. Mình đã là khách quen 2 năm nay và không muốn đổi đi đâu hết.",
    rating: 5,
    avatar: "N",
  },
  {
    name: "Phạm Lan Anh",
    service: "Massage & Spa",
    text: "Buổi massage đá nóng thực sự giúp mình thư giãn hoàn toàn sau tuần làm việc căng thẳng. Không gian sạch sẽ, nhân viên chuyên nghiệp và tận tâm.",
    rating: 5,
    avatar: "P",
  },
  {
    name: "Trần Mỹ Hạnh",
    service: "Trang Điểm Cô Dâu",
    text: "Bella làm makeup ngày cưới cho mình. Lâu trôi suốt 12 tiếng, chụp ảnh đẹp tự nhiên không bị \"lố\". Cảm ơn team Bella rất nhiều!",
    rating: 5,
    avatar: "T",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen text-center px-4"
        style={{
          background:
            "linear-gradient(135deg, #2D1B2E 0%, #5C2D5E 50%, #8B4B7A 100%)",
        }}
      >
        <span className="inline-block px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-[#D4A5C2]/40 text-[#D4A5C2] bg-white/10 backdrop-blur-sm">
          💅 Salon &amp; Spa Cao Cấp Tại TP.HCM
        </span>

        <h1
          className="text-5xl sm:text-7xl font-bold leading-tight mb-2"
          style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
        >
          Vẻ đẹp của bạn
        </h1>
        <h1
          className="text-5xl sm:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}
        >
          là niềm tự hào của chúng tôi
        </h1>

        <p className="text-white/70 text-lg mb-10 max-w-xl">
          10 năm kinh nghiệm — Đội ngũ chuyên gia — Sản phẩm nhập khẩu cao cấp
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-14">
          <a
            href="#dat-lich"
            className="px-8 py-4 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#C8A96E" }}
          >
            Đặt lịch ngay
          </a>
          <a
            href="#dich-vu"
            className="px-8 py-4 rounded-full font-semibold text-white border border-white/50 hover:bg-white/10 transition-colors"
          >
            Xem dịch vụ
          </a>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          {[
            "⭐ 4.95/5 — 1,200+ đánh giá",
            "💆 5,000+ khách hàng",
            "🏆 10 năm kinh nghiệm",
          ].map((stat) => (
            <span
              key={stat}
              className="px-5 py-2 rounded-full text-sm text-white/90 border border-white/20 bg-white/10 backdrop-blur-sm"
            >
              {stat}
            </span>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="dich-vu" className="py-20 px-4" style={{ backgroundColor: "#FDF6FA" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
            >
              Dịch Vụ Của Chúng Tôi
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Từ làm nail, tóc đến spa và phun xăm — tất cả trong một không gian sang trọng
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div
                key={svc.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#D4A5C2]/20 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{svc.icon}</div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}
                >
                  {svc.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{svc.desc}</p>
                <p className="font-semibold" style={{ color: "#8B4B7A" }}>
                  Từ {svc.from}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <BookingSection />

      {/* Pricing */}
      <section id="bang-gia" className="py-20 px-4" style={{ backgroundColor: "#F7ECF3" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
            >
              Bảng Giá Dịch Vụ
            </h2>
            <p className="text-gray-500">Giá niêm yết — minh bạch, không phát sinh</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "💅 Nail", rows: nailPrices },
              { title: "💇 Tóc", rows: hairPrices },
              { title: "💆 Spa & Da", rows: spaPrices },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div
                  className="px-6 py-4 text-white font-bold"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    backgroundColor: "#8B4B7A",
                    fontSize: "1.25rem",
                  }}
                >
                  {card.title}
                </div>
                <div className="p-4 divide-y divide-gray-100">
                  {card.rows.map(([name, price]) => (
                    <div key={name} className="flex justify-between items-center py-3">
                      <span className="text-sm text-gray-700">{name}</span>
                      <span className="text-sm font-semibold" style={{ color: "#8B4B7A" }}>
                        {price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4" style={{ backgroundColor: "#FDF6FA" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
            >
              Khách Hàng Nói Gì?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#D4A5C2]/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: "#8B4B7A" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.service}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="py-12 px-4" style={{ backgroundColor: "#2D1B2E" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}
              >
                Giờ Mở Cửa
              </h4>
              <div className="space-y-1 text-sm text-gray-300">
                <p>Thứ 2 – Thứ 6: 08:00 – 20:00</p>
                <p>Thứ 7: 08:00 – 21:00</p>
                <p>Chủ nhật: 09:00 – 19:00</p>
              </div>
            </div>
            <div>
              <h4
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}
              >
                Địa Chỉ
              </h4>
              <div className="space-y-1 text-sm text-gray-300">
                <p>456 Nguyễn Thị Minh Khai</p>
                <p>Phường 5, Quận 3, TP.HCM</p>
                <p className="mt-2">📞 0909 876 543</p>
                <p>✉️ hello@bellasalon.vn</p>
              </div>
            </div>
            <div>
              <h4
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}
              >
                Theo Dõi Bella
              </h4>
              <div className="flex gap-3 flex-wrap">
                {["Facebook", "Instagram", "Zalo", "TikTok"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="px-4 py-2 rounded-full text-xs text-gray-300 border border-gray-600 hover:border-[#D4A5C2] hover:text-[#D4A5C2] transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
            © 2025 Bella Salon &amp; Spa. Website by{" "}
            <a
              href="https://leo-studio.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#D4A5C2" }}
              className="hover:text-[#C8A96E] transition-colors"
            >
              Leo Studio
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
