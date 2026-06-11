"use client";

import { useState } from "react";

// Mock initial employee list
const initialEmployees = [
  { id: 1, name: "Arben Krasniqi", role: "Developer", email: "arben@company.com", status: "Active", joinDate: "15 Jan 2024", initials: "AK", color: "#6366f1" },
  { id: 2, name: "Arta Berisha", role: "Designer", email: "arta@company.com", status: "Active", joinDate: "02 Feb 2024", initials: "AB", color: "#ec4899" },
  { id: 3, name: "Driton Hoxha", role: "Manager", email: "driton@company.com", status: "Active", joinDate: "10 Oct 2023", initials: "DH", color: "#f59e0b" },
  { id: 4, name: "Edona Gashi", role: "HR Lead", email: "edona@company.com", status: "Active", joinDate: "20 May 2022", initials: "EG", color: "#10b981" },
  { id: 5, name: "Faton Rexhepi", role: "Accountant", email: "faton@company.com", status: "Active", joinDate: "11 Nov 2024", initials: "FR", color: "#ef4444" },
  { id: 6, name: "Genta Morina", role: "Sales Rep", email: "genta@company.com", status: "Active", joinDate: "05 Jun 2023", initials: "GM", color: "#8b5cf6" },
  { id: 7, name: "Hana Salihu", role: "Support", email: "hana@company.com", status: "Inactive", joinDate: "01 Sep 2025", initials: "HS", color: "#06b6d4" },
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form state for new employee
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newRole || !newEmail) return;

    const newEmp = {
      id: employees.length + 1,
      name: newName,
      role: newRole,
      email: newEmail,
      status: "Active",
      joinDate: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      initials: newName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
      color: "#" + Math.floor(Math.random()*16777215).toString(16), // Random color
    };

    setEmployees([newEmp, ...employees]);
    
    // Reset form
    setNewName("");
    setNewRole("");
    setNewEmail("");
    setIsModalOpen(false);
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Employees</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Manage and view your company staff profiles
          </p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn btn-primary"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Employee
        </button>
      </div>

      {/* Filter and search bar */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            placeholder="Search employees..."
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
        <div className="text-sm" style={{ color: "var(--text-muted)" }}>
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>

      {/* Employees Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="animate-fade-in">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar" style={{ background: emp.color }}>
                        {emp.initials}
                      </div>
                      <span className="font-medium">{emp.name}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: "var(--text-secondary)" }}>{emp.role}</span>
                  </td>
                  <td>
                    <span style={{ color: "var(--text-secondary)" }} className="font-mono text-sm">{emp.email}</span>
                  </td>
                  <td>
                    <span style={{ color: "var(--text-muted)" }}>{emp.joinDate}</span>
                  </td>
                  <td>
                    <span className={`badge ${emp.status === "Active" ? "badge-success" : "badge-neutral"}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="btn btn-sm btn-ghost" title="Edit Employee">Edit</button>
                      <button 
                        className="btn btn-sm btn-ghost" 
                        style={{ color: "var(--danger-400)" }}
                        onClick={() => setEmployees(employees.filter(e => e.id !== emp.id))}
                        title="Delete Employee"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8" style={{ color: "var(--text-muted)" }}>
                    No employees found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass-card w-full max-w-md p-6 m-4 relative border" style={{ background: "var(--surface-1)", borderColor: "var(--border-strong)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Add New Employee</h2>
            
            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="input-label">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g., Valon Krasniqi"
                  className="input-field"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="input-label">Role / Position</label>
                <input
                  type="text"
                  placeholder="e.g., Software Engineer"
                  className="input-field"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="input-label">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g., valon@company.com"
                  className="input-field"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                >
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
