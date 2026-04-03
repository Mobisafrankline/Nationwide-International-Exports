import { useState } from "react";
import { BarChart3, TrendingUp, TrendingDown, ArrowUpRight, Globe } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const coffeeData = [
  { month: "Jul", arabica: 4.1, robusta: 1.85 },
  { month: "Aug", arabica: 4.25, robusta: 1.9 },
  { month: "Sep", arabica: 4.5, robusta: 1.95 },
  { month: "Oct", arabica: 4.35, robusta: 2.0 },
  { month: "Nov", arabica: 4.6, robusta: 1.98 },
  { month: "Dec", arabica: 4.45, robusta: 2.05 },
  { month: "Jan", arabica: 4.7, robusta: 2.08 },
  { month: "Feb", arabica: 4.55, robusta: 2.1 },
  { month: "Mar", arabica: 4.82, robusta: 2.14 },
];

const teaData = [
  { month: "Jul", green: 11.2, black: 7.8 },
  { month: "Aug", green: 11.5, black: 8.0 },
  { month: "Sep", green: 11.8, black: 8.2 },
  { month: "Oct", green: 12.0, black: 8.4 },
  { month: "Nov", green: 12.3, black: 8.6 },
  { month: "Dec", green: 11.9, black: 8.5 },
  { month: "Jan", green: 12.1, black: 8.7 },
  { month: "Feb", green: 12.4, black: 8.8 },
  { month: "Mar", green: 12.5, black: 8.9 },
];

const volumeData = [
  { month: "Jul", coffee: 1200, tea: 800 },
  { month: "Aug", coffee: 1350, tea: 900 },
  { month: "Sep", coffee: 1100, tea: 750 },
  { month: "Oct", coffee: 1500, tea: 1050 },
  { month: "Nov", coffee: 1400, tea: 980 },
  { month: "Dec", coffee: 1250, tea: 870 },
  { month: "Jan", coffee: 1600, tea: 1100 },
  { month: "Feb", coffee: 1450, tea: 1020 },
  { month: "Mar", coffee: 1700, tea: 1150 },
];

const regionData = [
  { name: "East Africa", value: 35, color: "#0B3D28" },
  { name: "South America", value: 28, color: "#8B5523" },
  { name: "Southeast Asia", value: 20, color: "#C8920A" },
  { name: "South Asia", value: 12, color: "#1565C0" },
  { name: "Others", value: 5, color: "#9E9E9E" },
];

const insights = [
  { title: "Arabica prices up 17.5% YoY", description: "Supply constraints in Brazil and strong demand from specialty roasters driving prices.", trend: "up" as const },
  { title: "Green tea demand surging", description: "Health-conscious markets in EU and US pushing premium tea prices to record levels.", trend: "up" as const },
  { title: "Robusta supply tightening", description: "Vietnamese harvest delays expected to impact Q2 supply, supporting higher prices.", trend: "up" as const },
  { title: "Black tea stable", description: "Kenyan production meeting demand, prices holding steady with slight upward bias.", trend: "neutral" as const },
];

export function MarketIntelligence() {
  const [tab, setTab] = useState<"coffee" | "tea">("coffee");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)" }}>
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Analytics</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 4vw, 1.9rem)", fontWeight: 700, color: "#1A1108", lineHeight: 1 }}>Market Intelligence</h1>
        </div>
      </div>
      <p className="text-[#7D6B58] mb-6 sm:mb-8" style={{ fontSize: "0.9rem" }}>Real-time market analytics and global price trends</p>

      {/* Tab Toggle */}
      <div className="inline-flex rounded-xl p-1 mb-8" style={{ background: "#EEE8DE" }}>
        {(["coffee", "tea"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-6 py-2 rounded-lg transition-all ${tab === t ? "text-white shadow-md" : "text-[#7D6B58] hover:text-[#1A1108]"}`}
            style={{ fontSize: "0.875rem", fontWeight: 600, textTransform: "capitalize", background: tab === t ? "#0B3D28" : "transparent" }}
          >
            {t === "coffee" ? "☕ Coffee" : "🍵 Tea"}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {(tab === "coffee"
          ? [
              { label: "Arabica", price: "$4.82/lb", change: "+2.3%", up: true },
              { label: "Robusta", price: "$2.14/lb", change: "+0.8%", up: true },
              { label: "Avg Volume", price: "1,394 tons", change: "+12%", up: true },
              { label: "Active Lots", price: "342", change: "+5", up: true },
            ]
          : [
              { label: "Green Tea", price: "$12.50/kg", change: "-1.2%", up: false },
              { label: "Black Tea", price: "$8.90/kg", change: "+3.1%", up: true },
              { label: "Avg Volume", price: "958 tons", change: "+8%", up: true },
              { label: "Active Lots", price: "189", change: "+3", up: true },
            ]
        ).map((m) => (
          <div key={m.label} className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
            <p className="text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.62rem", fontWeight: 700 }}>{m.label}</p>
            <p className="font-bold text-[#1A1108] mt-1" style={{ fontSize: "1.4rem" }}>{m.price}</p>
            <div className={`flex items-center gap-1 mt-1 font-bold ${m.up ? "text-[#0B3D28]" : "text-red-500"}`} style={{ fontSize: "0.8rem" }}>
              {m.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {m.change}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Price Trends */}
        <div className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
          <h3 className="font-bold text-[#1A1108] mb-4" style={{ fontSize: "1rem" }}>
            {tab === "coffee" ? "Coffee Price Trends ($/lb)" : "Tea Price Trends ($/kg)"}
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={tab === "coffee" ? coffeeData : teaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEE8DE" />
              <XAxis dataKey="month" style={{ fontSize: "0.75rem" }} />
              <YAxis style={{ fontSize: "0.75rem" }} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(139,85,35,0.15)" }} />
              <Line type="monotone" dataKey={tab === "coffee" ? "arabica" : "green"} stroke="#0B3D28" strokeWidth={2.5} dot={{ fill: "#0B3D28", r: 3 }} name={tab === "coffee" ? "Arabica" : "Green Tea"} />
              <Line type="monotone" dataKey={tab === "coffee" ? "robusta" : "black"} stroke="#C8920A" strokeWidth={2.5} dot={{ fill: "#C8920A", r: 3 }} name={tab === "coffee" ? "Robusta" : "Black Tea"} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Volume */}
        <div className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
          <h3 className="font-bold text-[#1A1108] mb-4" style={{ fontSize: "1rem" }}>Trade Volume (tons)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={volumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEE8DE" />
              <XAxis dataKey="month" style={{ fontSize: "0.75rem" }} />
              <YAxis style={{ fontSize: "0.75rem" }} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(139,85,35,0.15)" }} />
              <Bar dataKey="coffee" fill="#8B5523" radius={[4, 4, 0, 0]} name="Coffee" />
              <Bar dataKey="tea" fill="#0B3D28" radius={[4, 4, 0, 0]} name="Tea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Regional Distribution */}
        <div className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
          <h3 className="font-bold text-[#1A1108] mb-4" style={{ fontSize: "1rem" }}>
            <Globe className="w-4 h-4 inline mr-1.5 text-[#C8920A]" /> Supply by Region
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={regionData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`} style={{ fontSize: "0.7rem" }}>
                {regionData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {regionData.map((r) => (
              <div key={r.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: r.color }} />
                <span className="text-[#7D6B58]" style={{ fontSize: "0.75rem" }}>{r.name}</span>
                <span className="ml-auto font-bold text-[#1A1108]" style={{ fontSize: "0.75rem" }}>{r.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Market Insights */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
          <h3 className="font-bold text-[#1A1108] mb-4" style={{ fontSize: "1rem" }}>Market Insights</h3>
          <div className="space-y-3">
            {insights.map((insight) => (
              <div key={insight.title} className="flex gap-3 p-4 rounded-xl" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.08)" }}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${insight.trend === "up" ? "bg-[#0B3D28] text-white" : "bg-[#C8920A] text-white"}`}>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.9rem" }}>{insight.title}</p>
                  <p className="text-[#7D6B58] mt-0.5" style={{ fontSize: "0.8rem", lineHeight: 1.5 }}>{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}