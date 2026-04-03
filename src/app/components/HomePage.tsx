import { Link } from "react-router";
import {
  ArrowRight,
  Star,
  Users,
  Shield,
  Truck,
  BarChart3,
  Globe,
  Sprout,
  CheckCircle,
  ChevronRight,
  Zap,
  MapPin,
  Award,
  Leaf,
  MessageSquare,
} from "lucide-react";

// Local images only for the ones you want to change
import shipImg from "../../assets/beansdry_1.jpg";
import product1 from "../../assets/Beans_1.jpg";
import product2 from "../../assets/tea_1.jpg";
import product3 from "../../assets/Beans_1.jpg";
import product4 from "../../assets/tea_2.jpg";

const HERO_IMG = "https://images.unsplash.com/photo-1764589181993-d22616fdd12b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwYWVyaWFsJTIwZ3JlZW4lMjBoaWxscyUyMHN1bnJpc2V8ZW58MXx8fHwxNzc0NDUyMTEwfDA&ixlib=rb-4.1.0&q=80&w=1080";
const CTA_IMG = "https://images.unsplash.com/photo-1761760701173-cee64ee73201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWElMjBwbGFudGF0aW9uJTIwbWlzdHklMjBtb3VudGFpbnMlMjBoYXJ2ZXN0aW5nfGVufDF8fHx8MTc3NDQ1MjExMHww&ixlib=rb-4.1.0&q=80&w=1080";
const SHIP_IMG = shipImg;




const featuredProducts = [
  {
    id: 1, name: "Kenya AA Nyeri Peaberry", type: "Coffee", grade: "AA",
    origin: "Kenya", region: "Nyeri", rating: 4.9,
    desc: "Bright acidity with notes of blackcurrant, tomato, and citrus. One of Kenya's most sought-after varietals.",
    image: product1,
    alt: "Kenya AA Nyeri Peaberry coffee lot",
  },
  {
    id: 2, name: "Kenya Purple Tea GFOP", type: "Tea", grade: "GFOP",
    origin: "Kenya", region: "Kericho", rating: 4.8,
    desc: "Rare anthocyanin-rich purple tea. Light, smooth, and naturally sweet with antioxidant properties.",
    image: product2,
    alt: "Kenya Purple Tea GFOP dried tea leaves from Kericho",
  },
  {
    id: 3, name: "Kenya AB Meru Natural", type: "Coffee", grade: "AB",
    origin: "Kenya", region: "Meru", rating: 4.7,
    desc: "Sun-dried natural process. Rich body with berry, chocolate, and wine-like complexity.",
    image: product3,
    alt: "Kenya AB Meru Natural coffee lot in burlap sacks",
  },
  {
    id: 4, name: "Kenya Black CTC Premium", type: "Tea", grade: "BOP1",
    origin: "Kenya", region: "Nandi Hills", rating: 4.6,
    desc: "Strong, full-bodied CTC black tea. Ideal for blending. Consistent quality from high-altitude estates.",
    image: product4,
    alt: "Kenya Black CTC Premium tea leaves from Nandi Hills",
  },
];

const steps = [
  { icon: Sprout, title: "List Your Kenyan Crop", desc: "Kenyan farmers list coffee & tea lots with full traceability, certifications, and quality grades.", num: "01" },
  { icon: Globe,  title: "Reach USA & World Buyers", desc: "Buyers from the USA and 45+ countries discover and bid on premium Kenyan lots in real time.", num: "02" },
  { icon: Shield, title: "Secure Trade",             desc: "Transparent pricing, escrow-backed payments, and end-to-end export documentation.", num: "03" },
  { icon: Truck,  title: "Ship & Track",             desc: "Integrated logistics with real-time shipment tracking from Kenyan farm to global destination.", num: "04" },
];

const trustedFeatures = [
  "100% Kenya-Sourced Crops",
  "USA Primary Export Market",
  "ISO-Certified Quality Checks",
  "Live Price Transparency",
  "Escrow-Backed Payments",
  "Full Export Documentation",
];

// NEW: Regions of origin section
const regions = [
  { name: "Nyeri", type: "Coffee", elevation: "1,700–2,000m", note: "Renowned for bright, wine-fruited AA beans", emoji: "☕" },
  { name: "Kericho", type: "Tea", elevation: "2,000–2,200m", note: "Heart of Kenya's tea belt, ideal rainfall", emoji: "🍵" },
  { name: "Meru", type: "Coffee", elevation: "1,400–1,800m", note: "Natural-process lots with berry complexity", emoji: "☕" },
  { name: "Nandi Hills", type: "Tea", elevation: "1,800–2,100m", note: "High-altitude black CTC and orthodox teas", emoji: "🍵" },
  { name: "Kirinyaga", type: "Coffee", elevation: "1,500–1,900m", note: "Slopes of Mt. Kenya, SL28 & SL34 varietals", emoji: "☕" },
  { name: "Muranga", type: "Coffee", elevation: "1,300–1,700m", note: "Cooperative-driven lots, consistent grade", emoji: "☕" },
];

// NEW: Testimonials
const testimonials = [
  {
    name: "James Odhiambo",
    role: "Coffee Farmer, Nyeri Co-op",
    quote: "Before this platform I was selling through middlemen and never knew the final price. Now I trade directly with buyers in Seattle and get fair value for my AA lots.",
    avatar: "JO",
    color: "#0B3D28",
  },
  {
    name: "Sarah Mitchell",
    role: "Green Coffee Buyer, Portland OR",
    quote: "The traceability and grade documentation here is unmatched. I sourced three of our café's single-origin offerings through Nationwide International Exports last season.",
    avatar: "SM",
    color: "#C8920A",
  },
  {
    name: "Wanjiru Kamau",
    role: "Tea Estate Owner, Kericho",
    quote: "We've grown our export volume by 40% in one year. The escrow payment system gave our buyers confidence and gave us security we never had before.",
    avatar: "WK",
    color: "#1A5C47",
  },
];

export function HomePage() {
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Aerial view of a green Kenyan coffee plantation at sunrise" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.92) 0%, rgba(11,61,40,0.78) 50%, rgba(8,31,22,0.6) 100%)" }} />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.35)" }}>
              <Zap className="w-3.5 h-3.5 text-[#C8920A]" />
              <span className="text-[#C8920A]" style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Nationwide International Exports — Est. 2026
              </span>
            </div>

            <h1 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.4rem, 6vw, 4.2rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              From Kenya's Farms{" "}
              <span style={{ color: "#C8920A" }}>to the World</span>
              <br />
              <span style={{ color: "rgba(255,255,255,0.7)" }}>Especially the USA</span>
            </h1>

            <p className="text-white/65 mb-10 max-w-xl" style={{ fontSize: "1.1rem", lineHeight: 1.75 }}>
              The premier platform connecting premium coffee & tea producers with international buyers. Transparent pricing, live auctions, and seamless export services — all in one place.
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
              {trustedFeatures.slice(0, 4).map((f) => (
                <div key={f} className="flex items-center gap-2 text-white/60" style={{ fontSize: "0.82rem" }}>
                  <CheckCircle className="w-3.5 h-3.5 text-[#C8920A] shrink-0" /> {f}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[#0B3D28] font-bold transition-all hover:scale-105 hover:shadow-xl"
                style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem", boxShadow: "0 8px 32px rgba(200,146,10,0.35)" }}
              >
                Explore Marketplace <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all hover:bg-white/15"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", color: "#FFFFFF", fontSize: "0.95rem", backdropFilter: "blur(8px)" }}
              >
                Start Selling Free
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, transparent, #C8920A)" }} />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C8920A]" />
        </div>
      </section>

      {/* ── FEATURED PRODUCTS (no price) ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Premium Selection</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
                Featured Products
              </h2>
              <p className="text-[#7D6B58] mt-2" style={{ fontSize: "0.95rem" }}>Curated lots from verified, certified producers</p>
            </div>
            <Link to="/marketplace" className="hidden sm:flex items-center gap-1.5 font-semibold text-[#0B3D28] hover:text-[#C8920A] transition-colors" style={{ fontSize: "0.875rem" }}>
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link
                to={`/marketplace/${product.id}`}
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.07)", border: "1px solid rgba(139,85,35,0.1)" }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={product.image} alt={product.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span
                      className="px-2.5 py-1 rounded-full text-white font-bold backdrop-blur-sm"
                      style={{ fontSize: "0.62rem", background: product.type === "Coffee" ? "rgba(139,85,35,0.85)" : "rgba(11,61,40,0.85)", letterSpacing: "0.04em" }}
                    >
                      {product.type.toUpperCase()}
                    </span>
                    <span className="px-2.5 py-1 rounded-full font-bold backdrop-blur-sm" style={{ fontSize: "0.62rem", background: "rgba(200,146,10,0.85)", color: "#fff", letterSpacing: "0.04em" }}>
                      {product.grade}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#1A1108] mb-1" style={{ fontSize: "0.95rem" }}>{product.name}</h3>
                  <p className="text-[#7D6B58] mb-3" style={{ fontSize: "0.78rem" }}>
                    <MapPin className="w-3 h-3 inline mr-1" />{product.origin} · {product.region}
                  </p>
                  <p className="text-[#5C4A37]" style={{ fontSize: "0.82rem", lineHeight: 1.55 }}>{product.desc}</p>
                  <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}>
                    <div className="flex items-center gap-1" style={{ color: "#C8920A" }}>
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold" style={{ fontSize: "0.82rem" }}>{product.rating}</span>
                    </div>
                    <span className="flex items-center gap-1 text-[#0B3D28] font-semibold" style={{ fontSize: "0.78rem" }}>
                      View Lot <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGIONS OF ORIGIN (NEW) ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#FFFFFF" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Where It Grows</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
              Kenya's Finest Growing Regions
            </h2>
            <p className="text-[#7D6B58] mt-3 max-w-md mx-auto" style={{ fontSize: "0.95rem" }}>
              Every lot is traceable to its source — altitude, region, and processing method fully documented
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {regions.map((r) => (
              <div
                key={r.name}
                className="flex gap-4 items-start p-5 rounded-2xl transition-all hover:-translate-y-0.5"
                style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-lg"
                  style={{ background: r.type === "Coffee" ? "rgba(139,85,35,0.12)" : "rgba(11,61,40,0.1)" }}
                >
                  {r.emoji}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-[#1A1108]" style={{ fontSize: "1rem" }}>{r.name}</h3>
                    <span
                      className="px-2 py-0.5 rounded-full font-semibold"
                      style={{ fontSize: "0.6rem", background: r.type === "Coffee" ? "rgba(139,85,35,0.12)" : "rgba(11,61,40,0.1)", color: r.type === "Coffee" ? "#6B3A1A" : "#0B3D28", letterSpacing: "0.04em" }}
                    >
                      {r.type.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[#C8920A] font-medium mb-1" style={{ fontSize: "0.72rem" }}>
                    <Award className="w-3 h-3 inline mr-1" />{r.elevation} elevation
                  </p>
                  <p className="text-[#7D6B58]" style={{ fontSize: "0.82rem", lineHeight: 1.5 }}>{r.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Simple Process</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
              How It Works
            </h2>
            <p className="text-[#7D6B58] mt-3 max-w-md mx-auto" style={{ fontSize: "0.95rem" }}>
              A transparent, streamlined journey from producer to global buyer
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px" style={{ background: "linear-gradient(90deg, transparent, #C8920A, #C8920A, transparent)" }} />
            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <div className="relative inline-block mb-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto"
                    style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", boxShadow: "0 8px 24px rgba(11,61,40,0.3)" }}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white"
                    style={{ background: "#C8920A", fontSize: "0.65rem", fontWeight: 800 }}
                  >
                    {i + 1}
                  </div>
                </div>
                <h3 className="font-bold text-[#1A1108] mb-2" style={{ fontSize: "1rem" }}>{step.title}</h3>
                <p className="text-[#7D6B58]" style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#0B3D28" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700, color: "rgba(200,146,10,0.8)" }}>Our Impact</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#FFFFFF" }}>
              Powering Global Coffee & Tea Trade
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: "2,500+", label: "Registered Farmers", icon: "🌱" },
              { val: "850+",   label: "Global Buyers",      icon: "🤝" },
              { val: "$12M+",  label: "Trade Volume",       icon: "💰" },
              { val: "45+",    label: "Countries Served",   icon: "🌍" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center rounded-2xl py-8 px-4"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(200,146,10,0.15)" }}
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.4rem", fontWeight: 800, color: "#C8920A", lineHeight: 1 }}>{stat.val}</p>
                <p className="text-white/50 mt-2" style={{ fontSize: "0.875rem" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY BANNER (NEW) ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "#EAF3DE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-4 h-4 text-[#3B6D11]" />
                <p className="text-[#3B6D11] uppercase tracking-widest font-bold" style={{ fontSize: "0.7rem" }}>Sustainability Commitment</p>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.25 }}>
                Fair Trade. Traceable. Sustainable.
              </h2>
              <p className="text-[#5C6B45] mt-3" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                Every lot on our platform is traceable from farm to export. We support Rainforest Alliance, UTZ, and Fair Trade certified producers, ensuring buyers know exactly where their coffee and tea comes from — and that farmers are paid fairly.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Certified Farms", val: "680+", icon: "🌿" },
                { label: "Fair Trade Lots", val: "1,200+", icon: "✅" },
                { label: "Avg. Farmer Premium", val: "+22%", icon: "📈" },
              ].map((s) => (
                <div key={s.label} className="text-center p-4 rounded-2xl bg-white" style={{ border: "1px solid rgba(59,109,17,0.15)" }}>
                  <div style={{ fontSize: "1.5rem" }}>{s.icon}</div>
                  <p className="font-bold text-[#3B6D11] mt-1" style={{ fontSize: "1.3rem", fontFamily: "'Playfair Display', serif" }}>{s.val}</p>
                  <p className="text-[#5C6B45]" style={{ fontSize: "0.7rem", lineHeight: 1.4 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (NEW) ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Voices from the Platform</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
              Trusted by Farmers & Buyers Alike
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl flex flex-col gap-4"
                style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}
              >
                <MessageSquare className="w-5 h-5" style={{ color: "#C8920A" }} />
                <p className="text-[#3D2B1A] flex-1" style={{ fontSize: "0.9rem", lineHeight: 1.75, fontStyle: "italic" }}>
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(139,85,35,0.1)" }}>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                    style={{ background: t.color, fontSize: "0.7rem" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1108]" style={{ fontSize: "0.875rem" }}>{t.name}</p>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Why Choose Us</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
                Built for the Global Agri-Trade Industry
              </h2>
              <p className="text-[#7D6B58] mt-4 mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                We've built every feature with the real needs of farmers, buyers, exporters, and administrators in mind — creating a platform that's as powerful as it is simple to use.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trustedFeatures.map((f) => (
                  <div key={f} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#F8F4EE" }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(11,61,40,0.1)" }}>
                      <CheckCircle className="w-4 h-4 text-[#0B3D28]" />
                    </div>
                    <span className="text-[#1A1108] font-medium" style={{ fontSize: "0.875rem" }}>{f}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105"
                  style={{ background: "#0B3D28", fontSize: "0.9rem" }}
                >
                  Create Free Account <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors hover:bg-[#EEE8DE]"
                  style={{ background: "#F8F4EE", color: "#0B3D28", fontSize: "0.9rem", border: "1px solid rgba(139,85,35,0.15)" }}
                >
                  Browse Marketplace
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden relative" style={{ boxShadow: "0 24px 64px rgba(11,61,40,0.2)" }}>
                <img src={SHIP_IMG} alt="International cargo ship at port" className="w-full h-72 sm:h-80 object-cover" />
                <div className="absolute inset-0 rounded-3xl" style={{ background: "linear-gradient(to top, rgba(11,61,40,0.4), transparent 60%)" }} />
              </div>
              <div
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 rounded-2xl p-4 bg-white inline-flex sm:block"
                style={{ boxShadow: "0 8px 32px rgba(26,17,8,0.15)", border: "1px solid rgba(139,85,35,0.1)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(11,61,40,0.1)" }}>
                    <BarChart3 className="w-5 h-5 text-[#0B3D28]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1108]" style={{ fontSize: "0.95rem" }}>$1.4M</p>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>Traded this week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={CTA_IMG} alt="Tea plantation in misty mountains" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.92), rgba(11,61,40,0.88))" }} />
        </div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
          <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Ready to Trade?</p>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}>
            Join the Most Trusted Agricultural Export Platform
          </h2>
          <p className="text-white/60 mb-10 max-w-lg mx-auto" style={{ fontSize: "1rem", lineHeight: 1.75 }}>
            Thousands of farmers, buyers, and exporters are already trading on Nationwide International Exports. Start your journey today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/auth"
              className="px-8 py-4 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem", boxShadow: "0 8px 32px rgba(200,146,10,0.4)" }}
            >
              Create Free Account
            </Link>
            <Link
              to="/marketplace"
              className="px-8 py-4 rounded-xl font-semibold text-white transition-all hover:bg-white/15"
              style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", fontSize: "0.95rem", backdropFilter: "blur(8px)" }}
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}