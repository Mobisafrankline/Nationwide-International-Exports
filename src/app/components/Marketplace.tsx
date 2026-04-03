import { useState } from "react";
import { Link } from "react-router";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { useCurrency } from "./CurrencyContext";

// Logo
import nationwideLogo from "../../assets/Nationwide.png";

// Tea images
import teaPlantation1 from "../../assets/tea_plantation_2.jpg";
import teaPlantation2 from "../../assets/tea_plantation_3.jpg";
import teaPlantation3 from "../../assets/tea_plantation_4.jpg";
import teaPlantation4 from "../../assets/tea_plantation_5.jpg";
import teaPlantation5 from "../../assets/tea_plantation_6.jpg";
import teaPlantation6 from "../../assets/tea_plantation_7.jpg";
import teaPlantation7 from "../../assets/tea_plantation_8.jpg";
import tea1 from "../../assets/tea_1.jpg";
import tea2 from "../../assets/tea_2.jpg";

// Coffee images
import coffeePlantation1 from "../../assets/coffee_plantation_1.jpg";
import coffeePlantation2 from "../../assets/coffee_plantation_2.jpg";
import coffeeLeaves1 from "../../assets/coffee_leaves_1.jpg";

// Beans images
import beans1 from "../../assets/Beans_1.jpg";
import beans2 from "../../assets/Beans_2.jpg";
import beans3 from "../../assets/Beans_3.jpg";
import beans4 from "../../assets/Beans+4.jpg";

// Beans drying images
import beansDry1 from "../../assets/beansdry_1.jpg";
import beansDry2 from "../../assets/beansdry_2.jpg";


const products = [
  // ── NYERI (5 products) ──────────────────────────────────────────────────────
  { id: 1,  name: "Kenya AA Nyeri Peaberry",          type: "Coffee", grade: "AA",      price: 6.10, origin: "Kenya", region: "Nyeri",       rating: 4.9, minOrder: "500 lbs",  image: beansDry1  },
  { id: 2,  name: "Kenya AB Nyeri Washed",             type: "Coffee", grade: "AB",      price: 5.20, origin: "Kenya", region: "Nyeri",       rating: 4.7, minOrder: "750 lbs",  image: beans1     },
  { id: 3,  name: "Kenya PB Nyeri Natural",            type: "Coffee", grade: "PB",      price: 6.70, origin: "Kenya", region: "Nyeri",       rating: 4.8, minOrder: "300 lbs",  image: beansDry2  },
  { id: 4,  name: "Kenya C Nyeri Honey Process",       type: "Coffee", grade: "C",       price: 3.80, origin: "Kenya", region: "Nyeri",       rating: 4.4, minOrder: "2000 lbs", image: beans2     },
  { id: 5,  name: "Kenya Black Tea OP Nyeri",          type: "Tea",    grade: "OP",      price: 11.20,origin: "Kenya", region: "Nyeri",       rating: 4.6, minOrder: "200 kg",   image: tea1       },

  // ── MERU (5 products) ───────────────────────────────────────────────────────
  { id: 6,  name: "Kenya AB Meru Natural",             type: "Coffee", grade: "AB",      price: 4.65, origin: "Kenya", region: "Meru",        rating: 4.7, minOrder: "1000 lbs", image: beans3     },
  { id: 7,  name: "Kenya AA Meru Washed",              type: "Coffee", grade: "AA",      price: 5.90, origin: "Kenya", region: "Meru",        rating: 4.8, minOrder: "500 lbs",  image: beansDry1  },
  { id: 8,  name: "Kenya PB Meru Select",              type: "Coffee", grade: "PB",      price: 6.30, origin: "Kenya", region: "Meru",        rating: 4.9, minOrder: "300 lbs",  image: beans4     },
  { id: 9,  name: "Kenya Green Tea OP Meru",           type: "Tea",    grade: "OP",      price: 13.50,origin: "Kenya", region: "Meru",        rating: 4.6, minOrder: "150 kg",   image: tea2       },
  { id: 10, name: "Kenya Black CTC BOP Meru",          type: "Tea",    grade: "BOP",     price: 8.80, origin: "Kenya", region: "Meru",        rating: 4.5, minOrder: "300 kg",   image: teaPlantation1 },

  // ── KIRINYAGA (5 products) ──────────────────────────────────────────────────
  { id: 11, name: "Kenya AA Kirinyaga Washed",         type: "Coffee", grade: "AA",      price: 5.80, origin: "Kenya", region: "Kirinyaga",   rating: 4.8, minOrder: "500 lbs",  image: coffeePlantation1 },
  { id: 12, name: "Kenya AB Kirinyaga Natural",        type: "Coffee", grade: "AB",      price: 4.90, origin: "Kenya", region: "Kirinyaga",   rating: 4.6, minOrder: "750 lbs",  image: coffeeLeaves1      },
  { id: 13, name: "Kenya PB Kirinyaga Lot #9",         type: "Coffee", grade: "PB",      price: 6.60, origin: "Kenya", region: "Kirinyaga",   rating: 4.9, minOrder: "300 lbs",  image: beansDry2          },
  { id: 14, name: "Kenya Black CTC BOPF Kirinyaga",    type: "Tea",    grade: "BOPF",    price: 7.60, origin: "Kenya", region: "Kirinyaga",   rating: 4.5, minOrder: "400 kg",   image: teaPlantation2      },
  { id: 15, name: "Kenya Purple Tea Kirinyaga",        type: "Tea",    grade: "Special", price: 18.50,origin: "Kenya", region: "Kirinyaga",   rating: 4.8, minOrder: "75 kg",    image: teaPlantation3      },

  // ── EMBU (5 products) ───────────────────────────────────────────────────────
  { id: 16, name: "Kenya PB Embu Select",              type: "Coffee", grade: "PB",      price: 6.50, origin: "Kenya", region: "Embu",        rating: 4.9, minOrder: "300 lbs",  image: beans3     },
  { id: 17, name: "Kenya AA Embu Washed",              type: "Coffee", grade: "AA",      price: 5.95, origin: "Kenya", region: "Embu",        rating: 4.8, minOrder: "500 lbs",  image: beansDry1  },
  { id: 18, name: "Kenya AB Embu Natural",             type: "Coffee", grade: "AB",      price: 4.75, origin: "Kenya", region: "Embu",        rating: 4.6, minOrder: "800 lbs",  image: beans4     },
  { id: 19, name: "Kenya Black Tea BOP1 Embu",         type: "Tea",    grade: "BOP1",    price: 9.80, origin: "Kenya", region: "Embu",        rating: 4.5, minOrder: "250 kg",   image: teaPlantation4 },
  { id: 20, name: "Kenya Green Tea OP Embu",           type: "Tea",    grade: "OP",      price: 12.90,origin: "Kenya", region: "Embu",        rating: 4.7, minOrder: "100 kg",   image: teaPlantation5 },

  // ── MURANG'A (5 products) ───────────────────────────────────────────────────
  { id: 21, name: "Kenya C Murang'a Honey",            type: "Coffee", grade: "C",       price: 3.90, origin: "Kenya", region: "Murang'a",    rating: 4.5, minOrder: "2000 lbs", image: beans2            },
  { id: 22, name: "Kenya AB Murang'a Washed",          type: "Coffee", grade: "AB",      price: 4.55, origin: "Kenya", region: "Murang'a",    rating: 4.6, minOrder: "1000 lbs", image: beans1           },
  { id: 23, name: "Kenya AA Murang'a Select",          type: "Coffee", grade: "AA",      price: 5.60, origin: "Kenya", region: "Murang'a",    rating: 4.7, minOrder: "500 lbs",  image: beansDry1       },
  { id: 24, name: "Kenya Green Tea Murang'a",          type: "Tea",    grade: "OP",      price: 11.80,origin: "Kenya", region: "Murang'a",    rating: 4.5, minOrder: "200 kg",   image: teaPlantation6 },
  { id: 25, name: "Kenya Black CTC Murang'a Bold",     type: "Tea",    grade: "BOP",     price: 8.40, origin: "Kenya", region: "Murang'a",    rating: 4.4, minOrder: "350 kg",   image: teaPlantation7 },

  // ── KERICHO (5 products) ────────────────────────────────────────────────────
  { id: 26, name: "Kenya Purple Tea GFOP Kericho",     type: "Tea",    grade: "GFOP",    price: 16.80,origin: "Kenya", region: "Kericho",     rating: 4.8, minOrder: "100 kg",   image: teaPlantation3 },
  { id: 27, name: "Kenya Black CTC BOP1 Kericho",      type: "Tea",    grade: "BOP1",    price: 9.20, origin: "Kenya", region: "Kericho",     rating: 4.6, minOrder: "500 kg",   image: teaPlantation4 },
  { id: 28, name: "Kenya BOPF Kericho Dust",           type: "Tea",    grade: "BOPF",    price: 7.90, origin: "Kenya", region: "Kericho",     rating: 4.4, minOrder: "600 kg",   image: teaPlantation2 },
  { id: 29, name: "Kenya White Tea Kericho Reserve",   type: "Tea",    grade: "Special", price: 24.00,origin: "Kenya", region: "Kericho",     rating: 5.0, minOrder: "50 kg",    image: teaPlantation5 },
  { id: 30, name: "Kenya AB Coffee Kericho",           type: "Coffee", grade: "AB",      price: 4.85, origin: "Kenya", region: "Kericho",     rating: 4.5, minOrder: "800 lbs",  image: beans3           },

  // ── NANDI HILLS (5 products) ────────────────────────────────────────────────
  { id: 31, name: "Kenya Black CTC BOP1 Nandi Hills",  type: "Tea",    grade: "BOP1",    price: 9.40, origin: "Kenya", region: "Nandi Hills", rating: 4.6, minOrder: "500 kg",   image: teaPlantation4 },
  { id: 32, name: "Kenya GFOP Nandi Hills Whole Leaf", type: "Tea",    grade: "GFOP",    price: 15.60,origin: "Kenya", region: "Nandi Hills", rating: 4.8, minOrder: "100 kg",   image: teaPlantation6 },
  { id: 33, name: "Kenya BOPF Nandi Hills Fine",       type: "Tea",    grade: "BOPF",    price: 7.80, origin: "Kenya", region: "Nandi Hills", rating: 4.4, minOrder: "600 kg",   image: teaPlantation2 },
  { id: 34, name: "Kenya OP Nandi Hills Green",        type: "Tea",    grade: "OP",      price: 13.20,origin: "Kenya", region: "Nandi Hills", rating: 4.7, minOrder: "150 kg",   image: teaPlantation7 },
  { id: 35, name: "Kenya AA Coffee Nandi Hills",       type: "Coffee", grade: "AA",      price: 5.70, origin: "Kenya", region: "Nandi Hills", rating: 4.6, minOrder: "500 lbs",  image: beansDry1  },

  // ── KISII (5 products) ──────────────────────────────────────────────────────
  { id: 36, name: "Kenya Green Tea OP Kisii",          type: "Tea",    grade: "OP",      price: 12.50,origin: "Kenya", region: "Kisii",       rating: 4.7, minOrder: "200 kg",   image: teaPlantation5 },
  { id: 37, name: "Kenya BOP1 Kisii Premium",          type: "Tea",    grade: "BOP1",    price: 9.10, origin: "Kenya", region: "Kisii",       rating: 4.6, minOrder: "300 kg",   image: teaPlantation4 },
  { id: 38, name: "Kenya Purple Tea Kisii Organic",    type: "Tea",    grade: "Special", price: 19.50,origin: "Kenya", region: "Kisii",       rating: 4.9, minOrder: "60 kg",    image: teaPlantation6 },
  { id: 39, name: "Kenya BOPF Kisii Blend",            type: "Tea",    grade: "BOPF",    price: 7.50, origin: "Kenya", region: "Kisii",       rating: 4.4, minOrder: "500 kg",   image: teaPlantation2 },
  { id: 40, name: "Kenya AB Coffee Kisii",             type: "Coffee", grade: "AB",      price: 4.70, origin: "Kenya", region: "Kisii",       rating: 4.5, minOrder: "1000 lbs", image: beans4          },

  // ── LIMURU (5 products) ─────────────────────────────────────────────────────
  { id: 41, name: "Kenya White Tea Limuru Reserve",    type: "Tea",    grade: "Special", price: 22.00,origin: "Kenya", region: "Limuru",      rating: 4.9, minOrder: "50 kg",    image: teaPlantation5 },
  { id: 42, name: "Kenya BOP1 Limuru Classic",         type: "Tea",    grade: "BOP1",    price: 9.60, origin: "Kenya", region: "Limuru",      rating: 4.7, minOrder: "250 kg",   image: teaPlantation4 },
  { id: 43, name: "Kenya OP Limuru Green",             type: "Tea",    grade: "OP",      price: 13.80,origin: "Kenya", region: "Limuru",      rating: 4.6, minOrder: "150 kg",   image: teaPlantation7 },
  { id: 44, name: "Kenya GFOP Limuru Whole Leaf",      type: "Tea",    grade: "GFOP",    price: 17.20,origin: "Kenya", region: "Limuru",      rating: 4.8, minOrder: "80 kg",    image: teaPlantation6 },
  { id: 45, name: "Kenya AB Coffee Limuru Washed",     type: "Coffee", grade: "AB",      price: 5.10, origin: "Kenya", region: "Limuru",      rating: 4.6, minOrder: "750 lbs",  image: beans3          },

  // ── KIAMBU (5 products) ─────────────────────────────────────────────────────
  { id: 46, name: "Kenya AB Kiambu Washed",            type: "Coffee", grade: "AB",      price: 5.30, origin: "Kenya", region: "Kiambu",      rating: 4.6, minOrder: "750 lbs",  image: beans4     },
  { id: 47, name: "Kenya AA Kiambu Premium",           type: "Coffee", grade: "AA",      price: 6.00, origin: "Kenya", region: "Kiambu",      rating: 4.8, minOrder: "500 lbs",  image: beansDry1  },
  { id: 48, name: "Kenya PB Kiambu Natural",           type: "Coffee", grade: "PB",      price: 6.40, origin: "Kenya", region: "Kiambu",      rating: 4.7, minOrder: "300 lbs",  image: beans3     },
  { id: 49, name: "Kenya Black Tea Kiambu BOP",        type: "Tea",    grade: "BOP",     price: 8.60, origin: "Kenya", region: "Kiambu",      rating: 4.5, minOrder: "400 kg",   image: teaPlantation2 },
  { id: 50, name: "Kenya Purple Tea Kiambu Organic",   type: "Tea",    grade: "Special", price: 20.50,origin: "Kenya", region: "Kiambu",      rating: 4.9, minOrder: "60 kg",    image: teaPlantation3 },

  // ── MT. KENYA (5 products) ──────────────────────────────────────────────────
  { id: 51, name: "Kenya AA Mt. Kenya Lot #12",        type: "Coffee", grade: "AA",      price: 6.80, origin: "Kenya", region: "Mt. Kenya",   rating: 5.0, minOrder: "500 lbs",  image: beansDry2  },
  { id: 52, name: "Kenya AB Mt. Kenya Natural",        type: "Coffee", grade: "AB",      price: 5.50, origin: "Kenya", region: "Mt. Kenya",   rating: 4.8, minOrder: "800 lbs",  image: beans1     },
  { id: 53, name: "Kenya PB Mt. Kenya Select",        type: "Coffee", grade: "PB",      price: 6.90, origin: "Kenya", region: "Mt. Kenya",   rating: 4.9, minOrder: "300 lbs",  image: beans4     }
];

const kenyanRegions = [
  "All", "Nyeri", "Meru", "Kirinyaga", "Embu", "Murang'a",
  "Kericho", "Nandi Hills", "Kisii", "Limuru", "Kiambu", "Mt. Kenya", "Nandi",
];
const types = ["All", "Coffee", "Tea"];
const grades = ["All", "AA", "AB", "PB", "C", "GFOP", "BOP1", "BOP", "BOPF", "OP", "Special"];
const sortOptions = ["Relevance", "Price: Low to High", "Price: High to Low", "Rating"];

export function Marketplace() {
  const { format, currency } = useCurrency();
  const [search, setSearch]           = useState("");
  const [typeFilter, setTypeFilter]   = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");
  const [gradeFilter, setGradeFilter] = useState("All");
  const [sort, setSort]               = useState("Relevance");
  const [showFilters, setShowFilters] = useState(false);

  let filtered = products.filter((p) => {
    if (typeFilter !== "All"   && p.type   !== typeFilter)   return false;
    if (regionFilter !== "All" && p.region !== regionFilter) return false;
    if (gradeFilter !== "All"  && p.grade  !== gradeFilter)  return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (sort === "Price: Low to High")  filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "Price: High to Low") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "Rating")         filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const clearFilters = () => {
    setTypeFilter("All");
    setRegionFilter("All");
    setGradeFilter("All");
  };
  const hasActiveFilters = typeFilter !== "All" || regionFilter !== "All" || gradeFilter !== "All";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">🇰🇪</span>
          <p className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Browse & Buy · 100% Kenya Origin</p>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#1A1108" }}>Marketplace</h1>
        <p className="text-[#7D6B58] mt-1" style={{ fontSize: "0.9rem" }}>
          Premium coffee & tea sourced exclusively from Kenya's top growing regions — shipped worldwide, primarily to the USA.
        </p>
      </div>

      {/* Kenya banner */}
      <div className="rounded-2xl px-5 py-3 mb-6 flex flex-wrap items-center gap-4" style={{ background: "linear-gradient(90deg, #0B3D28, #1A5C47)", border: "1px solid rgba(200,146,10,0.2)" }}>
        <span className="text-white/70 text-xs font-medium uppercase tracking-widest">Kenyan Growing Regions:</span>
        {["Nyeri", "Meru", "Kirinyaga", "Kericho", "Nandi Hills", "Embu", "Kiambu", "Limuru"].map((r) => (
          <button
            key={r}
            onClick={() => setRegionFilter(r === regionFilter ? "All" : r)}
            className="text-xs font-semibold px-3 py-1 rounded-full transition-all"
            style={{
              background: regionFilter === r ? "#C8920A" : "rgba(255,255,255,0.1)",
              color: regionFilter === r ? "#0B3D28" : "rgba(255,255,255,0.75)",
              border: "1px solid rgba(200,146,10,0.25)",
            }}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58]" />
          <input
            type="text"
            placeholder="Search by name, region, grade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl outline-none transition-all"
            style={{ border: "1.5px solid rgba(139,85,35,0.15)", fontSize: "0.875rem" }}
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl flex-1"
            style={{ border: "1.5px solid rgba(139,85,35,0.15)", fontSize: "0.875rem" }}
          >
            <SlidersHorizontal className="w-4 h-4 text-[#0B3D28]" /> Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex-1 sm:flex-none px-4 py-2.5 bg-white rounded-xl outline-none"
            style={{ border: "1.5px solid rgba(139,85,35,0.15)", fontSize: "0.875rem", color: "#1A1108" }}
          >
            {sortOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? "block" : "hidden"} sm:block sm:w-52 shrink-0`}>
          <div className="bg-white rounded-2xl p-5 sticky top-24 space-y-6" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 12px rgba(26,17,8,0.05)" }}>

            {/* Origin badge — always Kenya */}
            <div className="rounded-xl p-3 text-center" style={{ background: "rgba(11,61,40,0.06)", border: "1px solid rgba(11,61,40,0.1)" }}>
              <span className="text-2xl">🇰🇪</span>
              <p className="text-[#0B3D28] font-bold text-xs mt-1">Kenya Only</p>
              <p className="text-[#7D6B58]" style={{ fontSize: "0.65rem" }}>All products sourced<br />from Kenya</p>
            </div>

            <div>
              <h4 className="mb-3 text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Type</h4>
              <div className="space-y-1">
                {types.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${typeFilter === t ? "text-[#0B3D28] font-semibold" : "text-[#7D6B58] hover:bg-[#F8F4EE]"}`}
                    style={{ fontSize: "0.875rem", background: typeFilter === t ? "rgba(11,61,40,0.08)" : "transparent" }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(139,85,35,0.1)", paddingTop: "1.25rem" }}>
              <h4 className="mb-3 text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Region</h4>
              <div className="space-y-1">
                {kenyanRegions.map((o) => (
                  <button
                    key={o}
                    onClick={() => setRegionFilter(o)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${regionFilter === o ? "text-[#0B3D28] font-semibold" : "text-[#7D6B58] hover:bg-[#F8F4EE]"}`}
                    style={{ fontSize: "0.875rem", background: regionFilter === o ? "rgba(11,61,40,0.08)" : "transparent" }}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(139,85,35,0.1)", paddingTop: "1.25rem" }}>
              <h4 className="mb-3 text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Grade</h4>
              <div className="space-y-1">
                {grades.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGradeFilter(g)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${gradeFilter === g ? "text-[#0B3D28] font-semibold" : "text-[#7D6B58] hover:bg-[#F8F4EE]"}`}
                    style={{ fontSize: "0.875rem", background: gradeFilter === g ? "rgba(11,61,40,0.08)" : "transparent" }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-red-500 hover:underline"
                style={{ fontSize: "0.8rem" }}
              >
                <X className="w-3 h-3" /> Clear Filters
              </button>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <p className="text-[#7D6B58] mb-5" style={{ fontSize: "0.85rem" }}>
            {filtered.length} Kenyan product{filtered.length !== 1 ? "s" : ""} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.length === 0 ? (
              <div className="col-span-3 text-center py-16 text-[#7D6B58]">
                <p className="text-4xl mb-3">🌿</p>
                <p className="font-semibold">No products match your filters.</p>
                <button onClick={clearFilters} className="mt-3 text-[#0B3D28] underline text-sm">Clear filters</button>
              </div>
            ) : filtered.map((product) => (
              <Link
                to={`/marketplace/${product.id}`}
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1"
                style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.06)", border: "1px solid rgba(139,85,35,0.1)" }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span
                      className="px-2.5 py-1 rounded-full text-white font-bold"
                      style={{ fontSize: "0.6rem", background: product.type === "Coffee" ? "rgba(139,85,35,0.9)" : "rgba(11,61,40,0.9)", letterSpacing: "0.04em" }}
                    >
                      {product.type.toUpperCase()}
                    </span>
                    <span className="px-2.5 py-1 rounded-full font-bold text-white" style={{ fontSize: "0.6rem", background: "rgba(200,146,10,0.9)" }}>
                      {product.grade}
                    </span>
                  </div>
                  {/* Kenya flag badge */}
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
                    🇰🇪
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#1A1108] mb-0.5" style={{ fontSize: "0.95rem" }}>{product.name}</h3>
                  <p className="text-[#7D6B58]" style={{ fontSize: "0.78rem" }}>📍 Kenya · {product.region}</p>
                  <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}>
                    <div>
                      <span className="font-bold text-[#0B3D28]" style={{ fontSize: "1.05rem" }}>
                        {format(product.price)}
                      </span>
                      <span className="text-[#7D6B58]" style={{ fontSize: "0.7rem" }}>/{product.type === "Coffee" ? "lb" : "kg"} · {currency.code}</span>
                    </div>
                    <div className="flex items-center gap-1" style={{ color: "#C8920A" }}>
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold" style={{ fontSize: "0.82rem" }}>{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-[#7D6B58] mt-1.5" style={{ fontSize: "0.7rem" }}>Min. Order: {product.minOrder}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}