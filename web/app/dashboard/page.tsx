"use client";

/* =============================================
   DASHBOARD OVERVIEW PAGE
   Shows stat cards + today's attendance table
   Uses mock data — will be replaced with Supabase later
   ============================================= */

// ----- Mock data (will come from database later) -----
const stats = [
  {
    label: "Total Employees",
    value: "48",
    change: "+3 this month",
    changeType: "neutral" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    color: "var(--primary-500)",
  },
  {
    label: "Clocked In",
    value: "32",
    change: "67% of staff",
    changeType: "success" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    color: "var(--accent-500)",
  },
  {
    label: "On Break",
    value: "5",
    change: "Avg 28 min",
    changeType: "warning" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    color: "var(--warning-500)",
  },
  {
    label: "Late Today",
    value: "3",
    change: "−2 vs yesterday",
    changeType: "danger" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    color: "var(--danger-500)",
  },
];

const attendanceRecords = [
  { name: "Arben Krasniqi", role: "Developer", clockIn: "08:02", clockOut: null, status: "working", breakTime: "0 min", initials: "AK", color: "#6366f1" },
  { name: "Arta Berisha", role: "Designer", clockIn: "07:55", clockOut: null, status: "break", breakTime: "15 min", initials: "AB", color: "#ec4899" },
  { name: "Driton Hoxha", role: "Manager", clockIn: "08:30", clockOut: null, status: "working", breakTime: "0 min", initials: "DH", color: "#f59e0b" },
  { name: "Edona Gashi", role: "HR Lead", clockIn: "07:45", clockOut: null, status: "working", breakTime: "30 min", initials: "EG", color: "#10b981" },
  { name: "Faton Rexhepi", role: "Accountant", clockIn: "09:15", clockOut: null, status: "late", breakTime: "0 min", initials: "FR", color: "#ef4444" },
  { name: "Genta Morina", role: "Sales Rep", clockIn: "08:00", clockOut: "16:05", status: "done", breakTime: "45 min", initials: "GM", color: "#8b5cf6" },
  { name: "Hana Salihu", role: "Support", clockIn: "08:10", clockOut: null, status: "working", breakTime: "12 min", initials: "HS", color: "#06b6d4" },
  { name: "Ilir Mustafa", role: "Developer", clockIn: null, clockOut: null, status: "absent", breakTime: "—", initials: "IM", color: "#64748b" },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "working":
      return (
        <span className="badge badge-success">
          <span className="status-dot status-dot-active" />
          Working
        </span>
      );
    case "break":
      return (
        <span className="badge badge-warning">
          <span className="status-dot status-dot-break" />
          On Break
        </span>
      );
    case "late":
      return (
        <span className="badge badge-danger">
          <span className="status-dot status-dot-active" />
          Late
        </span>
      );
    case "done":
      return (
        <span className="badge badge-info">
          ✓ Done
        </span>
      );
    case "absent":
      return (
        <span className="badge badge-neutral">
          <span className="status-dot status-dot-offline" />
          Absent
        </span>
      );
    default:
      return null;
  }
}

function getChangeColor(type: string) {
  switch (type) {
    case "success": return "var(--accent-400)";
    case "warning": return "var(--warning-400)";
    case "danger": return "var(--danger-400)";
    default: return "var(--text-muted)";
  }
}

export default function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* ===== STAT CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`stat-card animate-fade-in animate-delay-${i + 1}`}
          >
            <div className="flex items-center justify-between">
              <span className="stat-label">{stat.label}</span>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: `${stat.color}15`,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-change" style={{ color: getChangeColor(stat.changeType) }}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* ===== TODAY'S ATTENDANCE TABLE ===== */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: "0.25s" }}>
        {/* Table header */}
        <div className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: "var(--border-subtle)" }}>
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
              Today&apos;s Attendance
            </h2>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
              Real-time employee status for{" "}
              {new Date().toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn btn-sm btn-secondary" id="export-attendance-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Break Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record, i) => (
                <tr key={i} className={`animate-fade-in`} style={{ animationDelay: `${0.3 + i * 0.04}s` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        className="avatar"
                        style={{ background: record.color }}
                      >
                        {record.initials}
                      </div>
                      <span className="font-medium">{record.name}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: "var(--text-secondary)" }}>{record.role}</span>
                  </td>
                  <td>
                    <span className="font-mono text-sm">
                      {record.clockIn || "—"}
                    </span>
                  </td>
                  <td>
                    <span className="font-mono text-sm">
                      {record.clockOut || "—"}
                    </span>
                  </td>
                  <td>
                    <span style={{ color: "var(--text-secondary)" }}>
                      {record.breakTime}
                    </span>
                  </td>
                  <td>{getStatusBadge(record.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
