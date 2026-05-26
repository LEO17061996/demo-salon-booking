"use client";

import { useState } from "react";

const SERVICES = [
  "💅 Làm Nail",
  "💇 Cắt & Tạo Kiểu Tóc",
  "💆 Massage & Spa",
  "🌸 Chăm Sóc Da Mặt",
  "💋 Trang Điểm",
  "👄 Phun Xăm Thẩm Mỹ",
];

const STAFF = [
  "Thanh (Nail Expert)",
  "Lan (Hair Stylist)",
  "Mai (Spa Therapist)",
  "Hoa (Skin Care)",
  "Nhân viên bất kỳ",
];

const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "19:00",
];

interface Step1Data {
  service: string;
  staff: string;
  date: string;
  time: string;
}

interface Step2Data {
  name: string;
  phone: string;
  email: string;
  note: string;
}

export default function BookingSection() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  const [s1, setS1] = useState<Step1Data>({
    service: "",
    staff: "",
    date: "",
    time: "",
  });

  const [s2, setS2] = useState<Step2Data>({
    name: "",
    phone: "",
    email: "",
    note: "",
  });

  const step1Valid = s1.service && s1.staff && s1.date && s1.time;

  const handleConfirm = () => {
    const code = "BL" + Math.floor(1000 + Math.random() * 9000);
    setBookingCode(code);
    setDone(true);
  };

  const handleReset = () => {
    setStep(1);
    setDone(false);
    setS1({ service: "", staff: "", date: "", time: "" });
    setS2({ name: "", phone: "", email: "", note: "" });
    setBookingCode("");
  };

  return (
    <section id="dat-lich" className="py-20 px-4" style={{ backgroundColor: "#FDF6FA" }}>
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-4xl font-bold mb-3"
            style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
          >
            Đặt Lịch Hẹn
          </h2>
          <p className="text-gray-500">Chọn dịch vụ và thời gian phù hợp với bạn</p>
        </div>

        {/* Step indicator */}
        {!done && (
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                  style={{
                    backgroundColor: step >= n ? "#8B4B7A" : "#e5e7eb",
                    color: step >= n ? "white" : "#6b7280",
                  }}
                >
                  {n}
                </div>
                <span className="text-sm text-gray-500">
                  {n === 1 ? "Chọn dịch vụ" : "Thông tin"}
                </span>
                {n === 1 && <div className="w-12 h-px bg-gray-300" />}
              </div>
            ))}
          </div>
        )}

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {done ? (
            /* Success state */
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h3
                className="text-3xl font-bold mb-2"
                style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
              >
                Đặt lịch thành công!
              </h3>
              <div
                className="inline-block px-6 py-2 rounded-full text-white text-lg font-bold my-4"
                style={{ backgroundColor: "#8B4B7A" }}
              >
                #{bookingCode}
              </div>
              <p className="text-gray-600 mb-2">
                Chúng tôi sẽ nhắn Zalo xác nhận trong vòng <strong>15 phút</strong>.
              </p>
              <p className="text-gray-500 text-sm mb-8">
                {s1.service} | {s1.staff} | {s1.date} lúc {s1.time}
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#C8A96E" }}
              >
                Đặt lịch mới
              </button>
            </div>
          ) : step === 1 ? (
            /* Step 1 */
            <div className="space-y-6">
              {/* Service */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Dịch vụ <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s1.service}
                  onChange={(e) => setS1({ ...s1, service: e.target.value })}
                >
                  <option value="">-- Chọn dịch vụ --</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Staff */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Chọn nhân viên <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s1.staff}
                  onChange={(e) => setS1({ ...s1, staff: e.target.value })}
                >
                  <option value="">-- Chọn nhân viên --</option>
                  {STAFF.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ngày hẹn <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s1.date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setS1({ ...s1, date: e.target.value })}
                />
              </div>

              {/* Time slots */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Giờ hẹn <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setS1({ ...s1, time: t })}
                      className="px-4 py-2 rounded-full text-sm font-medium border transition-all"
                      style={
                        s1.time === t
                          ? { backgroundColor: "#8B4B7A", color: "white", borderColor: "#8B4B7A" }
                          : { backgroundColor: "white", color: "#6b7280", borderColor: "#e5e7eb" }
                      }
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!step1Valid}
                onClick={() => setStep(2)}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                style={{ backgroundColor: "#8B4B7A" }}
              >
                Tiếp theo →
              </button>
            </div>
          ) : (
            /* Step 2 */
            <div className="space-y-6">
              {/* Summary card */}
              <div className="rounded-xl p-4 border" style={{ backgroundColor: "#FDF6FA", borderColor: "#D4A5C2" }}>
                <p className="text-sm font-semibold text-gray-500 mb-2">Thông tin đặt lịch</p>
                <div className="space-y-1 text-sm text-gray-700">
                  <div>
                    <span className="font-medium">Dịch vụ:</span> {s1.service}
                  </div>
                  <div>
                    <span className="font-medium">Nhân viên:</span> {s1.staff}
                  </div>
                  <div>
                    <span className="font-medium">Ngày:</span> {s1.date} lúc {s1.time}
                  </div>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nguyễn Thị Lan"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s2.name}
                  onChange={(e) => setS2({ ...s2, name: e.target.value })}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="0901 234 567"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s2.phone}
                  onChange={(e) => setS2({ ...s2, phone: e.target.value })}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email <span className="text-gray-400">(không bắt buộc)</span>
                </label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700"
                  value={s2.email}
                  onChange={(e) => setS2({ ...s2, email: e.target.value })}
                />
              </div>

              {/* Note */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ghi chú <span className="text-gray-400">(không bắt buộc)</span>
                </label>
                <textarea
                  placeholder="Ví dụ: dị ứng hóa chất, yêu cầu đặc biệt..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A] text-gray-700 resize-none"
                  value={s2.note}
                  onChange={(e) => setS2({ ...s2, note: e.target.value })}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  ← Quay lại
                </button>
                <button
                  disabled={!s2.name || !s2.phone}
                  onClick={handleConfirm}
                  className="flex-1 py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                  style={{ backgroundColor: "#C8A96E" }}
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
