import type { Metadata } from "next";
import DashboardClient from "./DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard — Bella Salon & Spa",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const params = await searchParams;

  if (params.key !== "admin123") {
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

  return <DashboardClient />;
}
