import { useState, useEffect } from "react";
import { BookOpen, FileText, Clock, ArrowRight, Download, Tag, ChevronRight, X, ExternalLink } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

const API = `https://${projectId}.supabase.co/functions/v1/make-server-7a3e7b1a`;
const HEADERS = { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` };

const HERO_IMG = "https://images.unsplash.com/photo-1760060661083-4dee9d4c37bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBmYXJtJTIwc3VucmlzZSUyMG1pc3QlMjBoaWxscyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzQ0NTQyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const FARM_IMG = "https://images.unsplash.com/photo-1637219414502-84a5311284bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLZW55YSUyMGNvZmZlZSUyMGZhcm0lMjBhZXJpYWwlMjBncmVlbiUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzQ0NTQyODh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const TEA_IMG  = "https://images.unsplash.com/photo-1610696022165-81e55501c9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWElMjBwbGFudGF0aW9uJTIwaGFydmVzdCUyMHdvcmtlcnMlMjBLZW55YXxlbnwxfHx8fDE3NzQ0NTQyODl8MA&ixlib=rb-4.1.0&q=80&w=1080";

// ── Static seed content (always present) ─────────────────────────────────────
const STATIC_POSTS = [
  {
    id: "s1",
    title: "Understanding Kenya's AA Coffee Grade: What It Means for Export",
    excerpt: "Kenya's grading system for coffee is one of the most rigorous in the world. The AA grade represents the largest and highest-quality beans, prized for their bright acidity and complex flavor profiles.",
    content: `Kenya's coffee grading system stands among the most rigorous in the world, and the AA designation is its crown jewel. Understanding what this grade means can be the difference between securing a premium contract and leaving money on the table.\n\n**What the Grade Measures**\nGrading is done by screen size — a physical sieve that separates beans by diameter. Screen 18 (AA) represents beans 7.2mm and larger. This isn't just aesthetics: larger beans develop sugars more uniformly during roasting, producing that signature Kenyan brightness.\n\n**The Journey from Farm to Grade**\nAfter washing and drying at the cooperative level, green coffee is delivered to licensed mills. A certified grader physically inspects each lot under regulated lighting conditions, counting defects per 300g sample. Only lots scoring below 11 full defects qualify for AA.\n\n**Flavor Profile**\nAA Kenyan coffees reliably exhibit blackcurrant acidity, tomato-like body, and lingering winey finish. The Nyeri and Kirinyaga sub-regions produce especially prized lots, commanding premiums of $0.50–$1.80/lb over baseline AA pricing.\n\n**Buyer Implications**\nWhen sourcing AA, always request the cupping score alongside the grade. SCAA scores of 86+ confirm specialty quality. Most reputable Kenyan exporters provide mill reports and ICO certificates of origin for every shipment.\n\n**Export Documentation**\nAA lots require a Kenya Coffee Board export permit, phytosanitary certificate, and certificate of origin. Nationwide International Exports handles all documentation as part of our full-service export package.`,
    category: "Coffee",
    date: "March 18, 2026",
    readTime: "5 min read",
    image: FARM_IMG,
    featured: true,
    createdAt: "2026-03-18T08:00:00Z",
  },
  {
    id: "s2",
    title: "2026 Global Tea Market Outlook: Kenya's Growing Role",
    excerpt: "Kenya has overtaken China and India to become the world's largest black tea exporter by volume. With new specialty varieties including purple tea gaining global attention, the country is positioning itself for premium market access.",
    content: `The global tea market is undergoing a structural shift, and Kenya is at its centre. In 2026, Kenya accounts for 27% of world black tea exports by volume — a milestone that reflects decades of investment in the Mombasa auction system and cooperative infrastructure.\n\n**Volume vs. Value: The New Kenyan Ambition**\nHistorically Kenya competed on volume and price. The average Kenyan tea sold at $2.20/kg FOB Mombasa in 2023. By 2026, specialty and certified teas (organic, Rainforest Alliance, Direct Trade) are pulling the average towards $3.80/kg. This shift is driven by:\n- **Purple tea** (CV-2 cultivar) fetching $15–24/kg at specialty retail\n- **GFOP whole-leaf grades** attracting European specialty importers\n- **Single-estate designations** from Kericho and Nandi Hills\n\n**USA Market Penetration**\nThe US tea market reached $14.2B in 2025. Kenyan black CTC commands shelf space in Walmart, Trader Joe's, and specialty retailers under private labels. Direct-origin marketing is the next frontier: brands like Art of Tea and Rishi now source exclusively from named Kenyan estates.\n\n**Challenges Ahead**\nClimate variability is compressing the March–May main crop. In 2025, total production fell 8% due to erratic rainfall in the Kericho highlands. Irrigation investment and drought-resistant cultivars are now strategic priorities for KTDA (Kenya Tea Development Agency).\n\n**Opportunity for Buyers**\nLong-term forward contracts signed directly with estates or cooperatives provide price certainty and supply security. Nationwide International Exports facilitates multi-season contracts with our verified grower network across all 12 Kenyan tea regions.`,
    category: "Tea",
    date: "March 10, 2026",
    readTime: "7 min read",
    image: TEA_IMG,
    featured: true,
    createdAt: "2026-03-10T08:00:00Z",
  },
  {
    id: "s3",
    title: "How the AfCFTA is Reshaping Agricultural Trade for African Exporters",
    excerpt: "The African Continental Free Trade Area opens a $3.4 trillion market for agricultural producers. For Kenyan coffee and tea exporters, this means reduced tariffs, simplified transit procedures, and new intra-African trade corridors.",
    content: `The AfCFTA — effective since January 2021 and now covering 54 countries — is the world's largest free trade area by participating nations. For agricultural exporters in Kenya, the ramifications are profound and only beginning to materialise.\n\n**Tariff Reductions**\nUnder Phase I commitments, 90% of tariff lines are being liberalised over a 5-year schedule. For coffee and tea (HS chapters 09 and 21), this means intra-African tariffs falling from an average 14.3% to near-zero by 2028. Exporters reaching Ethiopia, Egypt, South Africa, and Nigeria now face a fundamentally different cost structure.\n\n**Rules of Origin**\nTo claim AfCFTA preferential rates, goods must meet the Rules of Origin criteria — typically 30–35% domestic value addition. Most Kenyan processed teas (CTC, green, instant) and roasted coffees already meet this threshold. Green/raw exports require a processing step in-country to qualify.\n\n**The Intra-African Coffee Opportunity**\nIntra-African coffee consumption is growing at 4.2% annually — faster than any other region. Urban middle classes in Lagos, Nairobi, Accra, and Johannesburg are driving specialty coffee culture. Kenyan AA and specialty coffees are well-positioned for this premium urban demand.\n\n**Logistics Simplification**\nThe AfCFTA's Trade Facilitation Protocol aims to reduce border crossing times from an average 4.6 days to under 24 hours by 2028. The Northern Corridor (Mombasa–Nairobi–Kampala–Kigali) is a priority corridor and should see paperwork harmonisation in 2026–2027.\n\n**Action Steps for Exporters**\nRegister with the AfCFTA Secretariat's preferential tariff portal, obtain your Certificate of Origin from Kenya Revenue Authority, and review your product classification against the Schedules of Concessions for your target markets.`,
    category: "Trade Policy",
    date: "March 5, 2026",
    readTime: "6 min read",
    image: HERO_IMG,
    featured: false,
    createdAt: "2026-03-05T08:00:00Z",
  },
  {
    id: "s4",
    title: "Farm-to-Cup Traceability: Why Buyers Are Demanding It",
    excerpt: "Traceability has moved from a marketing trend to a buyer requirement. European importers especially require lot-level documentation, GPS coordinates, and third-party audits. Here's how Kenyan farmers can comply.",
    content: `In 2024, the EU Deforestation Regulation (EUDR) came into force, requiring companies placing coffee, cocoa, and other commodities on the EU market to prove their supply chain is deforestation-free with GPS polygon data. This regulation has accelerated a pre-existing trend: buyers want to know exactly where their product comes from.\n\n**The Traceability Pyramid**\nAt the base, country-of-origin (Kenya) certification has existed for decades. The middle tier — regional/estate designation — is now table stakes for specialty buyers. The apex — lot-level, GPS-verified, farmer-linked traceability — is where the market is heading.\n\n**GPS Farm Mapping**\nKTDA began its farm GPS polygon mapping programme in 2022. By 2026, over 380,000 smallholder farms have been mapped. Each GPS polygon links to a farmer registration number, cooperative membership, and certification status. Buyers can verify this data independently through the KTDA Farmer Portal.\n\n**Digital Passports**\nSeveral Kenyan cooperatives now issue digital lot passports via QR codes on bags. Scanning the code reveals the harvest date, washing station, drying duration, cupping score, and farmer group. International buyers report 18–22% higher conversion rates when products carry digital passport links.\n\n**Certification Pathways**\nFor EU access, third-party verification from auditors like Control Union or SCS Global is recommended. Rainforest Alliance certification combines sustainability standards with traceability requirements. UTZ/SAN certification is widely accepted by German and Dutch roaster-importers.\n\n**How Nationwide Supports Traceability**\nWe provide GPS-verified sourcing reports, cooperative audit documentation, and EUDR-compliant due diligence statements for all shipments originating from our network. Contact our compliance team for a sample documentation package.`,
    category: "Coffee",
    date: "February 28, 2026",
    readTime: "4 min read",
    image: FARM_IMG,
    featured: false,
    createdAt: "2026-02-28T08:00:00Z",
  },
  {
    id: "s5",
    title: "Incoterms Explained: FOB, CIF, DDP — What Every Exporter Must Know",
    excerpt: "Choosing the wrong Incoterm can cost your business thousands of dollars in unexpected fees. This guide breaks down the most common terms used in coffee and tea export contracts.",
    content: `Incoterms (International Commercial Terms) define who bears costs and risks in an international shipment. The wrong choice can create unexpected six-figure liabilities. Here's a plain-English breakdown of the terms most relevant to coffee and tea exports.\n\n**FOB — Free on Board**\nThe seller delivers goods onto the vessel at the named port of shipment. Risk transfers when goods cross the ship's rail. FOB Mombasa is the most common term for Kenyan exports.\n- *Buyer's responsibility from:* The moment goods are on the vessel\n- *Common for:* Bulk shipments, experienced importers with their own freight relationships\n\n**CIF — Cost, Insurance, Freight**\nThe seller pays freight and insurance to the named destination port. Risk, however, still transfers at origin when goods are loaded.\n- *Buyer's responsibility from:* Origin loading point (though seller pays freight/insurance)\n- *Watch out:* Insurance minimums under CIF are only 110% of cargo value — often inadequate. Buyers should top up independently.\n\n**DDP — Delivered Duty Paid**\nThe seller delivers to the buyer's premises with all duties and taxes paid. Maximum risk and cost for the seller; maximum convenience for the buyer.\n- *Common for:* Small specialty buyers, retail-ready products, new trading relationships\n- *Watch out:* Customs classification errors can create significant unexpected costs for the seller.\n\n**DAP — Delivered at Place**\nSimilar to DDP but duties are the buyer's responsibility. A balanced compromise gaining popularity in specialty coffee.\n\n**Practical Recommendation**\nFor experienced importers: use FOB and manage your own freight. For new buyers or retail importers: negotiate DDP or DAP with an experienced exporter like Nationwide International Exports who can absorb the logistics complexity. Always document the specific named port or place in your contract — vague Incoterms are a frequent source of dispute.`,
    category: "Export Guide",
    date: "February 20, 2026",
    readTime: "8 min read",
    image: HERO_IMG,
    featured: false,
    createdAt: "2026-02-20T08:00:00Z",
  },
  {
    id: "s6",
    title: "Specialty Coffee Auctions: How Buyers Can Win Without Overbidding",
    excerpt: "Live auction environments require strategy, market knowledge, and quick decision-making. This guide walks you through how to research lots, set bid ceilings, and understand auction psychology.",
    content: `Participating in a live coffee auction for the first time can be disorienting. The Mombasa auction — the world's second largest after New York — moves fast, with hundreds of lots offered across morning and afternoon sessions. Here's how to compete intelligently.\n\n**Pre-Auction Preparation**\n1. **Study the catalogue**: The auction catalogue is published 48 hours before the session. Review cupping scores, mill reports, and any certification flags.\n2. **Set absolute ceilings**: Before the session, determine your maximum bid per lot based on your cost model. Write it down. Auction psychology will tempt you to exceed it.\n3. **Identify 5–8 target lots**: Spread your interest across multiple lots. If your top choice goes too high, you're not scrambling.\n\n**Reading the Room**\nCommercial lots (BOP, BOPF) tend to sell on momentum — once bidding slows, the lot closes fast. Specialty lots (AA, PB) attract deliberate, patient bidders. The auctioneer's cadence changes between these modes; learn to read it.\n\n**The Psychology of Reserve Prices**\nLots at or near reserve often have a "last chance" price signal that experienced buyers exploit. If you see bidding stall just above reserve, a single confident increment often closes the lot before competition resumes.\n\n**Online Auction Strategy**\nThe Nationwide digital auction platform displays live bid depth — the number of active bidders per lot. A depth of 1–2 with time remaining is your buying signal. A depth of 5+ means the lot will likely exceed fair value; be disciplined.\n\n**Post-Auction**\nIf you win lots, settlement typically occurs within 48 hours. Ensure your letter of credit or forward payment facility is confirmed before bidding. Failed settlements result in suspension from future auctions.\n\n**Building Relationships**\nThe best lots rarely appear at open auction. Developing direct relationships with exporters and cooperative managers gives you access to pre-auction offer lists at negotiated prices — often 10–15% below eventual auction price.`,
    category: "Auctions",
    date: "February 15, 2026",
    readTime: "5 min read",
    image: FARM_IMG,
    featured: false,
    createdAt: "2026-02-15T08:00:00Z",
  },
];

const STATIC_GUIDES = [
  {
    id: "g1",
    title: "Kenya Coffee Export Compliance Checklist",
    desc: "Everything you need to export Kenyan coffee legally — all the licenses, certificates, and documentation in one checklist.",
    content: "Full compliance checklist covering Coffee Board of Kenya export permits, ICO certificates, phytosanitary clearance, and shipping documentation.",
    pages: "12 pages",
    format: "PDF",
    category: "Coffee",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "g2",
    title: "KEBS & Phytosanitary Certificate Guide",
    desc: "Step-by-step guide to obtaining Kenya Bureau of Standards and phytosanitary clearance for tea and coffee shipments.",
    content: "Detailed walkthrough of the KEBS inspection process, application forms, timelines, and common rejection reasons.",
    pages: "8 pages",
    format: "PDF",
    category: "Compliance",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "g3",
    title: "EU Market Access Guide for Coffee & Tea",
    desc: "Regulatory requirements, residue limits, packaging standards, and import procedures for exporting to the European Union.",
    content: "Comprehensive guide covering EU food safety regulations, EUDR deforestation due diligence requirements, and labelling standards.",
    pages: "16 pages",
    format: "PDF",
    category: "Market Access",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "g4",
    title: "Understanding Coffee Cupping Scores",
    desc: "A buyer's guide to the SCA cupping protocol — how coffee is scored and what the numbers mean for pricing and quality.",
    content: "The SCA 100-point scale explained: fragrance, aroma, flavor, aftertaste, acidity, body, balance, uniformity, clean cup, and sweetness.",
    pages: "6 pages",
    format: "PDF",
    category: "Coffee",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "g5",
    title: "Tea Grading Glossary: From BOP to FTGFOP1",
    desc: "The complete reference guide for tea grading terminology used in Kenyan, Indian, and Sri Lankan export markets.",
    content: "Full glossary of Orthodox and CTC tea grades with definitions, screen sizes, and typical quality characteristics.",
    pages: "10 pages",
    format: "PDF",
    category: "Tea",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "g6",
    title: "HS Codes for Agricultural Exports: 2026 Update",
    desc: "Updated Harmonized System codes for coffee (Chapter 09) and tea, covering all processing states and product types.",
    content: "Complete HS code reference for coffee (0901-0902) and tea (0902), including tariff notes and classification guidance.",
    pages: "4 pages",
    format: "PDF",
    category: "Compliance",
    fileUrl: "",
    createdAt: "2026-01-01T00:00:00Z",
  },
];

type Post  = typeof STATIC_POSTS[number]  & { [k: string]: any };
type Guide = typeof STATIC_GUIDES[number] & { [k: string]: any };

const categories = ["All", "Coffee", "Tea", "Trade Policy", "Export Guide", "Auctions"];
const categoryColors: Record<string, string> = {
  Coffee: "#8B5523", Tea: "#0B3D28", "Trade Policy": "#1565C0",
  "Export Guide": "#C8920A", Auctions: "#7B1FA2", Compliance: "#455A64", "Market Access": "#2E7D32",
};

// ── Blog Post Modal ───────────────────────────────────────────────────────────
function BlogModal({ post, onClose }: { post: Post; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto p-0 sm:p-4 sm:pt-8"
      style={{ background: "rgba(8,31,22,0.82)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-3xl bg-white sm:rounded-2xl overflow-hidden mb-0 sm:mb-8 min-h-screen sm:min-h-0"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.35)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-white/90 hover:bg-white transition-colors"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        >
          <X className="w-4 h-4 text-[#1A1108]" />
        </button>

        {/* Hero image */}
        {post.image && (
          <div className="aspect-[16/7] overflow-hidden relative">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,31,22,0.6), transparent)" }} />
            <div className="absolute bottom-4 left-5">
              <span className="px-3 py-1 rounded-full text-white font-bold" style={{ fontSize: "0.68rem", background: categoryColors[post.category] || "#0B3D28" }}>
                {post.category}
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-5 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-4 h-4 text-[#7D6B58]" />
            <span className="text-[#7D6B58]" style={{ fontSize: "0.82rem" }}>{post.date} · {post.readTime}</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 4vw, 1.6rem)", fontWeight: 700, color: "#1A1108", lineHeight: 1.25, marginBottom: "1.25rem" }}>
            {post.title}
          </h1>
          <div className="prose max-w-none text-[#4A3828]" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
            {post.content
              ? post.content.split("\n\n").map((para: string, i: number) => {
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return <h3 key={i} className="font-bold text-[#1A1108] mt-6 mb-2" style={{ fontSize: "1.05rem" }}>{para.replace(/\*\*/g, "")}</h3>;
                  }
                  if (para.startsWith("- ") || para.includes("\n- ")) {
                    const items = para.split("\n").filter(l => l.startsWith("- "));
                    return (
                      <ul key={i} className="list-disc pl-5 space-y-1 my-3">
                        {items.map((item, j) => (
                          <li key={j} dangerouslySetInnerHTML={{ __html: item.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i} className="mb-4" dangerouslySetInnerHTML={{
                      __html: para.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>")
                    }} />
                  );
                })
              : <p>{post.excerpt}</p>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Guide Detail Modal ────────────────────────────────────────────────────────
function GuideModal({ guide, onClose }: { guide: Guide; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto p-0 sm:p-4"
      style={{ background: "rgba(8,31,22,0.82)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-2xl bg-white sm:rounded-2xl overflow-hidden min-h-screen sm:min-h-0"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.35)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-white/90 hover:bg-white transition-colors"
          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        >
          <X className="w-4 h-4 text-[#1A1108]" />
        </button>
        <div className="p-5 sm:p-8">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(11,61,40,0.08)" }}>
            <FileText className="w-7 h-7 text-[#0B3D28]" />
          </div>
          <span className="px-2.5 py-1 rounded-full font-bold inline-block mb-4" style={{ fontSize: "0.68rem", background: `${categoryColors[guide.category] || "#0B3D28"}18`, color: categoryColors[guide.category] || "#0B3D28" }}>
            {guide.category}
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.2rem, 4vw, 1.4rem)", fontWeight: 700, color: "#1A1108", lineHeight: 1.25, marginBottom: "0.75rem" }}>
            {guide.title}
          </h2>
          <p className="text-[#7D6B58] mb-5" style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>{guide.desc}</p>

          {guide.content && (
            <div className="rounded-xl p-5 mb-5" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.12)" }}>
              <p className="text-[#4A3828]" style={{ fontSize: "0.9rem", lineHeight: 1.8 }}>{guide.content}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-5" style={{ borderTop: "1px solid rgba(139,85,35,0.1)" }}>
            <span className="text-[#7D6B58]" style={{ fontSize: "0.8rem" }}>{guide.pages} · {guide.format}</span>
            {guide.fileUrl ? (
              <a
                href={guide.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-white px-5 py-2.5 rounded-xl transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.875rem" }}
              >
                <Download className="w-4 h-4" /> Download Guide
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            ) : (
              <span className="text-[#7D6B58] italic" style={{ fontSize: "0.8rem" }}>
                Contact us to request this guide
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSection, setActiveSection]   = useState<"blog" | "guides">("blog");
  const [selectedPost, setSelectedPost]     = useState<Post | null>(null);
  const [selectedGuide, setSelectedGuide]   = useState<Guide | null>(null);
  const [dynamicPosts, setDynamicPosts]     = useState<Post[]>([]);
  const [dynamicGuides, setDynamicGuides]   = useState<Guide[]>([]);

  useEffect(() => {
    fetch(`${API}/blog`, { headers: HEADERS })
      .then(r => r.json())
      .then(d => { if (d.posts) setDynamicPosts(d.posts); })
      .catch(err => console.error("Failed to fetch dynamic blog posts:", err));

    fetch(`${API}/guides`, { headers: HEADERS })
      .then(r => r.json())
      .then(d => { if (d.guides) setDynamicGuides(d.guides); })
      .catch(err => console.error("Failed to fetch dynamic guides:", err));
  }, []);

  const allPosts  = [...dynamicPosts, ...STATIC_POSTS] as Post[];
  const allGuides = [...dynamicGuides, ...STATIC_GUIDES] as Guide[];

  const filteredPosts  = activeCategory === "All" ? allPosts  : allPosts.filter(p  => p.category === activeCategory);
  const filteredGuides = activeCategory === "All" ? allGuides : allGuides.filter(g  => g.category === activeCategory);

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* Modals */}
      {selectedPost  && <BlogModal  post={selectedPost}   onClose={() => setSelectedPost(null)}  />}
      {selectedGuide && <GuideModal guide={selectedGuide} onClose={() => setSelectedGuide(null)} />}

      {/* ── HERO ── */}
      <section className="relative min-h-[42vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Resources" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.93) 0%, rgba(11,61,40,0.78) 100%)" }} />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}>
              <span className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.68rem", fontWeight: 700 }}>Knowledge Hub</span>
            </div>
            <h1 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Resources &{" "}
              <span style={{ color: "#C8920A" }}>Export Guides</span>
            </h1>
            <p className="text-white/65" style={{ fontSize: "1.05rem", lineHeight: 1.75 }}>
              Expert articles, market insights, compliance guides, and educational content for farmers, buyers, and exporters in the global agri-trade industry.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION TABS ── */}
      <div className="sticky top-16 z-40" style={{ background: "#0B3D28", borderBottom: "2px solid #C8920A" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center">
            {([{ key: "blog", label: "📰 Blog & Insights", icon: BookOpen }, { key: "guides", label: "📋 Export Guides", icon: FileText }] as const).map((s) => (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className="flex items-center gap-2 px-6 py-4 font-semibold transition-all relative"
                style={{ fontSize: "0.875rem", color: activeSection === s.key ? "#C8920A" : "rgba(255,255,255,0.6)" }}
              >
                {s.label}
                {activeSection === s.key && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8920A]" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── FILTER BAR ── */}
      <div className="py-5 px-4 sm:px-6" style={{ background: "#F8F4EE", borderBottom: "1px solid rgba(139,85,35,0.1)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-[#7D6B58]" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full font-semibold transition-all"
                style={{
                  fontSize: "0.8rem",
                  background: activeCategory === cat ? "#0B3D28" : "white",
                  color: activeCategory === cat ? "white" : "#7D6B58",
                  border: activeCategory === cat ? "1px solid #0B3D28" : "1px solid rgba(139,85,35,0.15)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── BLOG SECTION ── */}
      {activeSection === "blog" && (
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">

            {/* Featured Posts */}
            {activeCategory === "All" && (
              <>
                <p className="text-[#C8920A] uppercase tracking-widest mb-6" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Featured Articles</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
                  {filteredPosts.filter((p) => p.featured).map((post) => (
                    <div
                      key={post.id}
                      className="group rounded-2xl overflow-hidden bg-white hover:-translate-y-1 transition-all cursor-pointer"
                      style={{ boxShadow: "0 4px 20px rgba(26,17,8,0.09)", border: "1px solid rgba(139,85,35,0.1)" }}
                      onClick={() => setSelectedPost(post)}
                    >
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,31,22,0.5), transparent)" }} />
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 rounded-full text-white font-bold" style={{ fontSize: "0.68rem", background: categoryColors[post.category] || "#0B3D28" }}>
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Clock className="w-3.5 h-3.5 text-[#7D6B58]" />
                          <span className="text-[#7D6B58]" style={{ fontSize: "0.78rem" }}>{post.date} · {post.readTime}</span>
                        </div>
                        <h3 className="font-bold text-[#1A1108] mb-2 group-hover:text-[#0B3D28] transition-colors" style={{ fontSize: "1.1rem", lineHeight: 1.3 }}>{post.title}</h3>
                        <p className="text-[#7D6B58]" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
                          {post.excerpt.substring(0, 120)}...
                        </p>
                        <div className="flex items-center gap-1 mt-4 text-[#0B3D28] font-semibold" style={{ fontSize: "0.85rem" }}>
                          Read More <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* All Posts grid */}
            <p className="text-[#C8920A] uppercase tracking-widest mb-6" style={{ fontSize: "0.7rem", fontWeight: 700 }}>
              {activeCategory === "All" ? "Latest Articles" : `${activeCategory} Articles`}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="group rounded-2xl overflow-hidden bg-white hover:-translate-y-1 transition-all cursor-pointer"
                  style={{ boxShadow: "0 2px 10px rgba(26,17,8,0.07)", border: "1px solid rgba(139,85,35,0.1)" }}
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img src={post.image || FARM_IMG} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-white font-bold" style={{ fontSize: "0.62rem", background: categoryColors[post.category] || "#0B3D28" }}>
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-3 h-3 text-[#7D6B58]" />
                      <span className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>{post.date} · {post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-[#1A1108] mb-2 group-hover:text-[#0B3D28] transition-colors" style={{ fontSize: "0.95rem", lineHeight: 1.3 }}>{post.title}</h3>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.82rem", lineHeight: 1.5 }}>
                      {post.excerpt.substring(0, 90)}...
                    </p>
                    <div className="flex items-center gap-1 mt-3 text-[#0B3D28] font-semibold" style={{ fontSize: "0.8rem" }}>
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GUIDES SECTION ── */}
      {activeSection === "guides" && (
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Free Downloads</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#1A1108" }}>
                Export Guides & Reference Documents
              </h2>
              <p className="text-[#7D6B58] mt-2" style={{ fontSize: "0.95rem" }}>
                Practical guides written by our trade and compliance team — free for all platform members.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="bg-white rounded-2xl p-6 group hover:-translate-y-1 transition-all cursor-pointer"
                  style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.06)", border: "1px solid rgba(139,85,35,0.1)" }}
                  onClick={() => setSelectedGuide(guide)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(11,61,40,0.08)" }}>
                      <FileText className="w-6 h-6 text-[#0B3D28]" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full font-bold" style={{ fontSize: "0.62rem", background: `${categoryColors[guide.category] || "#0B3D28"}15`, color: categoryColors[guide.category] || "#0B3D28" }}>
                      {guide.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#1A1108] mb-2 group-hover:text-[#0B3D28] transition-colors" style={{ fontSize: "0.95rem", lineHeight: 1.3 }}>{guide.title}</h3>
                  <p className="text-[#7D6B58] mb-4" style={{ fontSize: "0.82rem", lineHeight: 1.6 }}>{guide.desc}</p>
                  <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}>
                    <span className="text-[#7D6B58]" style={{ fontSize: "0.75rem" }}>{guide.pages} · {guide.format}</span>
                    <button className="flex items-center gap-1.5 font-semibold text-[#0B3D28] hover:text-[#C8920A] transition-colors" style={{ fontSize: "0.82rem" }}>
                      <Download className="w-3.5 h-3.5" /> {guide.fileUrl ? "Download" : "View Guide"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── NEWSLETTER CTA ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "linear-gradient(135deg, #081F16, #0B3D28)" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Stay Informed</p>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>
            Get Market Insights Weekly
          </h2>
          <p className="text-white/60 mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.75 }}>
            Join 5,000+ traders receiving weekly price alerts, market analysis, and export compliance updates directly in their inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl outline-none text-[#1A1108]"
              style={{ border: "none", fontSize: "0.9rem" }}
            />
            <button
              className="px-6 py-3 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.9rem", whiteSpace: "nowrap" }}
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-white/30 mt-3" style={{ fontSize: "0.72rem" }}>No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}