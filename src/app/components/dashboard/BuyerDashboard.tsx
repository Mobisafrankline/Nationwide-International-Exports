import { ShoppingCart, Gavel, Heart, Package, Clock, Star } from "lucide-react";

const orders = [
  { id: "ORD-101", product: "Ethiopian Yirgacheffe AA", seller: "Kaldi Cooperative", qty: "500 lbs", total: "$2,600", status: "Delivered", date: "Mar 20, 2026" },
  { id: "ORD-102", product: "Darjeeling First Flush", seller: "Makaibari Estate", qty: "200 kg", total: "$3,600", status: "In Transit", date: "Mar 18, 2026" },
  { id: "ORD-103", product: "Colombian Supremo", seller: "Finca La Esperanza", qty: "1,000 lbs", total: "$4,800", status: "Processing", date: "Mar 22, 2026" },
];

const activeBids = [
  { auction: "Kenya AA Lot #247", currentBid: "$6,200", myBid: "$5,800", status: "Outbid", timeLeft: "2h 15m" },
  { auction: "Guatemala Antigua SHB", currentBid: "$7,500", myBid: "$7,500", status: "Winning", timeLeft: "1h 08m" },
  { auction: "Assam CTC Premium", currentBid: "$4,800", myBid: "$4,200", status: "Outbid", timeLeft: "5h 42m" },
];

const wishlist = [
  { name: "Ceylon Green Premium", origin: "Sri Lanka", price: "$14.50/kg", rating: 4.6 },
  { name: "Taiwanese Oolong", origin: "Taiwan", price: "$22.00/kg", rating: 4.9 },
  { name: "Brazilian Santos", origin: "Brazil", price: "$3.90/lb", rating: 4.4 },
];

export function BuyerDashboard() {
  const stats = [
    { label: "Total Orders", value: "18", icon: ShoppingCart, color: "#0B3D28" },
    { label: "Active Bids", value: "3", icon: Gavel, color: "#C8920A" },
    { label: "Wishlist", value: "3", icon: Heart, color: "#C62828" },
    { label: "Spent (YTD)", value: "$42,800", icon: Package, color: "#8B5523" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <p className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Buyer Portal</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 4vw, 1.75rem)", fontWeight: 700, color: "#1A1108" }}>Buyer Dashboard</h1>
        <p className="text-[#7D6B58]" style={{ fontSize: "0.85rem" }}>Welcome back, BuyerCo Ltd</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${s.color}18` }}>
              <s.icon className="w-5 h-5" style={{ color: s.color }} />
            </div>
            <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</p>
            <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Orders */}
        <div className="bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="p-3 bg-muted/30 rounded-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{o.product}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{o.seller} · {o.qty}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full ${
                    o.status === "Delivered" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : o.status === "In Transit" ? "bg-blue-100 text-blue-700" : "bg-[#C9A227]/10 text-[#C9A227]"
                  }`} style={{ fontSize: "0.7rem", fontWeight: 600 }}>
                    {o.status}
                  </span>
                </div>
                <div className="flex justify-between mt-2 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                  <span>{o.id}</span>
                  <span style={{ fontWeight: 600, color: "#1a1a1a" }}>{o.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Bids */}
        <div className="bg-white border border-border rounded-2xl p-5">
          <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Active Bids</h3>
          <div className="space-y-3">
            {activeBids.map((b) => (
              <div key={b.auction} className="p-3 bg-muted/30 rounded-xl">
                <div className="flex justify-between items-start">
                  <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{b.auction}</p>
                  <span className={`px-2 py-0.5 rounded-full ${b.status === "Winning" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : "bg-red-100 text-red-600"}`} style={{ fontSize: "0.7rem", fontWeight: 600 }}>
                    {b.status}
                  </span>
                </div>
                <div className="flex justify-between mt-2" style={{ fontSize: "0.8rem" }}>
                  <span className="text-muted-foreground">Your bid: <span style={{ fontWeight: 600 }}>{b.myBid}</span></span>
                  <span className="text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {b.timeLeft}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wishlist */}
      <div className="bg-white border border-border rounded-2xl p-5">
        <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">
          <Heart className="w-4 h-4 inline mr-1 text-red-500" /> Wishlist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {wishlist.map((w) => (
            <div key={w.name} className="p-4 bg-muted/30 rounded-xl">
              <p style={{ fontSize: "0.9rem", fontWeight: 600 }}>{w.name}</p>
              <p className="text-muted-foreground" style={{ fontSize: "0.8rem" }}>{w.origin}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[#2E7D32]" style={{ fontWeight: 700 }}>{w.price}</span>
                <span className="flex items-center gap-1 text-[#C9A227]" style={{ fontSize: "0.8rem" }}>
                  <Star className="w-3.5 h-3.5 fill-current" /> {w.rating}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}