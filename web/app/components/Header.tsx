"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Europe/Belgrade", // Kosovo uses CET/CEST
        })
      );
      setCurrentDate(
        now.toLocaleDateString("en-GB", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "Europe/Belgrade",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="flex items-center justify-between px-8 py-4 border-b"
      style={{
        borderColor: "var(--border-subtle)",
        background: "rgba(17, 24, 39, 0.6)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      {/* Left side — greeting */}
      <div>
        <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
          Good{" "}
          {new Date().getHours() < 12
            ? "morning"
            : new Date().getHours() < 18
            ? "afternoon"
            : "evening"}
          , Admin 👋
        </h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
          Here&apos;s what&apos;s happening today
        </p>
      </div>

      {/* Right side — time + actions */}
      <div className="flex items-center gap-5">
        {/* Live clock */}
        <div className="text-right hidden sm:block">
          <p className="text-sm font-mono font-semibold" style={{ color: "var(--text-primary)" }}>
            {currentTime || "--:--:--"}
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {currentDate || "Loading..."}
          </p>
        </div>

        {/* Divider */}
        <div className="w-px h-8 hidden sm:block" style={{ background: "var(--border-default)" }} />

        {/* Notifications bell */}
        <button
          id="notifications-btn"
          className="btn-ghost btn-icon relative rounded-xl p-2.5"
          title="Notifications"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {/* Notification dot */}
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{
              background: "var(--danger-500)",
              boxShadow: "0 0 6px rgba(239, 68, 68, 0.5)",
            }}
          />
        </button>
      </div>
    </header>
  );
}
