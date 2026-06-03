"use client";

import { useMemo, useState } from "react";

type Tab = "overview" | "appointments" | "customers" | "revenue" | "settings";
type Status = "pending" | "confirmed" | "in-progress" | "done" | "cancelled";
type FilterTab = "all" | "today" | "week" | "pending";

interface Appointment {
  id: string;
  time: string;
  customer: string;
  service: string;
  staff: string;
  status: Status;
  date: string; // ISO yyyy-mm-dd
}

const todayISO = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
})();

const initialAppointments: Appointment[] = [
  { id: "a1", time: "09:00", customer: "Nguyễn Thị A", service: "Nail gel",          staff: "Thanh", status: "in-progress", date: todayISO },
  { id: "a2", time: "09:30", customer: "Trần Thị B",    service: "Cắt tóc",          staff: "Lan",   status: "done",        date: todayISO },
  { id: "a3", time: "10:00", customer: "Lê Thị C",      service: "Massage 60p",      staff: "Mai",   status: "confirmed",   date: todayISO },
  { id: "a4", time: "10:30", customer: "Phạm Thị D",    service: "Chăm sóc da",      staff: "Hoa",   status: "pending",     date: todayISO },
  { id: "a5", time: "11:00", customer: "Hoàng Thị E",   service: "Nail art 3D",      staff: "Thanh", status: "confirmed",   date: todayISO },
  { id: "a6", time: "13:00", customer: "Vũ Thị F",      service: "Phun lông mày",    staff: "Mai",   status: "confirmed",   date: todayISO },
  { id: "a7", time: "14:00", customer: "Đặng Thị G",    service: "Trang điểm",       staff: "Hoa",   status: "pending",     date: todayISO },
  { id: "a8", time: "15:00", customer: "Bùi Thị H",     service: "Massage đá nóng",  staff: "Mai",   status: "confirmed",   date: todayISO },
];

const services = ["Nail gel", "Nail art 3D", "Cắt tóc", "Massage 60p", "Massage đá nóng", "Chăm sóc da", "Trang điểm", "Phun lông mày"];
const staffList = ["Thanh", "Lan", "Mai", "Hoa"];

const customers = [
  { name: "Nguyễn Thị Mai",  phone: "0901 111 222", visits: 24, lastVisit: "20/05/2025", spent: "3.600.000đ", tag: "VIP" },
  { name: "Trần Lan Anh",    phone: "0912 333 444", visits: 12, lastVisit: "18/05/2025", spent: "1.800.000đ", tag: "Thân thiết" },
  { name: "Lê Hương Giang",  phone: "0923 555 666", visits: 8,  lastVisit: "15/05/2025", spent: "1.200.000đ", tag: "Thường xuyên" },
  { name: "Phạm Thị Thu",    phone: "0934 777 888", visits: 5,  lastVisit: "12/05/2025", spent: "750.000đ",   tag: "Mới" },
  { name: "Hoàng Mỹ Linh",   phone: "0945 999 000", visits: 18, lastVisit: "22/05/2025", spent: "2.700.000đ", tag: "VIP" },
  { name: "Vũ Thị Nga",      phone: "0956 111 333", visits: 3,  lastVisit: "10/05/2025", spent: "450.000đ",   tag: "Mới" },
  { name: "Đặng Kim Chi",    phone: "0967 222 444", visits: 15, lastVisit: "19/05/2025", spent: "2.250.000đ", tag: "Thân thiết" },
];

const revenueMonths = [
  { month: "Tháng 1", revenue: "32.500.000đ", appointments: 86,  newCustomers: 14 },
  { month: "Tháng 2", revenue: "28.000.000đ", appointments: 74,  newCustomers: 11 },
  { month: "Tháng 3", revenue: "35.200.000đ", appointments: 93,  newCustomers: 18 },
  { month: "Tháng 4", revenue: "41.000.000đ", appointments: 108, newCustomers: 22 },
  { month: "Tháng 5", revenue: "48.500.000đ", appointments: 127, newCustomers: 31 },
];

const topServices = [
  { service: "Nail gel",       count: 89, revenue: "13.350.000đ", pct: 28 },
  { service: "Massage body",   count: 52, revenue: "18.200.000đ", pct: 38 },
  { service: "Cắt tóc nữ",     count: 67, revenue: "10.050.000đ", pct: 21 },
  { service: "Chăm sóc da",    count: 34, revenue: "9.520.000đ",  pct: 20 },
  { service: "Trang điểm",     count: 12, revenue: "6.000.000đ",  pct: 13 },
];

function statusLabel(s: Status) {
  switch (s) {
    case "pending":     return { label: "Chờ xác nhận",    bg: "#FEF3C7", color: "#92400E" };
    case "confirmed":   return { label: "Đã xác nhận",     bg: "#DBEAFE", color: "#1E40AF" };
    case "in-progress": return { label: "Đang thực hiện",  bg: "#EDE9FE", color: "#5B21B6" };
    case "done":        return { label: "Hoàn thành",      bg: "#D1FAE5", color: "#065F46" };
    case "cancelled":   return { label: "Đã hủy",          bg: "#FEE2E2", color: "#991B1B" };
  }
}

function customerTagColor(tag: string) {
  switch (tag) {
    case "VIP":          return { bg: "#FEF3C7", color: "#92400E" };
    case "Thân thiết":   return { bg: "#EDE9FE", color: "#5B21B6" };
    case "Thường xuyên": return { bg: "#DBEAFE", color: "#1E40AF" };
    default:             return { bg: "#F3F4F6", color: "#374151" };
  }
}

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [filterTab, setFilterTab] = useState<FilterTab>("today");
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [searchCustomer, setSearchCustomer] = useState("");

  const navItems: { icon: string; label: string; tab: Tab }[] = [
    { icon: "📊", label: "Tổng quan",  tab: "overview" },
    { icon: "📅", label: "Lịch hẹn",   tab: "appointments" },
    { icon: "👥", label: "Khách hàng", tab: "customers" },
    { icon: "💰", label: "Doanh thu",  tab: "revenue" },
    { icon: "⚙️", label: "Cài đặt",   tab: "settings" },
  ];

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function updateStatus(id: string, status: Status) {
    setAppointments((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));
    const apt = appointments.find((a) => a.id === id);
    showToast(`Đã cập nhật "${apt?.customer}" → ${statusLabel(status).label}`);
  }

  function handleAddAppointment(newApt: Omit<Appointment, "id" | "date" | "status">) {
    const conflict = appointments.find(
      (a) => a.date === todayISO && a.time === newApt.time && a.staff === newApt.staff && a.status !== "cancelled"
    );
    if (conflict) {
      showToast(`⚠️ Trùng lịch: ${newApt.staff} đã có khách ${conflict.customer} lúc ${newApt.time}`);
      return false;
    }
    const id = `a${Date.now()}`;
    setAppointments((list) => [...list, { ...newApt, id, date: todayISO, status: "pending" }]);
    showToast(`✓ Đã thêm lịch hẹn cho ${newApt.customer}`);
    return true;
  }

  const filteredAppointments = useMemo(() => {
    if (filterTab === "pending") return appointments.filter((a) => a.status === "pending");
    if (filterTab === "today") return appointments.filter((a) => a.date === todayISO);
    return appointments;
  }, [appointments, filterTab]);

  const pendingCount = appointments.filter((a) => a.status === "pending").length;

  const filteredCustomers = useMemo(() => {
    const q = searchCustomer.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) => c.name.toLowerCase().includes(q) || c.phone.includes(q));
  }, [searchCustomer]);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "#F8F0F5" }}>
      {/* Toast */}
      {toast && (
        <div
          className="fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium animate-fade-in"
          style={{ backgroundColor: "#2D1B2E" }}
        >
          {toast}
        </div>
      )}

      {/* Add Appointment Modal */}
      {showAddModal && (
        <AddAppointmentModal
          onClose={() => setShowAddModal(false)}
          onSubmit={(apt) => {
            const ok = handleAddAppointment(apt);
            if (ok) setShowAddModal(false);
          }}
        />
      )}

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

        {/* TỔNG QUAN */}
        {activeTab === "overview" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Chào buổi sáng! ☀️
              </h1>
              <p className="text-gray-500">Hôm nay có {appointments.filter(a => a.date === todayISO).length} lịch hẹn đang chờ bạn</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: "📅", label: "Lịch hẹn hôm nay", value: String(appointments.filter(a => a.date === todayISO).length), sub: "+2 so hôm qua",       subColor: "#10B981" },
                { icon: "💰", label: "Doanh thu tháng",   value: "48.5M đ",                                                       sub: "+15% so tháng trước", subColor: "#10B981" },
                { icon: "👥", label: "Khách mới",         value: "87",                                                            sub: "+12 so tháng trước",  subColor: "#10B981" },
                { icon: "⭐", label: "Đánh giá TB",       value: "4.95/5",                                                        sub: "Từ 1,200+ đánh giá",  subColor: "#6B7280" },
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

            <AppointmentsTable
              title="Lịch Hẹn Hôm Nay"
              items={appointments.filter(a => a.date === todayISO)}
              onConfirm={(id) => updateStatus(id, "confirmed")}
              onCancel={(id) => updateStatus(id, "cancelled")}
              onComplete={(id) => updateStatus(id, "done")}
            />
          </>
        )}

        {/* LỊCH HẸN */}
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
                onClick={() => setShowAddModal(true)}
                className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "#8B4B7A" }}
              >
                + Thêm lịch hẹn
              </button>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-6">
              {([
                { key: "all",     label: "Tất cả" },
                { key: "today",   label: "Hôm nay" },
                { key: "week",    label: "Tuần này" },
                { key: "pending", label: "Chờ xác nhận" },
              ] as { key: FilterTab; label: string }[]).map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilterTab(f.key)}
                  className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer"
                  style={filterTab === f.key
                    ? { backgroundColor: "#8B4B7A", color: "white", borderColor: "#8B4B7A" }
                    : { backgroundColor: "white", color: "#6B7280", borderColor: "#E5E7EB" }
                  }
                >
                  {f.label}
                  {f.key === "pending" && pendingCount > 0 && (
                    <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5">{pendingCount}</span>
                  )}
                </button>
              ))}
            </div>

            <AppointmentsTable
              title={`Danh Sách Lịch Hẹn (${filteredAppointments.length})`}
              items={filteredAppointments}
              onConfirm={(id) => updateStatus(id, "confirmed")}
              onCancel={(id) => updateStatus(id, "cancelled")}
              onComplete={(id) => updateStatus(id, "done")}
            />
          </>
        )}

        {/* KHÁCH HÀNG */}
        {activeTab === "customers" && (
          <>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                  Khách Hàng 👥
                </h1>
                <p className="text-gray-500">Hiển thị {filteredCustomers.length} / {customers.length} khách hàng</p>
              </div>
              <input
                type="text"
                value={searchCustomer}
                onChange={(e) => setSearchCustomer(e.target.value)}
                placeholder="🔍 Tìm theo tên hoặc SĐT..."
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
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-gray-400 text-sm">
                        Không tìm thấy khách hàng phù hợp với "{searchCustomer}"
                      </td>
                    </tr>
                  ) : filteredCustomers.map((c) => {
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

        {/* DOANH THU */}
        {activeTab === "revenue" && (
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
                Doanh Thu 💰
              </h1>
              <p className="text-gray-500">Thống kê doanh thu 5 tháng gần nhất</p>
            </div>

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

        {/* CÀI ĐẶT */}
        {activeTab === "settings" && <SettingsTab onToast={showToast} />}

      </main>
    </div>
  );
}

/* ───────── Reusable AppointmentsTable ───────── */
function AppointmentsTable({
  title,
  items,
  onConfirm,
  onCancel,
  onComplete,
}: {
  title: string;
  items: Appointment[];
  onConfirm: (id: string) => void;
  onCancel: (id: string) => void;
  onComplete: (id: string) => void;
}) {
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
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400 text-sm">
                  Không có lịch hẹn nào trong khoảng này
                </td>
              </tr>
            ) : items.map((apt) => {
              const badge = statusLabel(apt.status);
              return (
                <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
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
                        <button
                          onClick={() => onComplete(apt.id)}
                          className="px-3 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer hover:opacity-90"
                          style={{ backgroundColor: "#10B981" }}
                        >
                          Hoàn thành
                        </button>
                      )}
                      {apt.status === "pending" && (
                        <>
                          <button
                            onClick={() => onConfirm(apt.id)}
                            className="px-3 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer hover:opacity-90"
                            style={{ backgroundColor: "#3B82F6" }}
                          >
                            Xác nhận
                          </button>
                          <button
                            onClick={() => onCancel(apt.id)}
                            className="px-3 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer hover:opacity-90"
                            style={{ backgroundColor: "#EF4444" }}
                          >
                            Hủy
                          </button>
                        </>
                      )}
                      {apt.status === "confirmed" && (
                        <button
                          onClick={() => onCancel(apt.id)}
                          className="px-3 py-1 rounded-lg text-xs font-semibold text-white cursor-pointer hover:opacity-90"
                          style={{ backgroundColor: "#EF4444" }}
                        >
                          Hủy
                        </button>
                      )}
                      {apt.status === "done" && <span className="text-gray-300 text-xs">—</span>}
                      {apt.status === "cancelled" && <span className="text-gray-300 text-xs">—</span>}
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

/* ───────── AddAppointmentModal ───────── */
function AddAppointmentModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (apt: Omit<Appointment, "id" | "date" | "status">) => void;
}) {
  const [time, setTime] = useState("");
  const [customer, setCustomer] = useState("");
  const [service, setService] = useState(services[0] ?? "");
  const [staff, setStaff] = useState(staffList[0] ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!time) e.time = "Vui lòng chọn giờ";
    if (!/^[0-2]\d:[0-5]\d$/.test(time)) e.time = "Giờ không hợp lệ (định dạng HH:MM)";
    if (!customer.trim()) e.customer = "Vui lòng nhập tên khách hàng";
    if (customer.trim().length < 2) e.customer = "Tên khách hàng phải >= 2 ký tự";
    if (!service) e.service = "Vui lòng chọn dịch vụ";
    if (!staff) e.staff = "Vui lòng chọn nhân viên";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onSubmit({ time, customer: customer.trim(), service, staff });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}>
            Thêm Lịch Hẹn Mới
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
            aria-label="Đóng"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <Field label="Giờ hẹn" error={errors.time}>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
              style={{ borderColor: errors.time ? "#EF4444" : "#D4A5C2" }}
            />
          </Field>

          <Field label="Tên khách hàng" error={errors.customer}>
            <input
              type="text"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="VD: Nguyễn Thị Minh"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
              style={{ borderColor: errors.customer ? "#EF4444" : "#D4A5C2" }}
            />
          </Field>

          <Field label="Dịch vụ" error={errors.service}>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
              style={{ borderColor: errors.service ? "#EF4444" : "#D4A5C2" }}
            >
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>

          <Field label="Nhân viên phụ trách" error={errors.staff}>
            <select
              value={staff}
              onChange={(e) => setStaff(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
              style={{ borderColor: errors.staff ? "#EF4444" : "#D4A5C2" }}
            >
              {staffList.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
            style={{ borderColor: "#D4A5C2" }}
          >
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow-sm hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: "#8B4B7A" }}
          >
            Thêm lịch hẹn
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

/* ───────── SettingsTab ───────── */
function SettingsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [salonInfo, setSalonInfo] = useState({
    name: "Bella Salon & Spa",
    address: "456 Nguyễn Thị Minh Khai, Q3",
    phone: "0909 876 543",
    email: "bella@salon.vn",
  });

  const [hours, setHours] = useState([
    { day: "Thứ 2 – Thứ 6", open: "08:00", close: "20:00" },
    { day: "Thứ 7",         open: "08:00", close: "21:00" },
    { day: "Chủ nhật",      open: "09:00", close: "18:00" },
  ]);

  const [notifications, setNotifications] = useState([
    { label: "Nhắc lịch hẹn qua Zalo",           checked: true },
    { label: "Gửi SMS xác nhận",                 checked: true },
    { label: "Thông báo khách mới",              checked: false },
    { label: "Báo cáo doanh thu hàng tuần",     checked: true },
  ]);

  function saveSalonInfo() {
    if (!salonInfo.name.trim()) {
      onToast("⚠️ Tên salon không được để trống");
      return;
    }
    if (!/^[\d\s+\-()]{8,15}$/.test(salonInfo.phone)) {
      onToast("⚠️ Số điện thoại không hợp lệ");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(salonInfo.email)) {
      onToast("⚠️ Email không hợp lệ");
      return;
    }
    onToast(`✓ Đã lưu thông tin salon`);
  }

  return (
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
            {([
              { key: "name",    label: "Tên salon" },
              { key: "address", label: "Địa chỉ" },
              { key: "phone",   label: "Số điện thoại" },
              { key: "email",   label: "Email" },
            ] as { key: keyof typeof salonInfo; label: string }[]).map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={salonInfo[field.key]}
                  onChange={(e) => setSalonInfo({ ...salonInfo, [field.key]: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                  style={{ borderColor: "#D4A5C2" }}
                />
              </div>
            ))}
            <button
              onClick={saveSalonInfo}
              className="w-full py-2.5 rounded-xl text-white text-sm font-semibold mt-2 cursor-pointer hover:opacity-90"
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
            {hours.map((row, idx) => (
              <div key={row.day} className="flex items-center gap-3">
                <div className="w-32 text-sm font-medium text-gray-700">{row.day}</div>
                <input
                  type="time"
                  value={row.open}
                  onChange={(e) => setHours(hours.map((h, i) => i === idx ? { ...h, open: e.target.value } : h))}
                  className="px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#8B4B7A]/30"
                  style={{ borderColor: "#D4A5C2" }}
                />
                <span className="text-gray-400 text-sm">→</span>
                <input
                  type="time"
                  value={row.close}
                  onChange={(e) => setHours(hours.map((h, i) => i === idx ? { ...h, close: e.target.value } : h))}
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
            {notifications.map((item, idx) => (
              <label
                key={item.label}
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => setNotifications(notifications.map((n, i) => i === idx ? { ...n, checked: !n.checked } : n))}
              >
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
  );
}
