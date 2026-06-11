"use client";

import { useState } from "react";

const initialLogs = [
  { name: "Arben Krasniqi", date: "12 Jun 2026", clockIn: "08:02", clockOut: "—", status: "Working", location: "Prishtina Main Office" },
  { name: "Arta Berisha", date: "12 Jun 2026", clockIn: "07:55", clockOut: "—", status: "On Break", location: "Prishtina Main Office" },
  { name: "Driton Hoxha", date: "12 Jun 2026", clockIn: "08:30", clockOut: "—", status: "Working", location: "Prizren Branch" },
  { name: "Edona Gashi", date: "12 Jun 2026", clockIn: "07:45", clockOut: "—", status: "Working", location: "Prishtina Main Office" },
  { name: "Faton Rexhepi", date: "12 Jun 2026", clockIn: "09:15", clockOut: "—", status: "Late", location: "Gjilan Office" },
  
  { name: "Genta Morina", date: "11 Jun 2026", clockIn: "08:00", clockOut: "16:05", status: "Done", location: "Prishtina Main Office" },
  { name: "Arben Krasniqi", date: "11 Jun 2026", clockIn: "08:04", clockOut: "16:30", status: "Done", location: "Prishtina Main Office" },
  { name: "Arta Berisha", date: "11 Jun 2026", clockIn: "08:12", clockOut: "16:00", status: "Done", location: "Prishtina Main Office" },
  { name: "Driton Hoxha", date: "11 Jun 2026", clockIn: "08:28", clockOut: "17:00", status: "Done", location: "Prizren Branch" },
  { name: "Edona Gashi", date: "11 Jun 2026", clockIn: "07:50", clockOut: "16:02", status: "Done", location: "Prishtina Main Office" },
];

export default function AttendancePage() {
  const [logs] = useState(initialLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          log.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || log.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Attendance Logs</h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          View, search, and filter historical employee clock-in and clock-out logs
        </p>
      </div>

      {/* Filters */}
      <div className="glass-card p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search employee or location..."
              className="input-field pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute left-3.5 top-3.5 text-muted pointer-events-none" style={{ color: "var(--text-muted)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>

          {/* Status Dropdown */}
          <div className="w-full sm:w-48">
            <select 
              className="input-field" 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ background: "var(--surface-2)", color: "var(--text-primary)" }}
            >
              <option value="All">All Statuses</option>
              <option value="Working">Working</option>
              <option value="On Break">On Break</option>
              <option value="Late">Late</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>

        <div className="text-sm" style={{ color: "var(--text-muted)" }}>
          Showing {filteredLogs.length} attendance events
        </div>
      </div>

      {/* Logs Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log, i) => (
                <tr key={i} className="animate-fade-in">
                  <td className="font-semibold">{log.name}</td>
                  <td>{log.date}</td>
                  <td className="font-mono text-sm">{log.clockIn}</td>
                  <td className="font-mono text-sm">{log.clockOut}</td>
                  <td>
                    <span style={{ color: "var(--text-secondary)" }}>{log.location}</span>
                  </td>
                  <td>
                    <span className={`badge ${
                      log.status === "Working" ? "badge-success" :
                      log.status === "On Break" ? "badge-warning" :
                      log.status === "Late" ? "badge-danger" : "badge-info"
                    }`}>
                      {log.status === "Working" && <span className="status-dot status-dot-active mr-1" />}
                      {log.status === "On Break" && <span className="status-dot status-dot-break mr-1" />}
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8" style={{ color: "var(--text-muted)" }}>
                    No attendance logs found matching filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
