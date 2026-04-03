import { useState } from "react";
import { Ship, FileText, Calculator, CheckCircle2, Circle, MapPin, Package, Clock, ArrowRight } from "lucide-react";

const exportSteps = [
  { title: "Product Sourcing", desc: "Select and verify products for export", done: true },
  { title: "Quality Inspection", desc: "Third-party quality certification", done: true },
  { title: "Documentation", desc: "Prepare export documents", done: false },
  { title: "Customs Clearance", desc: "Submit for customs approval", done: false },
  { title: "Shipping", desc: "Book and track shipment", done: false },
  { title: "Delivery", desc: "Confirm receipt at destination", done: false },
];

const documents = [
  { name: "Certificate of Origin", status: "Complete", required: true },
  { name: "Phytosanitary Certificate", status: "Complete", required: true },
  { name: "Bill of Lading", status: "Pending", required: true },
  { name: "Commercial Invoice", status: "Pending", required: true },
  { name: "Packing List", status: "Not Started", required: true },
  { name: "Insurance Certificate", status: "Not Started", required: false },
  { name: "Fumigation Certificate", status: "Complete", required: true },
];

const shipments = [
  { id: "SHP-2024-001", product: "Ethiopian Yirgacheffe AA", qty: "2,000 lbs", dest: "Hamburg, Germany", status: "In Transit", eta: "Apr 5, 2026", progress: 65 },
  { id: "SHP-2024-002", product: "Darjeeling First Flush", qty: "500 kg", dest: "Rotterdam, Netherlands", status: "Customs", eta: "Apr 12, 2026", progress: 40 },
  { id: "SHP-2024-003", product: "Colombian Supremo", qty: "3,000 lbs", dest: "New York, USA", status: "Loading", eta: "Apr 18, 2026", progress: 15 },
];

export function ExporterHub() {
  const [tab, setTab] = useState<"guide" | "docs" | "tracking" | "calculator">("guide");
  const [calcWeight, setCalcWeight] = useState("1000");
  const [calcDest, setCalcDest] = useState("Europe");

  const costEstimate = () => {
    const w = parseFloat(calcWeight) || 0;
    const rates: Record<string, number> = { Europe: 0.45, "North America": 0.55, Asia: 0.35, Africa: 0.4 };
    const freight = w * (rates[calcDest] || 0.45);
    const insurance = freight * 0.02;
    const customs = freight * 0.05;
    const handling = 250;
    return { freight, insurance, customs, handling, total: freight + insurance + customs + handling };
  };

  const tabs = [
    { key: "guide", label: "Export Guide", icon: ArrowRight },
    { key: "docs", label: "Documents", icon: FileText },
    { key: "tracking", label: "Shipment Tracking", icon: Ship },
    { key: "calculator", label: "Cost Calculator", icon: Calculator },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1651649503984-5b5f3514d6f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJnbyUyMHNoaXBwaW5nJTIwY29udGFpbmVyJTIwcG9ydHxlbnwxfHx8fDE3NzQzNDI5NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.92), rgba(11,61,40,0.85))" }} />
        <div className="relative px-8 py-12 text-white">
          <p className="text-[#C8920A] uppercase tracking-widest mb-1" style={{ fontSize: "0.65rem", fontWeight: 700 }}>International Trade</p>
          <h1 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Exporter Hub</h1>
          <p className="text-white/60 mt-1" style={{ fontSize: "0.9rem" }}>Everything you need for seamless international trade</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 mb-8 pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl whitespace-nowrap transition font-semibold ${
              tab === t.key ? "text-white" : "bg-white text-[#7D6B58] hover:text-[#1A1108]"
            }`}
            style={{ fontSize: "0.875rem", background: tab === t.key ? "#0B3D28" : undefined, border: tab === t.key ? "none" : "1px solid rgba(139,85,35,0.12)" }}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* Export Guide */}
      {tab === "guide" && (
        <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 12px rgba(26,17,8,0.06)" }}>
          <h2 className="font-bold text-[#1A1108] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem" }}>Export Process Steps</h2>
          <div className="space-y-4">
            {exportSteps.map((step, i) => (
              <div key={step.title} className="flex gap-4 items-start">
                <div className="flex flex-col items-center">
                  {step.done ? (
                    <CheckCircle2 className="w-7 h-7 text-[#0B3D28]" />
                  ) : (
                    <Circle className="w-7 h-7 text-[#EEE8DE]" />
                  )}
                  {i < exportSteps.length - 1 && (
                    <div className={`w-0.5 h-8 mt-1 ${step.done ? "bg-[#0B3D28]" : "bg-[#EEE8DE]"}`} />
                  )}
                </div>
                <div className={`pb-6 ${!step.done ? "opacity-40" : ""}`}>
                  <p className="font-semibold text-[#1A1108]" style={{ fontSize: "1rem" }}>Step {i + 1}: {step.title}</p>
                  <p className="text-[#7D6B58]" style={{ fontSize: "0.85rem" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Documents */}
      {tab === "docs" && (
        <div className="bg-white border border-border rounded-2xl p-6">
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }} className="mb-6">Document Checklist</h2>
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.name} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <FileText className={`w-5 h-5 ${doc.status === "Complete" ? "text-[#2E7D32]" : doc.status === "Pending" ? "text-[#C9A227]" : "text-muted-foreground"}`} />
                  <div>
                    <p style={{ fontSize: "0.9rem", fontWeight: 600 }}>{doc.name}</p>
                    {doc.required && <span className="text-destructive" style={{ fontSize: "0.7rem" }}>Required</span>}
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded-lg ${
                    doc.status === "Complete" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : doc.status === "Pending" ? "bg-[#C9A227]/10 text-[#C9A227]" : "bg-muted text-muted-foreground"
                  }`}
                  style={{ fontSize: "0.75rem", fontWeight: 600 }}
                >
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tracking */}
      {tab === "tracking" && (
        <div className="space-y-4">
          {shipments.map((s) => (
            <div key={s.id} className="bg-white border border-border rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{s.id}</p>
                  <p style={{ fontSize: "1.05rem", fontWeight: 700 }}>{s.product}</p>
                  <div className="flex items-center gap-4 mt-1 text-muted-foreground" style={{ fontSize: "0.8rem" }}>
                    <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5" /> {s.qty}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {s.dest}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ETA: {s.eta}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full ${
                  s.status === "In Transit" ? "bg-blue-100 text-blue-700" : s.status === "Customs" ? "bg-[#C9A227]/10 text-[#C9A227]" : "bg-[#2E7D32]/10 text-[#2E7D32]"
                }`} style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                  {s.status}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-[#2E7D32] h-2 rounded-full transition-all" style={{ width: `${s.progress}%` }} />
              </div>
              <p className="text-muted-foreground mt-1 text-right" style={{ fontSize: "0.75rem" }}>{s.progress}% complete</p>
            </div>
          ))}
        </div>
      )}

      {/* Calculator */}
      {tab === "calculator" && (
        <div className="bg-white border border-border rounded-2xl p-6 max-w-xl">
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }} className="mb-6">Export Cost Calculator</h2>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block mb-1 text-muted-foreground" style={{ fontSize: "0.85rem" }}>Weight (kg)</label>
              <input type="number" value={calcWeight} onChange={(e) => setCalcWeight(e.target.value)} className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl" />
            </div>
            <div>
              <label className="block mb-1 text-muted-foreground" style={{ fontSize: "0.85rem" }}>Destination</label>
              <select value={calcDest} onChange={(e) => setCalcDest(e.target.value)} className="w-full px-4 py-2.5 bg-muted/30 border border-border rounded-xl">
                {["Europe", "North America", "Asia", "Africa"].map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div className="p-4 bg-[#2E7D32]/5 rounded-xl space-y-3">
            {[
              { label: "Freight", val: costEstimate().freight },
              { label: "Insurance", val: costEstimate().insurance },
              { label: "Customs & Duties", val: costEstimate().customs },
              { label: "Handling", val: costEstimate().handling },
            ].map((item) => (
              <div key={item.label} className="flex justify-between" style={{ fontSize: "0.9rem" }}>
                <span className="text-muted-foreground">{item.label}</span>
                <span style={{ fontWeight: 600 }}>${item.val.toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-3 flex justify-between">
              <span style={{ fontSize: "1rem", fontWeight: 700 }}>Total Estimated Cost</span>
              <span className="text-[#2E7D32]" style={{ fontSize: "1.25rem", fontWeight: 800 }}>${costEstimate().total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}