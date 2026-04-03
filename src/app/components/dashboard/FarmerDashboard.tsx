import { DollarSign, Package, ShoppingCart, TrendingUp, Plus, MoreHorizontal } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const earningsData = [
  { month: "Oct", amount: 3200 }, { month: "Nov", amount: 4100 }, { month: "Dec", amount: 3800 },
  { month: "Jan", amount: 5200 }, { month: "Feb", amount: 4600 }, { month: "Mar", amount: 6100 },
];

const products = [
  { id: 1, name: "Ethiopian Yirgacheffe AA", status: "Active", stock: "1,500 lbs", price: "$5.20/lb", orders: 12 },
  { id: 2, name: "Sidamo Natural G1", status: "Active", stock: "800 lbs", price: "$4.80/lb", orders: 8 },
  { id: 3, name: "Guji Washed", status: "Pending", stock: "2,000 lbs", price: "$5.50/lb", orders: 0 },
  { id: 4, name: "Harrar Longberry", status: "Active", stock: "500 lbs", price: "$6.00/lb", orders: 5 },
];

const recentOrders = [
  { id: "ORD-001", buyer: "BuyerCo Ltd", product: "Yirgacheffe AA", qty: "500 lbs", total: "$2,600", status: "Shipped" },
  { id: "ORD-002", buyer: "GreenBean Inc", product: "Sidamo G1", qty: "300 lbs", total: "$1,440", status: "Processing" },
  { id: "ORD-003", buyer: "TradeX Partners", product: "Yirgacheffe AA", qty: "1,000 lbs", total: "$5,200", status: "Pending" },
];

export function FarmerDashboard() {
  const stats = [
    { label: "Total Earnings", value: "$27,100", change: "+18%", icon: DollarSign, color: "#0B3D28" },
    { label: "Active Products", value: "3", change: "+1", icon: Package, color: "#8B5523" },
    { label: "Total Orders", value: "25", change: "+5", icon: ShoppingCart, color: "#C8920A" },
    { label: "Avg Price", value: "$5.38/lb", change: "+3.2%", icon: TrendingUp, color: "#1565C0" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <p className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Farmer Portal</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 4vw, 1.75rem)", fontWeight: 700, color: "#1A1108" }}>Farmer Dashboard</h1>
          <p className="text-[#7D6B58]" style={{ fontSize: "0.85rem" }}>Welcome back, Kaldi Cooperative</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-white rounded-xl font-semibold transition-all hover:scale-105" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.875rem" }}>
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}18` }}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
              <span className="font-bold" style={{ fontSize: "0.8rem", color: s.color }}>{s.change}</span>
            </div>
            <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</p>
            <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Earnings Chart */}
        <div className="lg:col-span-2 bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Earnings Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="month" style={{ fontSize: "0.75rem" }} />
              <YAxis style={{ fontSize: "0.75rem" }} />
              <Tooltip formatter={(val: number) => [`$${val}`, "Earnings"]} />
              <Line type="monotone" dataKey="amount" stroke="#2E7D32" strokeWidth={2} dot={{ fill: "#2E7D32", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Stats */}
        <div className="bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Payment Summary</h3>
          <div className="space-y-4">
            {[
              { label: "Pending", amount: "$3,640", color: "#C9A227" },
              { label: "Completed", amount: "$23,460", color: "#2E7D32" },
              { label: "This Month", amount: "$6,100", color: "#1565C0" },
            ].map((p) => (
              <div key={p.label} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span style={{ fontSize: "0.85rem" }}>{p.label}</span>
                </div>
                <span style={{ fontSize: "0.95rem", fontWeight: 700 }}>{p.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="bg-white border border-border rounded-2xl p-5 mb-6">
        <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">My Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-border">
                {["Product", "Status", "Stock", "Price", "Orders", ""].map((h) => (
                  <th key={h} className="pb-3 pr-4 text-muted-foreground" style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0">
                  <td className="py-3 pr-4" style={{ fontSize: "0.875rem", fontWeight: 600 }}>{p.name}</td>
                  <td className="py-3 pr-4">
                    <span className={`px-2 py-0.5 rounded-full ${p.status === "Active" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : "bg-[#C9A227]/10 text-[#C9A227]"}`} style={{ fontSize: "0.75rem", fontWeight: 600 }}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted-foreground" style={{ fontSize: "0.85rem" }}>{p.stock}</td>
                  <td className="py-3 pr-4" style={{ fontSize: "0.85rem", fontWeight: 600 }}>{p.price}</td>
                  <td className="py-3 pr-4 text-muted-foreground" style={{ fontSize: "0.85rem" }}>{p.orders}</td>
                  <td className="py-3"><MoreHorizontal className="w-4 h-4 text-muted-foreground cursor-pointer" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-border rounded-2xl p-5">
        <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Recent Orders</h3>
        <div className="space-y-3">
          {recentOrders.map((o) => (
            <div key={o.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
              <div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{o.buyer}</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{o.id} · {o.product} · {o.qty}</p>
              </div>
              <div className="text-right">
                <p style={{ fontSize: "0.95rem", fontWeight: 700 }}>{o.total}</p>
                <span className={`px-2 py-0.5 rounded-full ${
                  o.status === "Shipped" ? "bg-blue-100 text-blue-700" : o.status === "Processing" ? "bg-[#C9A227]/10 text-[#C9A227]" : "bg-muted text-muted-foreground"
                }`} style={{ fontSize: "0.7rem", fontWeight: 600 }}>
                  {o.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}