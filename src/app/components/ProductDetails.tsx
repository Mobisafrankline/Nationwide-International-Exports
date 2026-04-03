import { useState } from "react";
import { useParams, Link } from "react-router";
import { Star, MapPin, Award, ShoppingCart, Heart, ArrowLeft, Truck, Shield } from "lucide-react";

const allProducts: Record<string, any> = {
  "1": { name: "Ethiopian Yirgacheffe AA", type: "Coffee", grade: "AA", price: 5.2, unit: "lb", origin: "Ethiopia", region: "Yirgacheffe", rating: 4.8, reviews: 124, farmer: "Kaldi Cooperative", description: "Bright, complex cup with floral and citrus notes. Grown at 1,800-2,200m altitude in the birthplace of coffee. Wet-processed with meticulous cherry selection.", altitude: "1,800-2,200m", process: "Washed", harvest: "Nov - Feb", certifications: ["Organic", "Fair Trade", "Rainforest Alliance"], image: "https://images.unsplash.com/photo-1652006836828-64039c0b3f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3NDQ0ODM2M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
  "2": { name: "Darjeeling First Flush", type: "Tea", grade: "FTGFOP1", price: 18.0, unit: "kg", origin: "India", region: "Darjeeling", rating: 4.9, reviews: 89, farmer: "Makaibari Estate", description: "The champagne of teas. Light, musky, and floral with a distinctive muscatel character. First flush picking from the finest gardens.", altitude: "1,500-2,000m", process: "Orthodox", harvest: "Mar - Apr", certifications: ["Organic", "Biodynamic"], image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHRlYSUyMGxlYXZlcyUyMHByZW1pdW18ZW58MXx8fHwxNzc0NDUwNTY5fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  "3": { name: "Colombian Supremo", type: "Coffee", grade: "Supremo", price: 4.8, unit: "lb", origin: "Colombia", region: "Huila", rating: 4.7, reviews: 156, farmer: "Finca La Esperanza", description: "Rich, full-bodied with caramel sweetness and a clean, bright finish. Supremo screen size 17+. Sun-dried on raised beds.", altitude: "1,600-1,900m", process: "Natural", harvest: "Oct - Jan", certifications: ["Fair Trade", "UTZ"], image: "https://images.unsplash.com/photo-1560026234-3174f4958ce7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiYWclMjBidXJsYXAlMjBzYWNrfGVufDF8fHx8MTc3NDQ1MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080" },
};

const reviewsData = [
  { name: "James M.", rating: 5, date: "Mar 12, 2026", text: "Exceptional quality. The traceability information gave us full confidence in the purchase." },
  { name: "Sarah K.", rating: 4, date: "Feb 28, 2026", text: "Very good lot. Arrived on time and matched the cupping notes described." },
  { name: "Ahmed R.", rating: 5, date: "Feb 15, 2026", text: "Outstanding. Will definitely order again. The direct trade model works brilliantly." },
];

export function ProductDetails() {
  const { id } = useParams();
  const product = allProducts[id || "1"] || allProducts["1"];
  const [qty, setQty] = useState(100);
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/marketplace" className="inline-flex items-center gap-1.5 text-[#7D6B58] hover:text-[#0B3D28] mb-8 transition-colors font-medium" style={{ fontSize: "0.875rem" }}>
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "0 4px 24px rgba(26,17,8,0.1)", border: "1px solid rgba(139,85,35,0.1)" }}>
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="px-2.5 py-1 rounded-full text-white font-bold"
              style={{ fontSize: "0.7rem", background: product.type === "Coffee" ? "#8B5523" : "#0B3D28" }}
            >
              {product.type.toUpperCase()}
            </span>
            <span className="px-2.5 py-1 rounded-full text-white font-bold" style={{ fontSize: "0.7rem", background: "#C8920A" }}>
              Grade {product.grade}
            </span>
          </div>
          <h1 className="text-[#1A1108] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>{product.name}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1" style={{ color: "#C8920A" }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-current" : ""}`} />
              ))}
              <span className="font-bold ml-1 text-[#1A1108]" style={{ fontSize: "0.875rem" }}>{product.rating}</span>
            </div>
            <span className="text-[#7D6B58]" style={{ fontSize: "0.85rem" }}>({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-2 mb-4 text-[#7D6B58]" style={{ fontSize: "0.875rem" }}>
            <MapPin className="w-4 h-4 text-[#C8920A]" />
            {product.origin} · {product.region} · {product.farmer}
          </div>

          <p className="text-[#7D6B58] mb-6 leading-relaxed" style={{ fontSize: "0.95rem" }}>{product.description}</p>

          {/* Details */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Altitude", value: product.altitude },
              { label: "Process", value: product.process },
              { label: "Harvest", value: product.harvest },
            ].map((d) => (
              <div key={d.label} className="text-center p-3 rounded-xl" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.08)" }}>
                <p className="text-[#7D6B58] uppercase tracking-widest mb-1" style={{ fontSize: "0.6rem", fontWeight: 700 }}>{d.label}</p>
                <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.82rem" }}>{d.value}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-2 mb-6">
            {product.certifications.map((cert: string) => (
              <span key={cert} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold" style={{ background: "rgba(11,61,40,0.08)", color: "#0B3D28", fontSize: "0.75rem" }}>
                <Award className="w-3 h-3" /> {cert}
              </span>
            ))}
          </div>

          {/* Price & Order */}
          <div className="p-5 rounded-2xl mb-4" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}>
            <div className="flex items-end gap-2 mb-4">
              <span className="font-bold text-[#0B3D28]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem" }}>${product.price.toFixed(2)}</span>
              <span className="text-[#7D6B58] mb-1" style={{ fontSize: "0.9rem" }}>/{product.unit}</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <label className="text-[#7D6B58] font-medium" style={{ fontSize: "0.85rem" }}>Quantity ({product.unit}s):</label>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty(Math.max(100, qty - 100))} className="w-8 h-8 rounded-lg font-bold text-[#0B3D28] hover:bg-[#EEE8DE] transition-colors" style={{ border: "1px solid rgba(139,85,35,0.2)" }}>−</button>
                <span className="font-bold text-[#1A1108] w-16 text-center" style={{ fontSize: "1rem" }}>{qty}</span>
                <button onClick={() => setQty(qty + 100)} className="w-8 h-8 rounded-lg font-bold text-[#0B3D28] hover:bg-[#EEE8DE] transition-colors" style={{ border: "1px solid rgba(139,85,35,0.2)" }}>+</button>
              </div>
            </div>
            <p className="text-[#7D6B58] mb-4" style={{ fontSize: "0.85rem" }}>
              Subtotal: <span className="font-bold text-[#0B3D28]">${(qty * product.price).toFixed(2)}</span>
            </p>
            <div className="flex gap-3">
              <button className="flex-1 py-3 rounded-xl text-white font-bold transition-all hover:scale-[1.02]" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.95rem" }}>
                <ShoppingCart className="w-4 h-4 inline mr-2" /> Request Quote
              </button>
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className="p-3 rounded-xl transition-all"
                style={{ border: "1px solid rgba(139,85,35,0.2)", background: wishlisted ? "#C6282810" : "white", color: wishlisted ? "#C62828" : "#7D6B58" }}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>

          {/* Assurances */}
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-[#7D6B58]" style={{ fontSize: "0.78rem" }}>
              <Truck className="w-4 h-4 text-[#0B3D28]" /> Worldwide Shipping
            </div>
            <div className="flex items-center gap-2 text-[#7D6B58]" style={{ fontSize: "0.78rem" }}>
              <Shield className="w-4 h-4 text-[#0B3D28]" /> Quality Guaranteed
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-12">
        <h2 className="text-[#1A1108] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }}>Buyer Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviewsData.map((r) => (
            <div key={r.name} className="bg-white p-5 rounded-2xl" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
              <div className="flex items-center gap-1 mb-2" style={{ color: "#C8920A" }}>
                {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <p className="text-[#1A1108] mb-3" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>"{r.text}"</p>
              <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.82rem" }}>{r.name}</p>
              <p className="text-[#7D6B58]" style={{ fontSize: "0.75rem" }}>{r.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}