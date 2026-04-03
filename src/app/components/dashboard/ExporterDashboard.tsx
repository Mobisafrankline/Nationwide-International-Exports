import { Ship, FileText, DollarSign, Globe, MapPin, Package, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const volumeData = [
  { month: "Oct", volume: 4500 }, { month: "Nov", volume: 5200 }, { month: "Dec", volume: 4800 },
  { month: "Jan", volume: 6100 }, { month: "Feb", volume: 5500 }, { month: "Mar", volume: 7200 },
];

const shipments = [
  { id: "SHP-001", product: "Ethiopian Yirgacheffe AA", dest: "Hamburg, Germany", status: "In Transit", eta: "Apr 5", progress: 65 },
  { id: "SHP-002", product: "Darjeeling First Flush", dest: "Rotterdam, NL", status: "Customs", eta: "Apr 12", progress: 40 },
  { id: "SHP-003", product: "Colombian Supremo", dest: "New York, USA", status: "Loading", eta: "Apr 18", progress: 15 },
  { id: "SHP-004", product: "Kenya AA Premium", dest: "Tokyo, Japan", status: "Delivered", eta: "Mar 22", progress: 100 },
];

const pendingDocs = [
  { name: "Bill of Lading - SHP-001", type: "Shipping", due: "Mar 28" },
  { name: "Commercial Invoice - SHP-002", type: "Financial", due: "Mar 30" },
  { name: "Packing List - SHP-003", type: "Logistics", due: "Apr 2" },
];

export function ExporterDashboard() {
  const stats = [
    { label: "Active Shipments", value: "3", icon: Ship, color: "#1565C0" },
    { label: "Pending Documents", value: "3", icon: FileText, color: "#C9A227" },
    { label: "Revenue (YTD)", value: "$185K", icon: DollarSign, color: "#2E7D32" },
    { label: "Countries", value: "12", icon: Globe, color: "#6D4C41" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Exporter Dashboard</h1>
        <p className="text-muted-foreground" style={{ fontSize: "0.85rem" }}>Manage your shipments and logistics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border border-border rounded-2xl p-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: `${s.color}15` }}>
              <s.icon className="w-5 h-5" style={{ color: s.color }} />
            </div>
            <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</p>
            <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Export Volume (kg)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={volumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="month" style={{ fontSize: "0.75rem" }} />
              <YAxis style={{ fontSize: "0.75rem" }} />
              <Tooltip />
              <Bar dataKey="volume" fill="#6D4C41" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Pending Documents</h3>
          <div className="space-y-3">
            {pendingDocs.map((d) => (
              <div key={d.name} className="p-3 bg-[#C9A227]/5 rounded-xl">
                <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{d.name}</p>
                <div className="flex justify-between mt-1 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                  <span>{d.type}</span>
                  <span>Due: {d.due}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-2xl p-5">
        <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Shipments</h3>
        <div className="space-y-4">
          {shipments.map((s) => (
            <div key={s.id} className="p-4 bg-muted/30 rounded-xl">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <p style={{ fontSize: "0.95rem", fontWeight: 600 }}>{s.product}</p>
                  <div className="flex items-center gap-3 mt-1 text-muted-foreground" style={{ fontSize: "0.8rem" }}>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {s.dest}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ETA: {s.eta}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full ${
                  s.status === "Delivered" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : s.status === "In Transit" ? "bg-blue-100 text-blue-700" : s.status === "Customs" ? "bg-[#C9A227]/10 text-[#C9A227]" : "bg-muted text-muted-foreground"
                }`} style={{ fontSize: "0.75rem", fontWeight: 600 }}>
                  {s.status}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div className="bg-[#2E7D32] h-1.5 rounded-full" style={{ width: `${s.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
