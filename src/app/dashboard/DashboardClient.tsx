"use client";

import { useState } from "react";

type Tab = "overview" | "appointments" | "customers" | "revenue" | "settings";

interface Appointment {
  time: string;
  customer: string;
  service: string;
  staff: string;
  status: "pending" | "confirmed" | "in-progress" | "done";
}

const appointments: Appointment[] = [
  { time: "09:00", customer: "Nguyễn Thị A", service: "Nail gel", staff: "Thanh", status: "in-progress" },
  { time: "09:30", customer: "Trần Thị B", service: "Cắt tóc", staff: "Lan", status: "done" },
  { time: "10:00", customer: "Lê Thị C", service: "Massage 60p", staff: "Mai", status: "confirmed" },
  { time: "10:30", customer: "Phạm Thị D", service: "Chăm sóc da", staff: "Hoa", status: "pending" },
  { time: "11:00", customer: "Hoàng Thị E", service: "Nail art 3D", staff: "Thanh", status: "confirmed" },
  { time: "13:00", customer: "Vũ Thị F", service: "Phun lông mày", staff: "Mai", status: "confirmed" },
  { time: "14:00", customer: "Đặng Thị G", service: "Trang điểm", staff: "Hoa", status: "pending" },
  { time: "15:00", customer: "Bùi Thị H", service: "Massage đá nóng", staff: "Mai", status: "confirmed" },
];

const customers = [
  { name: "Nguyễn Thị Mai", phone: "0901 111 222", visits: 24, lastVisit: "20/05/2025", spent: "3.600.000đ", tag: "VIP" },
  { name: "Trần Lan Anh", phone: "0912 333 444", visits: 12, lastVisit: "18/05/2025", spent: "1.800.000đ", tag: "Thân thiết" },
  { name: "Lê Hương Giang", phone: "0923 555 666", visits: 8, lastVisit: "15/05/2025", spent: "1.200.000đ", tag: "Thường xuyên" },
  { name: "Phạm Thị Thu", phone: "0934 777 888", visits: 5, lastVisit: "12/05/2025", spent: "750.000đ", tag: "Mới" },
  { name: "Hoàng Mỹ Linh", phone: "0945 999 000", visits: 18, lastVisit: "22/05/2025", spent: "2.700.000đ", tag: "VIP" },
  { name: "Vũ Thị Nga", phone: "0956 111 333", visits: 3, lastVisit: "10/05/2025", spent: "450.000đ", tag: "Mới" },
  { name: "Đặng Kim Chi", phone: "0967 222 444", visits: 15, lastVisit: "19/05/2025", spent: "2.250.000đ", tag: "Thân thiết" },
];

const revenueMonths = [
  { month: "Tháng 1", revenue: "32.500.000đ", appointments: 86, newCustomers: 14 },
  { month: "Tháng 2", revenue: "28.000.000đ", appointments: 74, newCustomers: 11 },
  { month: "Tháng 3", revenue: "35.200.000đ", appointments: 93, newCustomers: 18 },
  { month: "Tháng 4", revenue: "41.000.000đ", appointments: 108, newCustomers: 22 },
  { month: "Tháng 5", revenue: "48.500.000đ", appointments: 127, newCustomers: 31 },
];

const topServices = [
  { service: "Nail gel", count: 89, revenue: "13.350.000đ", pct: 28 },
  { service: "Massage body", count: 52, revenue: "18.200.000đ", pct: 38 },
  { service: "Cắt tóc nữ", count: 67, revenue: "10.050.000đ", pct: 21 },
  { service: "Chăm sóc da", count: 34, revenue: "9.520.000đ", pct: 20 },
  { service: "Trang điểm", count: 12, revenue: "6.000.000đ", pct: 13 },
];

function statusLabel(s: Appointment["status"]) {
  switch (s) {
    case "pending":     return { label: "Chờ xác nhận",    bg: "#FEF3C7", color: "#92400E" };
    case "confirmed":   return { label: "Đã xác nhận",     bg: "#DBEAFE", color: "#1E40AF" };
    case "in-progress": return { label: "Đang thực hiện",  bg: "#EDE9FE", color: "#5B21B6" };
    case "done":        return { label: "Hoàn thành",      bg: "#D1FAE5", color: "#065F46" };
  }
}

function customerTagColor(tag: string) {
  switch (tag) {
    case "VIP":         return { bg: "#FEF3C7", color: "#92400E" };
    case "Thân thiết":  return { bg: "#EDE9FE", color: "#5B21B6" };
    case "Thường xuyên":return { bg: "#DBEAFE", color: "#1E40AF" };
    default:            return { bg: "#F3F4F6", color: "#374151" };
  }
}

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const navItems: { icon: string; label: string; tab: Tab }[] = [
    { icon: "📊", label: "Tổng quan",   tab: "overview" },
    { icon: "📅", label: "Lịch hẹn",    tab: "appointments" },
    { icon: "👥", label: "Khách hàng",  tab: "customers" },
    { icon: "💰", label: "Doanh thu",   tab: "revenue" },
    { icon: "⚙️", label: "Cài đặt",    tab: "settings" },
  ];

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "#F8F0F5" }}>
      {/* Sidebar */}
      <aside
        className="fixed top-0 left-0 h-full w-56 flex flex-col py-6 z-40"
        style={{ backgroundColor: "#2D1B2E" }}
      >
        <div className="px-6 mb-8">
          <span className="text-lg font-bold" style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}>
            ✨ Bella Admin
          </span>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer"
              style={
                activeTab === item.tab
                  ? { backgroundColor: "#8B4B7A", color: "white" }
                  : { color: "#D4A5C2", backgroundColor: "transparent" }
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-6 mt-auto">
          <a href="/" className="text-xs text-gray-500 hover:text-[#D4A5C2] transition-colors">
            ← Về trang chủ
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1 p-8 overflow-y-auto">

        {/* ── TỔNG QUAN ── */}
        {activeTab === "overview" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Chào buổi sáng! ☀️
              </h1>
              <p className="text-gray-500">Hôm nay có 12 lịch hẹn đang chờ bạn</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: "📅", label: "Lịch hẹn hôm nay", value: "12",      sub: "+2 so hôm qua",       subColor: "#10B981" },
                { icon: "💰", label: "Doanh thu tháng",   value: "48.5M đ", sub: "+15% so tháng trước", subColor: "#10B981" },
                { icon: "👥", label: "Khách mới",         value: "87",      sub: "+12 so tháng trước",  subColor: "#10B981" },
                { icon: "⭐", label: "Đánh giá TB",       value: "4.95/5",  sub: "Từ 1,200+ đánh giá",  subColor: "#6B7280" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-[#D4A5C2]/20">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-gray-500 mb-1">{stat.label}</div>
                  <div className="text-xs font-medium" style={{ color: stat.subColor }}>{stat.sub}</div>
                </div>
              ))}
            </div>

            <AppointmentsTable title="Lịch Hẹn Hôm Nay" />
          </>
        )}

        {/* ── LỊCH HẸN ── */}
        {activeTab === "appointments" && (
          <>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Lịch Hẹn 📅
                </h1>
                <p className="text-gray-500">Quản lý tất cả lịch hẹn của salon</p>
              </div>
              <button
                className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-sm"
                style={{ backgroundColor: "#8B4B7A" }}
              >
                + Thêm lịch hẹn
              </button>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-6">
              {["Tất cả", "Hôm nay", "Tuần này", "Chờ xác nhận"].map((f) => (
                <button
                  key={f}
                  className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors"
                  style={f === "Hôm nay"
                    ? { backgroundColor: "#8B4B7A", color: "white", borderColor: "#8B4B7A" }
                    : { backgroundColor: "white", color: "#6B7280", borderColor: "#E5E7EB" }
                  }
                >
                  {f}
                  {f === "Chờ xác nhận" && (
                    <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5">2</span>
                  )}
                </button>
              ))}
            </div>

            <AppointmentsTable title="Danh Sách Lịch Hẹn" />
          </>
        )}

        {/* ── KHÁCH HÀNG ── */}
        {activeTab === "customers" && (
          <>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Khách Hàng 👥
                </h1>
                <p className="text-gray-500">Tổng cộng 342 khách hàng</p>
              </div>
              <input
                type="text"
                placeholder="🔍 Tìm kiếm khách hàng..."
                className="px-4 py-2 rounded-xl border text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                style={{ borderColor: "#D4A5C2" }}
              />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    {["Khách hàng", "Số điện thoại", "Lần ghé", "Lần cuối", "Tổng chi", "Phân loại"].map((col) => (
                      <th key={col} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {customers.map((c) => {
                    const badge = customerTagColor(c.tag);
                    return (
                      <tr key={c.name} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                              style={{ backgroundColor: "#8B4B7A" }}
                            >
                              {c.name[0]}
                            </div>
                            <span className="font-medium text-gray-800">{c.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{c.phone}</td>
                        <td className="px-4 py-3 font-semibold text-gray-800">{c.visits}</td>
                        <td className="px-4 py-3 text-gray-600">{c.lastVisit}</td>
                        <td className="px-4 py-3 font-semibold" style={{ color: "#8B4B7A" }}>{c.spent}</td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: badge.bg, color: badge.color }}
                          >
                            {c.tag}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── DOANH THU ── */}
        {activeTab === "revenue" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Doanh Thu 💰
              </h1>
              <p className="text-gray-500">Thống kê doanh thu 5 tháng gần nhất</p>
            </div>

            {/* Revenue by month */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Doanh Thu Theo Tháng
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    {["Tháng", "Doanh thu", "Lịch hẹn", "Khách mới", "Tăng trưởng"].map((col) => (
                      <th key={col} className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide text-left">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {revenueMonths.map((row, i) => (
                    <tr key={row.month} className={`hover:bg-gray-50 transition-colors ${i === revenueMonths.length - 1 ? "bg-purple-50/50" : ""}`}>
                      <td className="px-5 py-3 font-medium text-gray-800">{row.month}</td>
                      <td className="px-5 py-3 font-bold" style={{ color: "#8B4B7A" }}>{row.revenue}</td>
                      <td className="px-5 py-3 text-gray-700">{row.appointments}</td>
                      <td className="px-5 py-3 text-gray-700">{row.newCustomers}</td>
                      <td className="px-5 py-3">
                        {i > 0 ? (
                          <span className="text-green-600 font-semibold text-xs">▲ Tăng</span>
                        ) : (
                          <span className="text-gray-400 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Top services */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 p-6">
              <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Dịch Vụ Phổ Biến Nhất
              </h2>
              <div className="space-y-4">
                {topServices.map((s) => (
                  <div key={s.service}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{s.service}</span>
                      <span className="font-semibold" style={{ color: "#8B4B7A" }}>{s.revenue}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${s.pct}%`, backgroundColor: "#8B4B7A" }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{s.count} lịch hẹn</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── CÀI ĐẶT ── */}
        {activeTab === "settings" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Cài Đặt ⚙️
              </h1>
              <p className="text-gray-500">Quản lý thông tin salon và cấu hình hệ thống</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Salon info */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 p-6">
                <h2 className="text-lg font-bold mb-5" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Thông Tin Salon
                </h2>
                <div className="space-y-4">
                  {[
                    { label: "Tên salon", value: "Bella Salon & Spa" },
                    { label: "Địa chỉ", value: "456 Nguyễn Thị Minh Khai, Q3" },
                    { label: "Số điện thoại", value: "0909 876 543" },
                    { label: "Email", value: "bella@salon.vn" },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        defaultValue={field.value}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                        style={{ borderColor: "#D4A5C2" }}
                      />
                    </div>
                  ))}
                  <button
                    className="w-full py-2.5 rounded-xl text-white text-sm font-semibold mt-2"
                    style={{ backgroundColor: "#8B4B7A" }}
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </div>

              {/* Working hours */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 p-6">
                <h2 className="text-lg font-bold mb-5" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Giờ Làm Việc
                </h2>
                <div className="space-y-3">
                  {[
                    { day: "Thứ 2 – Thứ 6", open: "08:00", close: "20:00", active: true },
                    { day: "Thứ 7", open: "08:00", close: "21:00", active: true },
                    { day: "Chủ nhật", open: "09:00", close: "18:00", active: true },
                  ].map((row) => (
                    <div key={row.day} className="flex items-center gap-3">
                      <div className="w-32 text-sm font-medium text-gray-700">{row.day}</div>
                      <input
                        type="time"
                        defaultValue={row.open}
                        className="px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                        style={{ borderColor: "#D4A5C2" }}
                      />
                      <span className="text-gray-400 text-sm">→</span>
                      <input
                        type="time"
                        defaultValue={row.close}
                        className="px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                        style={{ borderColor: "#D4A5C2" }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 p-6">
                <h2 className="text-lg font-bold mb-5" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Thông Báo
                </h2>
                <div className="space-y-4">
                  {[
                    { label: "Nhắc lịch hẹn qua Zalo", checked: true },
                    { label: "Gửi SMS xác nhận", checked: true },
                    { label: "Thông báo khách mới", checked: false },
                    { label: "Báo cáo doanh thu hàng tuần", checked: true },
                  ].map((item) => (
                    <label key={item.label} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        className="w-10 h-6 rounded-full relative transition-colors"
                        style={{ backgroundColor: item.checked ? "#8B4B7A" : "#D1D5DB" }}
                      >
                        <div
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all"
                          style={{ left: item.checked ? "1.25rem" : "0.25rem" }}
                        />
                      </div>
                      <span className="text-sm text-gray-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

      </main>
    </div>
  );
}

/* Reusable appointments table */
function AppointmentsTable({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
          {title}
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              {["Giờ", "Khách hàng", "Dịch vụ", "Nhân viên", "Trạng thái", "Hành động"].map((col) => (
                <th key={col} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {appointments.map((apt) => {
              const badge = statusLabel(apt.status);
              return (
                <tr key={`${apt.time}-${apt.customer}`} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-gray-800">{apt.time}</td>
                  <td className="px-4 py-3 text-gray-700">{apt.customer}</td>
                  <td className="px-4 py-3 text-gray-600">{apt.service}</td>
                  <td className="px-4 py-3 text-gray-600">{apt.staff}</td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: badge.bg, color: badge.color }}
                    >
                      {badge.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {apt.status === "in-progress" && (
                        <button className="px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ backgroundColor: "#10B981" }}>
                          Hoàn thành
                        </button>
                      )}
                      {apt.status === "pending" && (
                        <>
                          <button className="px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ backgroundColor: "#3B82F6" }}>
                            Xác nhận
                          </button>
                          <button className="px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ backgroundColor: "#EF4444" }}>
                            Hủy
                          </button>
                        </>
                      )}
                      {apt.status === "confirmed" && (
                        <button className="px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ backgroundColor: "#EF4444" }}>
                          Hủy
                        </button>
                      )}
                      {apt.status === "done" && (
                        <span className="text-gray-300 text-xs">—</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
