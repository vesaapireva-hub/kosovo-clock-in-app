"use client";

import { useState } from "react";

export default function ReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState("June 2026");
  const [reportType, setReportType] = useState("Hours Summary");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Reports & Analytics</h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          Export hours worked, generate monthly salary support logs, and analyze attendance rates
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="stat-card">
          <span className="stat-label">Average Workday Length</span>
          <div className="stat-value">7h 48m</div>
          <p className="stat-change" style={{ color: "var(--accent-400)" }}>+12m vs last month</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">On-Time Arrival Rate</span>
          <div className="stat-value">91.4%</div>
          <p className="stat-change" style={{ color: "var(--accent-400)" }}>+2.1% improvement</p>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Productive Hours</span>
          <div className="stat-value">1,420h</div>
          <p className="stat-change" style={{ color: "var(--text-muted)" }}>June 2026 accrued hours</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Generator Box */}
        <div className="glass-card p-6 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ color: "var(--text-primary)" }}>Generate Export File</h3>
            
            <div className="space-y-4">
              <div>
                <label className="input-label">Report Type</label>
                <select 
                  className="input-field" 
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  style={{ background: "var(--surface-2)", color: "var(--text-primary)" }}
                >
                  <option value="Hours Summary">Total Hours Worked</option>
                  <option value="Late Checkins">Late Check-ins Log</option>
                  <option value="Break Times">Break Time Violations</option>
                </select>
              </div>

              <div>
                <label className="input-label">Select Month</label>
                <select 
                  className="input-field" 
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  style={{ background: "var(--surface-2)", color: "var(--text-primary)" }}
                >
                  <option value="June 2026">June 2026</option>
                  <option value="May 2026">May 2026</option>
                  <option value="April 2026">April 2026</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <button 
              className="btn btn-primary w-full"
              onClick={() => alert(`Exporting "${reportType}" for ${selectedMonth} as CSV`)}
            >
              Export CSV for Excel
            </button>
            <button 
              className="btn btn-secondary w-full"
              onClick={() => alert(`Exporting "${reportType}" for ${selectedMonth} as PDF`)}
            >
              Export PDF Report
            </button>
          </div>
        </div>

        {/* Graphical Hours Chart (Mocked with CSS) */}
        <div className="lg:col-span-2 glass-card p-6 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>Daily Attendance Trend</h3>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Average daily employee occupancy this week</p>
          </div>

          {/* Bar Graph Simulation */}
          <div className="flex items-end justify-between gap-2 h-44 px-2 select-none">
            {[
              { day: "Mon", val: 88 },
              { day: "Tue", val: 92 },
              { day: "Wed", val: 95 },
              { day: "Thu", val: 86 },
              { day: "Fri", val: 78 },
              { day: "Sat", val: 20 },
              { day: "Sun", val: 0 }
            ].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full rounded-t-md overflow-hidden bg-slate-800" style={{ height: "140px" }}>
                  {/* Glowing height indicator */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 rounded-t-md transition-all duration-500"
                    style={{ 
                      height: `${d.val}%`, 
                      background: "linear-gradient(to top, var(--primary-800), var(--primary-500))",
                      boxShadow: "0 0 8px rgba(59, 130, 246, 0.2)"
                    }}
                  />
                  {d.val > 0 && (
                    <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-white/80">
                      {d.val}%
                    </span>
                  )}
                </div>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{d.day}</span>
              </div>
            ))}
          </div>

          <div className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
            * Standard weekend drops are normal. Peak productivity reached on Wednesdays (95%).
          </div>
        </div>
      </div>
    </div>
  );
}
