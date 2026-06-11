"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState("Prishtina Tech LLC");
  const [gracePeriod, setGracePeriod] = useState("15");
  const [language, setLanguage] = useState("Albanian");
  const [overtimeTracker, setOvertimeTracker] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Settings</h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          Configure company-wide rules, grace periods, language settings, and active preferences
        </p>
      </div>

      <div className="glass-card p-6">
        <form onSubmit={handleSave} className="space-y-6">
          {/* General settings */}
          <div className="space-y-4">
            <h3 className="text-base font-bold uppercase tracking-wider text-blue-400">General Settings</h3>
            <div className="h-px" style={{ background: "var(--border-subtle)" }} />

            <div>
              <label className="input-label">Company Name</label>
              <input
                type="text"
                className="input-field"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">Default Language</label>
                <select 
                  className="input-field" 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  style={{ background: "var(--surface-2)", color: "var(--text-primary)" }}
                >
                  <option value="English">English</option>
                  <option value="Albanian">Albanian (Shqip)</option>
                  <option value="Serbian">Serbian (Srpski)</option>
                </select>
              </div>

              <div>
                <label className="input-label">Late Grace Period (Minutes)</label>
                <input
                  type="number"
                  className="input-field"
                  value={gracePeriod}
                  onChange={(e) => setGracePeriod(e.target.value)}
                  min="0"
                  max="60"
                  required
                />
              </div>
            </div>
          </div>

          {/* Timekeeping preferences */}
          <div className="space-y-4 pt-4">
            <h3 className="text-base font-bold uppercase tracking-wider text-emerald-400">Kosovo Labor Compliance</h3>
            <div className="h-px" style={{ background: "var(--border-subtle)" }} />

            {/* Overtime Toggle */}
            <div className="flex items-center justify-between py-2">
              <div>
                <h4 className="font-semibold text-sm">Automated Overtime Calculation</h4>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Calculate daily work hours exceeding 8 hours as overtime according to Kosovo Labor Law.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={overtimeTracker}
                  onChange={() => setOvertimeTracker(!overtimeTracker)}
                  className="sr-only peer"
                />
                <div className={`w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
                  overtimeTracker ? "bg-blue-600" : ""
                }`} />
              </label>
            </div>

            {/* Notification alert Toggle */}
            <div className="flex items-center justify-between py-2">
              <div>
                <h4 className="font-semibold text-sm">Manager Notification Alerts</h4>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Receive notifications when an employee logs in late or takes an extended break.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={notificationsEnabled}
                  onChange={() => setNotificationsEnabled(!notificationsEnabled)}
                  className="sr-only peer"
                />
                <div className={`w-11 h-6 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
                  notificationsEnabled ? "bg-blue-600" : ""
                }`} />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4">
            <button type="submit" className="btn btn-primary btn-lg px-8">
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
