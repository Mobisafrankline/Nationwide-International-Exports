import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Star, ArrowRight, CheckCircle, Filter } from "lucide-react";

const COFFEE_HERO = "https://images.unsplash.com/photo-1634993073618-5312c9781162?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMGNsb3NlJTIwdXAlMjBwcmVtaXVtJTIwcm9hc3RlZHxlbnwxfHx8fDE3NzQ0NTQyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080";
const TEA_HERO = "https://images.unsplash.com/photo-1770530713498-9908b62215d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGxlYXZlcyUyMGZyZXNoJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQ0NTQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080";

const coffeeProducts = [
  {
    id: 1, name: "Kenya AA Nyeri", grade: "AA", region: "Nyeri, Kenya", flag: "🇰🇪",
    price: "$6.10/lb", rating: 4.9, minOrder: "500 lbs", profile: "Blackcurrant · Citrus · Full Body",
    certs: ["Fair Trade", "Rainforest Alliance"], image: "https://images.unsplash.com/photo-1652006836828-64039c0b3f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDQ0ODM2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5, name: "Kenya AB Kirinyaga", grade: "AB", region: "Kirinyaga, Kenya", flag: "🇰🇪",
    price: "$5.40/lb", rating: 4.7, minOrder: "500 lbs", profile: "Berry · Wine · Medium Body",
    certs: ["UTZ Certified", "Organic"], image: "https://images.unsplash.com/photo-1560026234-3174f4958ce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiYWclMjJidXJsYXAlMjBzYWNrfGVufDF8fHx8MTc3NDQ1MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3, name: "Ethiopian Yirgacheffe AA", grade: "AA", region: "Yirgacheffe, Ethiopia", flag: "🇪🇹",
    price: "$5.20/lb", rating: 4.8, minOrder: "500 lbs", profile: "Jasmine · Bergamot · Light Body",
    certs: ["Fair Trade", "Organic"], image: "https://images.unsplash.com/photo-1652006836828-64039c0b3f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDQ0ODM2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 7, name: "Colombian Supremo Huila", grade: "Supremo", region: "Huila, Colombia", flag: "🇨🇴",
    price: "$4.80/lb", rating: 4.7, minOrder: "1000 lbs", profile: "Caramel · Apple · Medium Body",
    certs: ["Rainforest Alliance"], image: "https://images.unsplash.com/photo-1560026234-3174f4958ce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiYWclMjJidXJsYXAlMjBzYWNrfGVufDF8fHx8MTc3NDQ1MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 9, name: "Guatemala Antigua SHB", grade: "SHB", region: "Antigua, Guatemala", flag: "🇬🇹",
    price: "$4.60/lb", rating: 4.6, minOrder: "1000 lbs", profile: "Chocolate · Spice · Full Body",
    certs: ["Fair Trade"], image: "https://images.unsplash.com/photo-1652006836828-64039c0b3f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDQ0ODM2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 11, name: "Brazilian Santos Natural", grade: "NY2", region: "Santos, Brazil", flag: "🇧🇷",
    price: "$3.90/lb", rating: 4.4, minOrder: "2000 lbs", profile: "Nutty · Chocolate · Full Body",
    certs: ["UTZ Certified"], image: "https://images.unsplash.com/photo-1560026234-3174f4958ce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiYWclMjJidXJsYXAlMjBzYWNrfGVufDF8fHx8MTc3NDQ1MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const teaProducts = [
  {
    id: 2, name: "Kenya GFOP Black", grade: "GFOP", region: "Kericho, Kenya", flag: "🇰🇪",
    price: "$9.80/kg", rating: 4.8, minOrder: "200 kg", profile: "Malty · Bright · Full Body",
    certs: ["Rainforest Alliance", "Fair Trade"], image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHRlYSUyMGxlYXZlcyUyMHByZW1pdW18ZW58MXx8fHwxNzc0NDUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4, name: "Darjeeling First Flush", grade: "FTGFOP1", region: "Darjeeling, India", flag: "🇮🇳",
    price: "$18.00/kg", rating: 4.9, minOrder: "100 kg", profile: "Muscatel · Floral · Light Body",
    certs: ["Organic", "Fair Trade"], image: "https://images.unsplash.com/photo-1770530713498-9908b62215d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGxlYXZlcyUyMGZyZXNoJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQ0NTQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6, name: "Ceylon OP Nuwara Eliya", grade: "OP1", region: "Nuwara Eliya, Sri Lanka", flag: "🇱🇰",
    price: "$14.50/kg", rating: 4.7, minOrder: "200 kg", profile: "Citrus · Delicate · Light Body",
    certs: ["UTZ Certified"], image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHRlYSUyMGxlYXZlcyUyMHByZW1pdW18ZW58MXx8fHwxNzc0NDUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 8, name: "Assam CTC Premium", grade: "BOP", region: "Assam, India", flag: "🇮🇳",
    price: "$8.90/kg", rating: 4.5, minOrder: "500 kg", profile: "Bold · Malty · Full Body",
    certs: ["Rainforest Alliance"], image: "https://images.unsplash.com/photo-1770530713498-9908b62215d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGxlYXZlcyUyMGZyZXNoJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQ0NTQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 10, name: "Taiwanese High Mountain Oolong", grade: "Special", region: "Ali Shan, Taiwan", flag: "🇹🇼",
    price: "$22.00/kg", rating: 4.9, minOrder: "50 kg", profile: "Floral · Creamy · Medium Body",
    certs: ["Organic"], image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHRlYSUyMGxlYXZlcyUyMHByZW1pdW18ZW58MXx8fHwxNzc0NDUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 12, name: "Kenya Purple Tea", grade: "Special", region: "Nandi Hills, Kenya", flag: "🇰🇪",
    price: "$28.00/kg", rating: 4.9, minOrder: "25 kg", profile: "Sweet · Antioxidant-rich · Unique",
    certs: ["Organic", "Fair Trade"], image: "https://images.unsplash.com/photo-1770530713498-9908b62215d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHRlYSUyMGxlYXZlcyUyMGZyZXNoJTIwaGFydmVzdHxlbnwxfHx8fDE3NzQ0NTQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const coffeeFeatures = [
  "Direct from verified farms and cooperatives",
  "Full cupping score sheets available",
  "Lot traceability to farm level",
  "Available in green, washed, or natural process",
];

const teaFeatures = [
  "Orthodox, CTC, and specialty grades",
  "EGCG & antioxidant level documentation",
  "Estate-level traceability",
  "Available as loose leaf, CTC, or blended",
];

function ProductCard({ product, type }: { product: typeof coffeeProducts[0]; type: "Coffee" | "Tea" }) {
  return (
    <Link
      to={`/marketplace/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
      style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.07)", border: "1px solid rgba(139,85,35,0.1)" }}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-white font-bold backdrop-blur-sm" style={{ fontSize: "0.62rem", background: type === "Coffee" ? "rgba(139,85,35,0.85)" : "rgba(11,61,40,0.85)", letterSpacing: "0.04em" }}>
            {type.toUpperCase()}
          </span>
          <span className="px-2.5 py-1 rounded-full font-bold backdrop-blur-sm text-white" style={{ fontSize: "0.62rem", background: "rgba(200,146,10,0.85)" }}>
            {product.grade}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="text-lg">{product.flag}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#1A1108] mb-0.5" style={{ fontSize: "0.95rem" }}>{product.name}</h3>
        <p className="text-[#7D6B58] mb-2" style={{ fontSize: "0.78rem" }}>📍 {product.region}</p>
        <p className="text-[#8B5523]" style={{ fontSize: "0.75rem", fontStyle: "italic" }}>{product.profile}</p>
        <div className="flex flex-wrap gap-1 mt-2 mb-3">
          {product.certs.map((c) => (
            <span key={c} className="px-2 py-0.5 rounded-full" style={{ fontSize: "0.6rem", background: "rgba(11,61,40,0.08)", color: "#0B3D28", fontWeight: 600 }}>{c}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}>
          <div>
            <span className="font-bold text-[#0B3D28]" style={{ fontSize: "1.05rem" }}>{product.price}</span>
            <p className="text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>Min. {product.minOrder}</p>
          </div>
          <div className="flex items-center gap-1 text-[#C8920A]">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold" style={{ fontSize: "0.82rem" }}>{product.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultTab = searchParams.get("category") === "tea" ? "tea" : "coffee";
  const [activeTab, setActiveTab] = useState<"coffee" | "tea">(defaultTab as "coffee" | "tea");

  const handleTab = (tab: "coffee" | "tea") => {
    setActiveTab(tab);
    setSearchParams({ category: tab });
  };

  const isCoffee = activeTab === "coffee";
  const products = isCoffee ? coffeeProducts : teaProducts;
  const features = isCoffee ? coffeeFeatures : teaFeatures;
  const heroImg = isCoffee ? COFFEE_HERO : TEA_HERO;
  const accentColor = isCoffee ? "#8B5523" : "#0B3D28";

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[45vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 transition-all duration-700">
          <img src={heroImg} alt={`${activeTab} products`} className="w-full h-full object-cover transition-all duration-700" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.92) 0%, rgba(11,61,40,0.75) 100%)" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}>
              <span className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.68rem", fontWeight: 700 }}>
                Premium {isCoffee ? "Coffee" : "Tea"} Catalogue
              </span>
            </div>
            <h1 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.1 }}>
              {isCoffee ? "World-Class Coffee," : "Premium Tea Varieties,"}<br />
              <span style={{ color: "#C8920A" }}>Directly from Source</span>
            </h1>
            <p className="text-white/65" style={{ fontSize: "1rem", lineHeight: 1.75 }}>
              {isCoffee
                ? "Browse specialty and commercial grade coffees from Kenya, Ethiopia, Colombia, and beyond — all verified, graded, and ready to trade."
                : "Discover black, green, white, and oolong teas from Kenya's highland estates and renowned origins across Asia."}
            </p>
          </div>
        </div>
      </section>

      {/* ── TAB SWITCHER ── */}
      <div className="sticky top-16 z-40" style={{ background: "#0B3D28", borderBottom: "2px solid #C8920A" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1">
            {(["coffee", "tea"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => handleTab(tab)}
                className="flex items-center gap-2 px-6 py-4 font-semibold transition-all relative"
                style={{
                  fontSize: "0.875rem",
                  color: activeTab === tab ? "#C8920A" : "rgba(255,255,255,0.6)",
                }}
              >
                {tab === "coffee" ? "☕" : "🍵"} {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8920A]" />
                )}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 py-2">
              <Link
                to="/marketplace"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white/60 hover:text-white transition-colors"
                style={{ fontSize: "0.8rem" }}
              >
                <Filter className="w-3.5 h-3.5" /> Full Marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── FEATURE HIGHLIGHTS ── */}
      <section className="py-10 px-4 sm:px-6" style={{ background: "#F8F4EE", borderBottom: "1px solid rgba(139,85,35,0.12)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white" style={{ border: "1px solid rgba(139,85,35,0.1)" }}>
                <CheckCircle className="w-4 h-4 shrink-0" style={{ color: accentColor }} />
                <span className="text-[#1A1108]" style={{ fontSize: "0.875rem", fontWeight: 500 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT GRID ── */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="uppercase tracking-widest mb-1" style={{ fontSize: "0.7rem", fontWeight: 700, color: "#C8920A" }}>
                {products.length} Products Available
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.9rem", fontWeight: 700, color: "#1A1108" }}>
                {isCoffee ? "Premium Coffee Lots" : "Premium Tea Lots"}
              </h2>
            </div>
            <Link
              to="/marketplace"
              className="hidden sm:flex items-center gap-1.5 font-semibold text-[#0B3D28] hover:text-[#C8920A] transition-colors"
              style={{ fontSize: "0.875rem" }}
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} type={isCoffee ? "Coffee" : "Tea"} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-bold transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.95rem", boxShadow: "0 8px 24px rgba(11,61,40,0.25)" }}
            >
              View Full Marketplace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "linear-gradient(135deg, #081F16, #0B3D28)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>
            Ready to Place an Order?
          </h2>
          <p className="text-white/60 mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.75 }}>
            Register as a buyer or exporter to unlock full product details, request samples, and place orders directly with verified producers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/auth"
              className="px-8 py-3.5 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem" }}
            >
              Create Free Account
            </Link>
            <Link
              to="/auctions"
              className="px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "0.95rem" }}
            >
              View Live Auctions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
