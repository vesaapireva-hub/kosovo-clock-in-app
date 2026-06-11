"use client";

import { useState } from "react";

const initialLocations = [
  { id: 1, name: "Prishtina Main Office", address: "Rruga UÇK, Prishtinë", latitude: 42.6629, longitude: 21.1655, qrValue: "loc_prishtina_main", created: "12 Jan 2024" },
  { id: 2, name: "Prizren Branch", address: "Rruga Sheshi i Shatërvant, Prizren", latitude: 42.2198, longitude: 20.7415, qrValue: "loc_prizren_branch", created: "04 May 2024" },
  { id: 3, name: "Gjilan Office", address: "Bulevardi i Pavarësisë, Gjilan", latitude: 42.4635, longitude: 21.4694, qrValue: "loc_gjilan_office", created: "20 Nov 2024" },
];

export default function QrCodesPage() {
  const [locations, setLocations] = useState(initialLocations);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newLat, setNewLat] = useState("");
  const [newLng, setNewLng] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<typeof locations[0] | null>(null);

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newAddress) return;

    const newLoc = {
      id: locations.length + 1,
      name: newName,
      address: newAddress,
      latitude: parseFloat(newLat) || 42.6629, // Defaults to Prishtina
      longitude: parseFloat(newLng) || 21.1655,
      qrValue: `loc_${newName.toLowerCase().replace(/\s+/g, "_")}`,
      created: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    };

    setLocations([...locations, newLoc]);
    setNewName("");
    setNewAddress("");
    setNewLat("");
    setNewLng("");
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>QR Codes & Locations</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Generate QR codes for your physical office locations for employee check-ins
          </p>
        </div>
        
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Location
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Location List (Left 2 columns) */}
        <div className="lg:col-span-2 space-y-4">
          {locations.map((loc) => (
            <div 
              key={loc.id} 
              className={`glass-card p-5 cursor-pointer border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                selectedLocation?.id === loc.id ? "border-blue-500 bg-blue-500/5" : ""
              }`}
              onClick={() => setSelectedLocation(loc)}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>{loc.name}</h3>
                  <span className="badge badge-success">Active</span>
                </div>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{loc.address}</p>
                <div className="flex gap-4 text-xs font-mono mt-1" style={{ color: "var(--text-muted)" }}>
                  <span>Lat: {loc.latitude}</span>
                  <span>Lng: {loc.longitude}</span>
                  <span>Added: {loc.created}</span>
                </div>
              </div>

              <button 
                className="btn btn-secondary btn-sm self-start sm:self-center"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLocation(loc);
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <rect x="7" y="7" width="3" height="3" />
                  <rect x="14" y="7" width="3" height="3" />
                  <rect x="7" y="14" width="3" height="3" />
                  <rect x="14" y="14" width="3" height="3" />
                </svg>
                View QR Code
              </button>
            </div>
          ))}
        </div>

        {/* QR Code Preview Pane (Right 1 column) */}
        <div className="glass-card p-6 flex flex-col items-center justify-between min-h-[400px]">
          {selectedLocation ? (
            <div className="w-full flex flex-col items-center text-center space-y-6 animate-fade-in">
              <div>
                <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>{selectedLocation.name}</h3>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Scan to clock-in/out</p>
              </div>

              {/* Mock QR Code container */}
              <div className="p-4 bg-white rounded-xl shadow-inner relative">
                {/* Visual grid representing QR Code */}
                <div className="w-48 h-48 bg-slate-900 flex flex-wrap p-3 rounded-lg gap-1.5 justify-center items-center">
                  {/* Position detection markers */}
                  <div className="absolute top-8 left-8 w-12 h-12 border-4 border-slate-900 bg-white p-1">
                    <div className="w-full h-full bg-slate-900" />
                  </div>
                  <div className="absolute top-8 right-8 w-12 h-12 border-4 border-slate-900 bg-white p-1">
                    <div className="w-full h-full bg-slate-900" />
                  </div>
                  <div className="absolute bottom-28 left-8 w-12 h-12 border-4 border-slate-900 bg-white p-1">
                    <div className="w-full h-full bg-slate-900" />
                  </div>
                  {/* Fake noisy dots */}
                  <div className="text-white/20 font-mono text-[9px] select-none tracking-widest break-all h-full w-full flex items-center justify-center p-8 text-center leading-none">
                    KOSOVATIME KOSOVATIME KOSOVATIME QR CODE GENERATED {selectedLocation.qrValue}
                  </div>
                </div>
              </div>

              <div className="w-full space-y-2">
                <button 
                  className="btn btn-primary w-full"
                  onClick={() => alert(`Printing QR Code for ${selectedLocation.name}`)}
                >
                  Print QR Code
                </button>
                <button 
                  className="btn btn-secondary w-full"
                  onClick={() => alert(`Downloading QR Code image file for ${selectedLocation.name}`)}
                >
                  Download PNG
                </button>
              </div>
            </div>
          ) : (
            <div className="m-auto text-center py-12 space-y-3" style={{ color: "var(--text-muted)" }}>
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <rect x="7" y="7" width="3" height="3" />
                  <rect x="14" y="7" width="3" height="3" />
                  <rect x="7" y="14" width="3" height="3" />
                  <rect x="14" y="14" width="3" height="3" />
                </svg>
              </div>
              <p className="font-semibold text-sm">No Location Selected</p>
              <p className="text-xs max-w-xs mx-auto">
                Select an office location from the list on the left to view, generate, or print its attendance QR code.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Location Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass-card w-full max-w-md p-6 m-4 relative border" style={{ background: "var(--surface-1)", borderColor: "var(--border-strong)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Add Office Location</h2>
            
            <form onSubmit={handleAddLocation} className="space-y-4">
              <div>
                <label className="input-label">Office / Branch Name</label>
                <input
                  type="text"
                  placeholder="e.g., Mitrovica Hub"
                  className="input-field"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="input-label">Physical Address</label>
                <input
                  type="text"
                  placeholder="e.g., Rruga Mbretëresha Teutë, Mitrovicë"
                  className="input-field"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Latitude (Optional)</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="e.g., 42.8913"
                    className="input-field"
                    value={newLat}
                    onChange={(e) => setNewLat(e.target.value)}
                  />
                </div>
                <div>
                  <label className="input-label">Longitude (Optional)</label>
                  <input
                    type="number"
                    step="any"
                    placeholder="e.g., 20.8660"
                    className="input-field"
                    value={newLng}
                    onChange={(e) => setNewLng(e.target.value)}
                  />
                </div>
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
                  Create Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
