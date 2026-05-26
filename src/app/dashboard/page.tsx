import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard — Bella Salon & Spa",
};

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

function statusLabel(s: Appointment["status"]) {
  switch (s) {
    case "pending":
      return { label: "Chờ xác nhận", bg: "#FEF3C7", color: "#92400E" };
    case "confirmed":
      return { label: "Đã xác nhận", bg: "#DBEAFE", color: "#1E40AF" };
    case "in-progress":
      return { label: "Đang thực hiện", bg: "#EDE9FE", color: "#5B21B6" };
    case "done":
      return { label: "Hoàn thành", bg: "#D1FAE5", color: "#065F46" };
  }
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const params = await searchParams;
  const key = params.key;

  if (key !== "admin123") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
        style={{ backgroundColor: "#FDF6FA" }}
      >
        <div className="text-6xl">🔒</div>
        <h1
          className="text-3xl font-bold text-center"
          style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
        >
          Truy cập bị từ chối
        </h1>
        <p className="text-gray-500 text-center">
          Vui lòng cung cấp mã truy cập hợp lệ trong URL:
          <br />
          <code className="bg-gray-100 px-2 py-1 rounded text-sm mt-1 inline-block">
            /dashboard?key=admin123
          </code>
        </p>
        <a
          href="/"
          className="px-6 py-3 rounded-full text-white font-semibold"
          style={{ backgroundColor: "#8B4B7A" }}
        >
          ← Về trang chủ
        </a>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "#F8F0F5" }}>
      {/* Sidebar */}
      <aside
        className="fixed top-0 left-0 h-full w-56 flex flex-col py-6 z-40"
        style={{ backgroundColor: "#2D1B2E" }}
      >
        <div className="px-6 mb-8">
          <span
            className="text-lg font-bold"
            style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96E" }}
          >
            ✨ Bella Admin
          </span>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {[
            { icon: "📊", label: "Tổng quan", active: true },
            { icon: "📅", label: "Lịch hẹn", active: false },
            { icon: "👥", label: "Khách hàng", active: false },
            { icon: "💰", label: "Doanh thu", active: false },
            { icon: "⚙️", label: "Cài đặt", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left"
              style={
                item.active
                  ? { backgroundColor: "#8B4B7A", color: "white" }
                  : { color: "#D4A5C2" }
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-6 mt-auto">
          <a
            href="/"
            className="text-xs text-gray-500 hover:text-[#D4A5C2] transition-colors"
          >
            ← Về trang chủ
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-56 flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-3xl font-bold mb-1"
            style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}
          >
            Chào buổi sáng! ☀️
          </h1>
          <p className="text-gray-500">Hôm nay có 12 lịch hẹn đang chờ bạn</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: "📅", label: "Lịch hẹn hôm nay", value: "12", sub: "+2 so hôm qua" },
            { icon: "💰", label: "Doanh thu tháng", value: "48.5M đ", sub: "+15% so tháng trước" },
            { icon: "👥", label: "Khách mới", value: "87", sub: "+12 so tháng trước" },
            { icon: "⭐", label: "Đánh giá TB", value: "4.95/5", sub: "Từ 1,200+ đánh giá" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-[#D4A5C2]/20"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div
                className="text-2xl font-bold mb-1"
                style={{ fontFamily: "var(--font-cormorant)", color: "#8B4B7A" }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-medium text-gray-500 mb-1">{stat.label}</div>
              <div className="text-xs text-green-600">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Appointments table */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#D4A5C2]/20 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2
              className="text-xl font-bold"
              style={{ fontFamily: "var(--font-cormorant)", color: "#2D1B2E" }}
            >
              Lịch Hẹn Hôm Nay
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  {["Giờ", "Khách hàng", "Dịch vụ", "Nhân viên", "Trạng thái", "Hành động"].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide"
                      >
                        {col}
                      </th>
                    )
                  )}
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
                            <button
                              className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                              style={{ backgroundColor: "#10B981" }}
                            >
                              Hoàn thành
                            </button>
                          )}
                          {apt.status === "pending" && (
                            <>
                              <button
                                className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                                style={{ backgroundColor: "#3B82F6" }}
                              >
                                Xác nhận
                              </button>
                              <button
                                className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                                style={{ backgroundColor: "#EF4444" }}
                              >
                                Hủy
                              </button>
                            </>
                          )}
                          {apt.status === "confirmed" && (
                            <button
                              className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                              style={{ backgroundColor: "#EF4444" }}
                            >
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
      </main>
    </div>
  );
}
