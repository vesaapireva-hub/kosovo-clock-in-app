import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen" style={{ background: "var(--surface-0)" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area — offset by sidebar width */}
      <main className="flex-1" style={{ marginLeft: "var(--sidebar-width)" }}>
        <Header />
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
