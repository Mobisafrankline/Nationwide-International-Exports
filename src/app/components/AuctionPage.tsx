import { useState, useEffect } from "react";
import { Gavel, Clock, Users, TrendingUp, AlertCircle } from "lucide-react";

interface Auction {
  id: number;
  name: string;
  type: string;
  origin: string;
  quantity: string;
  startingBid: number;
  currentBid: number;
  bids: number;
  endTime: number; // seconds remaining
  image: string;
  bidHistory: { bidder: string; amount: number; time: string }[];
}

const initialAuctions: Auction[] = [
  {
    id: 1, name: "Kenya AA Lot #247", type: "Coffee", origin: "Kenya", quantity: "2,000 lbs",
    startingBid: 4000, currentBid: 6200, bids: 23, endTime: 8100,
    image: "https://images.unsplash.com/photo-1652006836828-64039c0b3f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDQ0ODM2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    bidHistory: [
      { bidder: "BuyerCo Ltd", amount: 6200, time: "2 min ago" },
      { bidder: "GreenBean Inc", amount: 5800, time: "8 min ago" },
      { bidder: "TradeX Partners", amount: 5500, time: "15 min ago" },
      { bidder: "BuyerCo Ltd", amount: 5200, time: "22 min ago" },
    ],
  },
  {
    id: 2, name: "Assam CTC Premium Lot", type: "Tea", origin: "India", quantity: "500 kg",
    startingBid: 3000, currentBid: 4800, bids: 18, endTime: 20520,
    image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHRlYSUyMGxlYXZlcyUyMHByZW1pdW18ZW58MXx8fHwxNzc0NDUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    bidHistory: [
      { bidder: "TeaMaster LLC", amount: 4800, time: "5 min ago" },
      { bidder: "Orient Exports", amount: 4500, time: "12 min ago" },
      { bidder: "TeaMaster LLC", amount: 4200, time: "30 min ago" },
    ],
  },
  {
    id: 3, name: "Guatemala Antigua SHB", type: "Coffee", origin: "Guatemala", quantity: "3,000 lbs",
    startingBid: 5000, currentBid: 7500, bids: 31, endTime: 4080,
    image: "https://images.unsplash.com/photo-1560026234-3174f4958ce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiYWclMjBidXJsYXAlMjBzYWNrfGVufDF8fHx8MTc3NDQ1MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    bidHistory: [
      { bidder: "Pacific Roasters", amount: 7500, time: "1 min ago" },
      { bidder: "BuyerCo Ltd", amount: 7200, time: "4 min ago" },
      { bidder: "CafeSource", amount: 6800, time: "10 min ago" },
    ],
  },
];

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function AuctionPage() {
  const [auctions, setAuctions] = useState(initialAuctions);
  const [selected, setSelected] = useState(0);
  const [bidAmount, setBidAmount] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setAuctions((prev) => prev.map((a) => ({ ...a, endTime: Math.max(0, a.endTime - 1) })));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const active = auctions[selected];

  const handleBid = () => {
    const amount = parseFloat(bidAmount);
    if (!amount || amount <= active.currentBid) return;
    setAuctions((prev) =>
      prev.map((a, i) =>
        i === selected
          ? {
              ...a,
              currentBid: amount,
              bids: a.bids + 1,
              bidHistory: [{ bidder: "You", amount, time: "Just now" }, ...a.bidHistory],
            }
          : a
      )
    );
    setBidAmount("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}>
          <Gavel className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Real-Time Bidding</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.9rem", fontWeight: 700, color: "#1A1108", lineHeight: 1 }}>Live Auctions</h1>
        </div>
        <span className="flex items-center gap-1.5 bg-red-500 text-white px-3 py-1 rounded-full" style={{ fontSize: "0.7rem", fontWeight: 700 }}>
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Auction List */}
        <div className="space-y-3 lg:max-h-[80vh] lg:overflow-y-auto lg:pr-1">
          {auctions.map((auction, i) => (
            <button
              key={auction.id}
              onClick={() => setSelected(i)}
              className={`w-full text-left bg-white rounded-2xl overflow-hidden transition-all ${
                i === selected
                  ? "shadow-lg ring-2 ring-[#0B3D28]"
                  : "hover:shadow-md"
              }`}
              style={{ border: i === selected ? "none" : "1px solid rgba(139,85,35,0.1)" }}
            >
              <div className="flex gap-3 p-3">
                <img src={auction.image} alt={auction.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <span
                    className="inline-block px-2 py-0.5 rounded-md text-white mb-1"
                    style={{ fontSize: "0.6rem", fontWeight: 700, background: auction.type === "Coffee" ? "#8B5523" : "#0B3D28" }}
                  >
                    {auction.type}
                  </span>
                  <p className="font-semibold text-[#1A1108] truncate" style={{ fontSize: "0.88rem" }}>{auction.name}</p>
                  <p className="text-[#0B3D28] font-bold" style={{ fontSize: "1rem" }}>${auction.currentBid.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>
                      <Clock className="w-3 h-3" /> {formatTime(auction.endTime)}
                    </span>
                    <span className="flex items-center gap-1 text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>
                      <Users className="w-3 h-3" /> {auction.bids}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Main Auction View */}
        <div className="lg:col-span-2 space-y-5">
          {/* Auction Detail */}
          <div className="bg-white rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 4px 24px rgba(26,17,8,0.08)" }}>
            <div className="aspect-[16/7] sm:aspect-[16/7] relative">
              <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,31,22,0.85) 0%, transparent 60%)" }} />
              <div className="absolute bottom-4 left-4 text-white">
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 3vw, 1.5rem)", fontWeight: 700 }}>{active.name}</h2>
                <p className="text-white/70" style={{ fontSize: "0.85rem" }}>📍 {active.origin} · {active.quantity}</p>
              </div>
              {active.endTime < 3600 && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ fontSize: "0.78rem", fontWeight: 700 }}>
                  <AlertCircle className="w-4 h-4" /> Ending Soon
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5 sm:mb-6">
                <div className="text-center p-3 sm:p-4 rounded-xl" style={{ background: "rgba(11,61,40,0.06)" }}>
                  <p className="text-[#7D6B58] uppercase tracking-widest mb-1" style={{ fontSize: "0.56rem", fontWeight: 700 }}>Current Bid</p>
                  <p className="font-bold text-[#0B3D28]" style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>${active.currentBid.toLocaleString()}</p>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-xl" style={{ background: "rgba(200,146,10,0.08)" }}>
                  <p className="text-[#7D6B58] uppercase tracking-widest mb-1" style={{ fontSize: "0.56rem", fontWeight: 700 }}>Time Left</p>
                  <p className="font-bold text-[#C8920A]" style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>{formatTime(active.endTime)}</p>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-xl" style={{ background: "#F8F4EE" }}>
                  <p className="text-[#7D6B58] uppercase tracking-widest mb-1" style={{ fontSize: "0.56rem", fontWeight: 700 }}>Total Bids</p>
                  <p className="font-bold text-[#1A1108]" style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>{active.bids}</p>
                </div>
              </div>

              {/* Bid Panel */}
              <div className="p-4 rounded-xl" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}>
                <p className="font-bold text-[#1A1108] mb-1" style={{ fontSize: "0.9rem" }}>Place Your Bid</p>
                <p className="text-[#7D6B58] mb-3" style={{ fontSize: "0.78rem" }}>
                  Minimum bid: ${(active.currentBid + 100).toLocaleString()}
                </p>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58] font-medium">$</span>
                    <input
                      type="number"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      placeholder={(active.currentBid + 100).toString()}
                      className="w-full pl-7 pr-4 py-2.5 bg-white rounded-xl outline-none"
                      style={{ border: "1.5px solid rgba(139,85,35,0.2)", fontSize: "0.9rem" }}
                    />
                  </div>
                  <button
                    onClick={handleBid}
                    className="px-4 sm:px-6 py-2.5 rounded-xl text-white font-bold transition-all hover:scale-105 shrink-0"
                    style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.875rem" }}
                  >
                    Place Bid
                  </button>
                </div>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {[100, 250, 500].map((inc) => (
                    <button
                      key={inc}
                      onClick={() => setBidAmount((active.currentBid + inc).toString())}
                      className="px-3 py-1.5 bg-white rounded-lg hover:bg-[#0B3D28] hover:text-white transition-colors font-medium"
                      style={{ fontSize: "0.78rem", border: "1px solid rgba(139,85,35,0.15)", color: "#0B3D28" }}
                    >
                      +${inc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bid History */}
          <div className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 12px rgba(26,17,8,0.06)" }}>
            <h3 className="font-bold text-[#1A1108] mb-4" style={{ fontSize: "1rem" }}>Bid History</h3>
            <div className="space-y-2">
              {active.bidHistory.map((bid, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl" style={{ background: i === 0 ? "rgba(11,61,40,0.05)" : "#F8F4EE" }}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: i === 0 ? "#C8920A" : "rgba(139,85,35,0.1)", fontSize: "0.65rem", fontWeight: 700, color: i === 0 ? "#fff" : "#7D6B58" }}
                    >
                      {i === 0 ? <TrendingUp className="w-4 h-4" /> : `#${i + 1}`}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1A1108] truncate" style={{ fontSize: "0.85rem" }}>{bid.bidder}</p>
                      <p className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>{bid.time}</p>
                    </div>
                  </div>
                  <p className={`font-bold shrink-0 ml-2 ${i === 0 ? "text-[#0B3D28]" : "text-[#7D6B58]"}`} style={{ fontSize: "0.95rem" }}>${bid.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}