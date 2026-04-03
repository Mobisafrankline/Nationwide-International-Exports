import { Link } from "react-router";
import {
  FileText,
  Ship,
  CalculatorIcon,
  CheckCircle,
  ArrowRight,
  Package,
  Globe,
  Clock,
  Shield,
  Truck,
  BarChart3,
  ChevronRight,
} from "lucide-react";

const SHIP_IMG = "https://images.unsplash.com/photo-1760566050127-d8c22131df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJnbyUyMHNoaXBwaW5nJTIwcG9ydCUyMGNvbnRhaW5lcnMlMjBnbG9iYWwlMjB0cmFkZXxlbnwxfHx8fDE3NzQ0NTQyODl8MA&ixlib=rb-4.1.0&q=80&w=1080";
const DOCS_IMG = "https://images.unsplash.com/photo-1621862681400-a2a7321dc1c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBvcnQlMjBkb2N1bWVudGF0aW9uJTIwY3VzdG9tcyUyMHBhcGVyd29yayUyMHRyYWRlfGVufDF8fHx8MTc3NDQ1NDI5M3ww&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: FileText,
    title: "Export Documentation",
    desc: "We handle all mandatory export paperwork: phytosanitary certificates, certificate of origin, commercial invoices, packing lists, and bill of lading.",
    features: ["Phytosanitary Certificate", "Certificate of Origin (CO)", "Commercial Invoice", "Bill of Lading", "Packing List", "Insurance Certificate"],
    color: "#0B3D28",
  },
  {
    icon: Ship,
    title: "Freight & Logistics",
    desc: "End-to-end freight management by sea, air, or road. We partner with certified freight forwarders and offer competitive rates for FCL and LCL shipments.",
    features: ["FCL & LCL Sea Freight", "Air Freight (Express)", "Road Freight (East Africa)", "Real-Time Tracking", "Port Handling", "Insurance Coverage"],
    color: "#8B5523",
  },
  {
    icon: CalculatorIcon,
    title: "Cost Estimation",
    desc: "Get instant cost breakdowns for any lot — including freight, customs duties, insurance, and landed costs in your destination country.",
    features: ["Instant Rate Calculator", "Duty & Tax Estimation", "Insurance Quotation", "Currency Conversion", "Incoterms Comparison", "Custom Quote Requests"],
    color: "#C8920A",
  },
  {
    icon: Package,
    title: "Packaging & Quality",
    desc: "We ensure all exports meet international packaging standards: grain pro bags, jute sacks, sealed containers, and moisture-controlled packaging.",
    features: ["Grain Pro Liner Bags", "Export-Grade Jute Sacks", "Vacuum Packaging", "Moisture Monitoring", "ISO Packaging Standards", "Custom Branding Options"],
    color: "#1565C0",
  },
  {
    icon: Shield,
    title: "Customs Clearance",
    desc: "Licensed customs agents at all major Kenyan ports — Mombasa, Nairobi ICD, and Jomo Kenyatta Airport — ensuring fast, compliant clearance.",
    features: ["Mombasa Port Clearance", "Nairobi ICD Support", "JKIA Air Cargo", "HS Code Classification", "KRA Compliance", "Duty Drawback Processing"],
    color: "#7B1FA2",
  },
  {
    icon: Globe,
    title: "Market Access Consulting",
    desc: "Expert guidance on entering new export markets — regulatory requirements, tariff preferences, phytosanitary standards, and buyer networks.",
    features: ["EU Market Access", "US Import Regulations", "Asia-Pacific Standards", "EAC/AfCFTA Trade", "AGOA Benefits", "Trade Finance Advisory"],
    color: "#E65100",
  },
];

const process = [
  { num: "01", title: "Get a Quote", desc: "Fill in your product details, quantity, and destination. Receive a detailed cost breakdown within 24 hours." },
  { num: "02", title: "Document Preparation", desc: "Our team prepares all required export documents in compliance with destination country regulations." },
  { num: "03", title: "Customs & Compliance", desc: "We handle all customs inspections, certifications, and regulatory clearances at origin and destination." },
  { num: "04", title: "Freight Booking", desc: "We book and confirm freight — FCL, LCL, or air — based on your timeline and budget." },
  { num: "05", title: "Shipment & Tracking", desc: "Real-time tracking from our platform. Full visibility from farm gate to destination port." },
  { num: "06", title: "Delivery & Confirmation", desc: "Delivery confirmation, proof of delivery, and post-shipment support for any issues." },
];

const destinations = [
  { country: "Germany", flag: "🇩🇪", route: "Mombasa → Hamburg", time: "21–28 days" },
  { country: "United Kingdom", flag: "🇬🇧", route: "Mombasa → Felixstowe", time: "19–24 days" },
  { country: "United States", flag: "🇺🇸", route: "Mombasa → New York/LA", time: "28–35 days" },
  { country: "Japan", flag: "🇯🇵", route: "Mombasa → Yokohama", time: "22–28 days" },
  { country: "Netherlands", flag: "🇳🇱", route: "Mombasa → Rotterdam", time: "21–27 days" },
  { country: "Australia", flag: "🇦🇺", route: "Mombasa → Melbourne", time: "18–24 days" },
];

export function ExportServicesPage() {
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={SHIP_IMG} alt="Cargo shipping" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.93) 0%, rgba(11,61,40,0.78) 100%)" }} />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}>
              <span className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.68rem", fontWeight: 700 }}>Export Services</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Seamless Export,<br />
              <span style={{ color: "#C8920A" }}>From Kenya to the World</span>
            </h1>
            <p className="text-white/65 mb-8" style={{ fontSize: "1.05rem", lineHeight: 1.8 }}>
              Full-service export solutions — documentation, freight, customs clearance, and real-time tracking — so you can focus on growing your business, not the paperwork.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/auth" className="px-7 py-3.5 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem" }}>
                Get Export Quote
              </Link>
              <Link to="/exporter-hub" className="px-7 py-3.5 rounded-xl font-semibold text-white transition-all hover:bg-white/15 flex items-center gap-2" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "0.95rem" }}>
                Exporter Hub <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK STATS ── */}
      <section style={{ background: "#0B3D28", borderBottom: "2px solid rgba(200,146,10,0.25)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { val: "45+", label: "Export Destinations", icon: Globe },
              { val: "24h", label: "Documentation Turnaround", icon: Clock },
              { val: "$12M+", label: "Trade Volume Facilitated", icon: BarChart3 },
              { val: "98%", label: "On-Time Delivery Rate", icon: Truck },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(200,146,10,0.15)" }}>
                  <s.icon className="w-4.5 h-4.5 text-[#C8920A]" />
                </div>
                <div>
                  <p className="text-white font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>{s.val}</p>
                  <p className="text-white/50" style={{ fontSize: "0.7rem" }}>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>What We Offer</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108" }}>
              Complete Export Services
            </h2>
            <p className="text-[#7D6B58] mt-3 max-w-lg mx-auto" style={{ fontSize: "0.95rem" }}>
              From a single document to full logistics management — we handle every stage of the export journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div key={svc.title} className="bg-white rounded-2xl p-6 group hover:-translate-y-1 transition-all" style={{ boxShadow: "0 2px 12px rgba(26,17,8,0.06)", border: "1px solid rgba(139,85,35,0.1)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${svc.color}15` }}>
                  <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                </div>
                <h3 className="font-bold text-[#1A1108] mb-2" style={{ fontSize: "1.05rem" }}>{svc.title}</h3>
                <p className="text-[#7D6B58] mb-4" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{svc.desc}</p>
                <ul className="space-y-1.5">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[#1A1108]" style={{ fontSize: "0.8rem" }}>
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: svc.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>How It Works</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108" }}>
              Our Export Process
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((step) => (
              <div key={step.num} className="rounded-2xl p-6" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white font-black" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.95rem" }}>
                  {step.num}
                </div>
                <h3 className="font-bold text-[#1A1108] mb-2" style={{ fontSize: "1rem" }}>{step.title}</h3>
                <p className="text-[#7D6B58]" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Shipping Routes</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
                Shipping from Kenya to 45+ Destinations
              </h2>
              <p className="text-[#7D6B58] mt-4 mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                Our established shipping lanes cover all major import markets. We operate primarily through the Port of Mombasa — East Africa's largest container terminal.
              </p>
              <div className="space-y-3">
                {destinations.map((d) => (
                  <div key={d.country} className="flex items-center justify-between p-4 rounded-xl bg-white" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 1px 4px rgba(26,17,8,0.04)" }}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{d.flag}</span>
                      <div>
                        <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.9rem" }}>{d.country}</p>
                        <p className="text-[#7D6B58]" style={{ fontSize: "0.75rem" }}>{d.route}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[#C8920A]" style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                        <Clock className="w-3.5 h-3.5" /> {d.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden" style={{ boxShadow: "0 24px 64px rgba(11,61,40,0.18)" }}>
                <img src={DOCS_IMG} alt="Export documentation" className="w-full h-96 object-cover" />
                <div className="absolute inset-0 rounded-3xl" style={{ background: "linear-gradient(to top, rgba(11,61,40,0.4), transparent 60%)" }} />
              </div>
              <div className="absolute -bottom-5 -left-5 rounded-2xl p-4 bg-white" style={{ boxShadow: "0 8px 32px rgba(26,17,8,0.15)", border: "1px solid rgba(139,85,35,0.1)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(11,61,40,0.1)" }}>
                    <Ship className="w-5 h-5 text-[#0B3D28]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1108]" style={{ fontSize: "0.95rem" }}>Mombasa Port</p>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>Primary Export Hub 🇰🇪</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "linear-gradient(135deg, #081F16, #0B3D28)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Get Started</p>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>
            Ready to Export?
          </h2>
          <p className="text-white/60 mb-10 max-w-lg mx-auto" style={{ fontSize: "0.95rem", lineHeight: 1.75 }}>
            Open an exporter account and access our full suite of documentation, freight, and compliance tools — all in one dashboard.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/auth" className="px-8 py-4 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem" }}>
              Open Exporter Account
            </Link>
            <Link to="/exporter-hub" className="px-8 py-4 rounded-xl font-semibold text-white flex items-center gap-2 transition-all hover:bg-white/10" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "0.95rem" }}>
              View Exporter Hub <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
