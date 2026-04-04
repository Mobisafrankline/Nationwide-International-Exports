// ─────────────────────────────────────────────────────────────
//  ProductsPage.tsx  –  Nationwide International Exports
//  Images imported from src/assets/
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Star, ArrowRight, Filter } from "lucide-react";

// ─── Asset imports (Vite resolves & hashes these at build time) ─
import imgCoffeePlantation2  from "../../assets/coffee_plantation_2.jpg";
import imgTeaPlantation5     from "../../assets/tea_plantation_5.jpg";
import imgBeansdry1          from "../../assets/beansdry_1.jpg";
import imgBeansdry2          from "../../assets/beansdry_2.jpg";
import imgBeans1             from "../../assets/Beans_1.jpg";
import imgBeans2             from "../../assets/Beans_2.jpg";
import imgBeans3             from "../../assets/Beans_3.jpg";
import imgBeansPlus4         from "../../assets/Beans+4.jpg";
import imgTea1               from "../../assets/tea_1.jpg";
import imgTea2               from "../../assets/tea_2.jpg";
import imgTea3               from "../../assets/tea_3.jpg";
import imgTeaPlantation      from "../../assets/tea-plantation.jpg";
import imgTeaPlantation3     from "../../assets/tea_plantation_3.jpg";
import imgTeaPlantation6     from "../../assets/tea_plantation_6.jpg";

// ─── Collected image map ───────────────────────────────────────
const IMAGES = {
  // Heroes
  coffeeHero:        imgCoffeePlantation2,
  teaHero:           imgTeaPlantation5,

  // Coffee products
  beansRoasted:      imgBeansdry1,
  beansBurlap:       imgBeansdry2,
  beansFresh:        imgBeans1,
  beansOnPlant:      imgBeans2,
  beansClose:        imgBeans3,
  beansPlus:         imgBeansPlus4,

  // Tea products
  teaLeaves1:        imgTea1,
  teaLeaves2:        imgTea2,
  teaLeaves3:        imgTea3,
  teaPlantation1:    imgTeaPlantation,
  teaPlantation3:    imgTeaPlantation3,
  teaPlantation6:    imgTeaPlantation6,
};

// ─── Types ────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  grade: string;
  region: string;
  flag: string;
  rating: number;
  minOrder: string;
  profile: string;
  certs: string[];
  image: string;
}

// ─── Product data ─────────────────────────────────────────────
const coffeeProducts: Product[] = [
  {
    id: 1,
    name: "Kenya AA Nyeri",
    grade: "AA",
    region: "Nyeri, Kenya",
    flag: "🇰🇪",
    rating: 4.9,
    minOrder: "500 lbs",
    profile: "Blackcurrant · Citrus · Full Body",
    certs: ["Fair Trade", "Rainforest Alliance"],
    image: IMAGES.beansRoasted,
  },
  {
    id: 2,
    name: "Kenya AB Kirinyaga",
    grade: "AB",
    region: "Kirinyaga, Kenya",
    flag: "🇰🇪",
    rating: 4.7,
    minOrder: "500 lbs",
    profile: "Berry · Wine · Medium Body",
    certs: ["UTZ Certified", "Organic"],
    image: IMAGES.beansBurlap,
  },
  {
    id: 3,
    name: "Kenya AA Meru",
    grade: "AA",
    region: "Meru, Kenya",
    flag: "🇰🇪",
    rating: 4.8,
    minOrder: "500 lbs",
    profile: "Berry · Natural Process · Full Body",
    certs: ["Fair Trade", "Organic"],
    image: IMAGES.beansFresh,
  },
  {
    id: 4,
    name: "Kenya PB Muranga",
    grade: "PB",
    region: "Muranga, Kenya",
    flag: "🇰🇪",
    rating: 4.6,
    minOrder: "500 lbs",
    profile: "Caramel · Stone Fruit · Medium Body",
    certs: ["Rainforest Alliance"],
    image: IMAGES.beansOnPlant,
  },
  {
    id: 5,
    name: "Kenya AA Embu",
    grade: "AA",
    region: "Embu, Kenya",
    flag: "🇰🇪",
    rating: 4.7,
    minOrder: "500 lbs",
    profile: "Peach · Bright Acidity · Light Body",
    certs: ["Fair Trade"],
    image: IMAGES.beansClose,
  },
  {
    id: 6,
    name: "Kenya AB Nandi Hills",
    grade: "AB",
    region: "Nandi Hills, Kenya",
    flag: "🇰🇪",
    rating: 4.5,
    minOrder: "1000 lbs",
    profile: "Chocolate · Walnut · Full Body",
    certs: ["UTZ Certified"],
    image: IMAGES.beansPlus,
  },
];

const teaProducts: Product[] = [
  {
    id: 7,
    name: "Kenya GFOP Kericho",
    grade: "GFOP",
    region: "Kericho, Kenya",
    flag: "🇰🇪",
    rating: 4.8,
    minOrder: "200 kg",
    profile: "Malty · Bright · Full Body",
    certs: ["Rainforest Alliance", "Fair Trade"],
    image: IMAGES.teaPlantation1,
  },
  {
    id: 8,
    name: "Kenya BOP Nandi Hills",
    grade: "BOP",
    region: "Nandi Hills, Kenya",
    flag: "🇰🇪",
    rating: 4.7,
    minOrder: "200 kg",
    profile: "Bold · Brisk · Full Body",
    certs: ["UTZ Certified", "Organic"],
    image: IMAGES.teaLeaves2,
  },
  {
    id: 9,
    name: "Kenya Purple Tea",
    grade: "Special",
    region: "Nandi Hills, Kenya",
    flag: "🇰🇪",
    rating: 4.9,
    minOrder: "25 kg",
    profile: "Sweet · Antioxidant-rich · Unique",
    certs: ["Organic", "Fair Trade"],
    image: IMAGES.teaLeaves3,
  },
  {
    id: 10,
    name: "Kenya OP1 Limuru",
    grade: "OP1",
    region: "Limuru, Kenya",
    flag: "🇰🇪",
    rating: 4.6,
    minOrder: "100 kg",
    profile: "Delicate · Floral · Light Body",
    certs: ["Fair Trade"],
    image: IMAGES.teaPlantation3,
  },
  {
    id: 11,
    name: "Kenya CTC Kisii",
    grade: "PF1",
    region: "Kisii, Kenya",
    flag: "🇰🇪",
    rating: 4.5,
    minOrder: "500 kg",
    profile: "Strong · Malty · Full Body",
    certs: ["Rainforest Alliance"],
    image: IMAGES.teaPlantation6,
  },
  {
    id: 12,
    name: "Kenya White Tea Nyambene",
    grade: "Special",
    region: "Nyambene, Kenya",
    flag: "🇰🇪",
    rating: 4.9,
    minOrder: "10 kg",
    profile: "Honey · Subtle · Very Light Body",
    certs: ["Organic", "Fair Trade"],
    image: IMAGES.teaLeaves1,
  },
];

// ─── Regions data ──────────────────────────────────────────────
interface Region {
  name: string;
  type: "COFFEE" | "TEA";
  elevation: string;
  description: string;
}

const coffeeRegions: Region[] = [
  { name: "Nyeri",     type: "COFFEE", elevation: "1,700–2,000m", description: "Renowned for bright, wine-fruited AA beans" },
  { name: "Meru",      type: "COFFEE", elevation: "1,400–1,800m", description: "Natural-process lots with berry complexity" },
  { name: "Kirinyaga", type: "COFFEE", elevation: "1,500–1,900m", description: "Slopes of Mt. Kenya, SL28 & SL34 varietals" },
  { name: "Muranga",   type: "COFFEE", elevation: "1,300–1,700m", description: "Cooperative-driven lots, consistent grade" },
];

const teaRegions: Region[] = [
  { name: "Kericho",     type: "TEA", elevation: "2,000–2,200m", description: "Heart of Kenya's tea belt, ideal rainfall" },
  { name: "Nandi Hills", type: "TEA", elevation: "1,800–2,100m", description: "High-altitude black CTC and orthodox teas" },
];

// ─────────────────────────────────────────────────────────────
//  ProductCard
// ─────────────────────────────────────────────────────────────
function ProductCard({ product, type }: { product: Product; type: "Coffee" | "Tea" }) {
  const badgeBg = type === "Coffee" ? "rgba(139,85,35,0.85)" : "rgba(11,61,40,0.85)";

  return (
    <Link
      to={`/marketplace/${product.id}`}
      className="group bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
      style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.07)", border: "1px solid rgba(139,85,35,0.1)" }}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badges – top left */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span
            className="px-2.5 py-1 rounded-full text-white font-bold backdrop-blur-sm"
            style={{ fontSize: "0.62rem", background: badgeBg, letterSpacing: "0.04em" }}
          >
            {type.toUpperCase()}
          </span>
          <span
            className="px-2.5 py-1 rounded-full font-bold backdrop-blur-sm text-white"
            style={{ fontSize: "0.62rem", background: "rgba(200,146,10,0.85)" }}
          >
            {product.grade}
          </span>
        </div>

        {/* Flag – top right */}
        <div className="absolute top-3 right-3">
          <span className="text-lg">{product.flag}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-semibold text-[#1A1108] mb-0.5" style={{ fontSize: "0.95rem" }}>
          {product.name}
        </h3>
        <p className="text-[#7D6B58] mb-2" style={{ fontSize: "0.78rem" }}>
          📍 {product.region}
        </p>
        <p className="text-[#8B5523]" style={{ fontSize: "0.75rem", fontStyle: "italic" }}>
          {product.profile}
        </p>

        {/* Certs */}
        <div className="flex flex-wrap gap-1 mt-2 mb-3">
          {product.certs.map((c) => (
            <span
              key={c}
              className="px-2 py-0.5 rounded-full"
              style={{ fontSize: "0.6rem", background: "rgba(11,61,40,0.08)", color: "#0B3D28", fontWeight: 600 }}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Min order + rating */}
        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}
        >
          <div>
            <p className="text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>
              Min. {product.minOrder}
            </p>
          </div>
          <div className="flex items-center gap-1 text-[#C8920A]">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold" style={{ fontSize: "0.82rem" }}>
              {product.rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
//  ProductsPage
// ─────────────────────────────────────────────────────────────
export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultTab = searchParams.get("category") === "tea" ? "tea" : "coffee";
  const [activeTab, setActiveTab] = useState<"coffee" | "tea">(defaultTab as "coffee" | "tea");

  const handleTab = (tab: "coffee" | "tea") => {
    setActiveTab(tab);
    setSearchParams({ category: tab });
  };

  const isCoffee    = activeTab === "coffee";
  const products    = isCoffee ? coffeeProducts : teaProducts;
  const regions     = isCoffee ? coffeeRegions : teaRegions;
  const heroImg     = isCoffee ? IMAGES.coffeeHero : IMAGES.teaHero;
  const accentColor = isCoffee ? "#8B5523" : "#0B3D28";

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[45vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt={`${activeTab} hero`}
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.92) 0%, rgba(11,61,40,0.75) 100%)" }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full"
              style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}
            >
              <span
                className="text-[#C8920A] uppercase tracking-widest"
                style={{ fontSize: "0.68rem", fontWeight: 700 }}
              >
                Premium {isCoffee ? "Coffee" : "Tea"} Catalogue
              </span>
            </div>

            <h1
              className="text-white mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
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
      <div
        className="sticky top-16 z-40"
        style={{ background: "#0B3D28", borderBottom: "2px solid #C8920A" }}
      >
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
                {tab === "coffee" ? "☕" : "🍵"}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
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

      {/* ── REGIONS ── */}
      <section
        className="py-10 px-4 sm:px-6"
        style={{ background: "#F8F4EE", borderBottom: "1px solid rgba(139,85,35,0.12)" }}
      >
        <div className="max-w-7xl mx-auto">
          <p
            className="text-center uppercase tracking-widest mb-6"
            style={{ fontSize: "0.65rem", fontWeight: 700, color: accentColor }}
          >
            Kenya Growing Regions
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {regions.map((r) => (
              <div
                key={r.name}
                className="rounded-xl px-4 py-4 bg-white flex flex-col gap-1.5"
                style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 1px 6px rgba(26,17,8,0.05)" }}
              >
                {/* Region name + badge */}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#1A1108]" style={{ fontSize: "0.95rem" }}>
                    {r.name}
                  </h3>
                  <span
                    className="px-2 py-0.5 rounded-full font-bold shrink-0"
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.06em",
                      background: r.type === "COFFEE" ? "rgba(139,85,35,0.1)" : "rgba(11,61,40,0.1)",
                      color: r.type === "COFFEE" ? "#8B5523" : "#0B3D28",
                    }}
                  >
                    {r.type === "COFFEE" ? "☕ COFFEE" : "🍵 TEA"}
                  </span>
                </div>

                {/* Elevation */}
                <p
                  className="font-semibold"
                  style={{ fontSize: "0.72rem", color: accentColor }}
                >
                  {r.elevation} elevation
                </p>

                {/* Description */}
                <p className="text-[#7D6B58] leading-snug" style={{ fontSize: "0.75rem" }}>
                  {r.description}
                </p>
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
              <p
                className="uppercase tracking-widest mb-1"
                style={{ fontSize: "0.7rem", fontWeight: 700, color: "#C8920A" }}
              >
                {products.length} Products Available
              </p>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.9rem",
                  fontWeight: 700,
                  color: "#1A1108",
                }}
              >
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
              style={{
                background: "linear-gradient(135deg, #0B3D28, #1A5C47)",
                fontSize: "0.95rem",
                boxShadow: "0 8px 24px rgba(11,61,40,0.25)",
              }}
            >
              View Full Marketplace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "linear-gradient(135deg, #081F16, #0B3D28)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}
          >
            Ready to Place an Order?
          </h2>
          <p className="text-white/60 mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.75 }}>
            Register as a buyer or exporter to unlock full product details, request samples,
            and place orders directly with verified producers.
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
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: "0.95rem",
              }}
            >
              View Live Auctions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}