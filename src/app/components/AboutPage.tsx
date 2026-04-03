import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle,
  Globe,
  Award,
  Target,
  Heart,
  Zap,
  Shield,
  TrendingUp,
  Plane,
  Linkedin,
  Twitter,
  Mail,
  Phone,
} from "lucide-react";

import about_hero from "../../assets/Nationwide.png";

const ABOUT_HERO = "https://images.unsplash.com/photo-1637219414502-84a5311284bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLZW55YSUyMGNvZmZlZSUyMGZhcm0lMjBhZXJpYWwlMjBncmVlbiUyMG1vdW50YWluc3xlbnwxfHx8fDE3NzQ0NTQyODh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const TEAM_IMG   = about_hero;
const TECH_IMG   = "https://images.unsplash.com/photo-1768602182173-154eeedeed05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3klMjBkaWdpdGFsJTIwZmFybWluZyUyMGlubm92YXRpb258ZW58MXx8fHwxNzc0NDU0Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080";

// ── Real team ─────────────────────────────────────────────────────────────────
const team = [
  {
    name: "Stanley Kamau",
    role: "Chief Executive Officer",
    tag: "CEO",
    origin: "Nairobi, Kenya 🇰🇪",
    bio: "Visionary leader driving Kenya's agricultural exports into global specialty markets with a focus on the United States.",
    initials: "SK",
    color: "#0B3D28",
    social: {
      linkedin: "stanley-kamau",
      twitter: "@StanleyKamauKE",
      email: "stanley@nationwideexports.co.ke",
      phone: "+254 700 000 001",
    },
  },
  {
    name: "Gerald Njoroge",
    role: "Chief Operating Officer",
    tag: "COO",
    origin: "Nairobi, Kenya 🇰🇪",
    bio: "Oversees end-to-end trade operations, ensuring every shipment from Kenyan farms reaches international buyers on time.",
    initials: "GN",
    color: "#1A5C47",
    social: {
      linkedin: "gerald-njoroge",
      twitter: "@GeraldNjorogeKE",
      email: "gerald@nationwideexports.co.ke",
      phone: "+254 700 000 002",
    },
  },
  {
    name: "Mary Njoroge",
    role: "Head of Human Resources",
    tag: "HR",
    origin: "Nairobi, Kenya 🇰🇪",
    bio: "Cultivates a people-first culture that attracts and retains the talent needed to grow Kenya's export ecosystem.",
    initials: "MN",
    color: "#8B5523",
    social: {
      linkedin: "mary-njoroge",
      twitter: "@MaryNjorogeKE",
      email: "mary@nationwideexports.co.ke",
      phone: "+254 700 000 003",
    },
  },
  {
    name: "Mobisa Franklin",
    role: "IT Officer & Digital Marketer",
    tag: "IT",
    origin: "Nairobi, Kenya 🇰🇪",
    bio: "Architects the platform's digital infrastructure and drives online outreach connecting Kenyan producers with USA buyers.",
    initials: "MF",
    color: "#C8920A",
    social: {
      linkedin: "mobisa-frankline",
      twitter: "@MobisaFrankline",
      email: "frankline@nationwideexports.co.ke",
      phone: "+254 700 000 004",
    },
  },
];

// ── Milestones (founded 2026) ─────────────────────────────────────────────────
const milestones = [
  {
    year: "Q1 2026",
    title: "Founded in Nairobi",
    desc: "Nationwide International Exports was established to bridge the gap between Kenya's world-class coffee & tea farmers and premium global markets, led by Stanley Kamau.",
  },
  {
    year: "Q2 2026",
    title: "First 50 Farmers Onboarded",
    desc: "Verified 50 smallholder and commercial farmers from Mt. Kenya, Nyeri, Meru, and Kericho — Kenya's top growing regions.",
  },
  {
    year: "Q3 2026",
    title: "Digital Marketplace Launched",
    desc: "Deployed the live auction engine and B2B marketplace, enabling real-time international bidding on Kenyan lots.",
  },
  {
    year: "Q4 2026",
    title: "First USA Export Shipment",
    desc: "Successfully completed the first direct export of Kenya AA coffee to specialty importers in New York, establishing our flagship USA trade corridor.",
  },
];

// ── Values ────────────────────────────────────────────────────────────────────
const values = [
  { icon: Shield,    title: "Transparency",    desc: "Fair pricing, open trade records, and full traceability from Kenyan farm to destination." },
  { icon: Heart,     title: "Farmer-First",    desc: "Kenyan producers receive fair compensation and direct access to global market intelligence." },
  { icon: Globe,     title: "Global Reach",    desc: "Connecting Kenya's finest crops with buyers in the USA and 45+ countries worldwide." },
  { icon: Zap,       title: "Innovation",      desc: "Live bidding, real-time analytics, and digital documentation built for modern agri-trade." },
  { icon: Target,    title: "Quality",         desc: "Every Kenyan lot is graded, certified, and verified against international quality benchmarks." },
  { icon: TrendingUp,title: "Shared Growth",   desc: "We grow when our Kenyan farmers and global exporter partners grow. Mutual success is our model." },
];

const certifications = [
  "Rainforest Alliance Certified",
  "Fair Trade Certified",
  "ISO 9001:2015",
  "Specialty Coffee Association",
  "Kenya Coffee Board Approved",
  "Kenya Tea Board Approved",
];

export function AboutPage() {
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={ABOUT_HERO} alt="Kenya coffee farm" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.93) 0%, rgba(11,61,40,0.8) 60%, rgba(8,31,22,0.65) 100%)" }} />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}>
              <span className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.68rem", fontWeight: 700 }}>Our Story</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Grown in Kenya,<br />
              <span style={{ color: "#C8920A" }}>Shipped to the World</span>
            </h1>
            <p className="text-white/65" style={{ fontSize: "1.05rem", lineHeight: 1.8 }}>
              Founded in 2026 and headquartered in Nairobi, Nationwide International Exports connects Kenya's finest coffee and tea growers directly with premium buyers across the USA and 45+ countries — eliminating middlemen and maximising farmer income.
            </p>

            {/* Quick flags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                { flag: "🇰🇪", label: "Kenya — Origin" },
                { flag: "🇺🇸", label: "USA — Primary Market" },
                { flag: "🌍", label: "45+ Countries" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <span className="text-lg">{item.flag}</span>
                  <span className="text-white/70 text-xs font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── KENYA → USA CORRIDOR ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "#0B3D28" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            {/* Kenya */}
            <div className="text-center">
              <div className="text-5xl mb-3">🇰🇪</div>
              <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Kenya</p>
              <p className="text-white/50 text-sm mt-1">Mt. Kenya · Nyeri · Meru · Kericho</p>
              <p className="text-white/40 text-xs mt-0.5">Coffee AA · Purple Tea · Black CTC</p>
            </div>
            {/* Arrow */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <div className="h-px w-20 md:w-36" style={{ background: "linear-gradient(90deg, rgba(200,146,10,0.3), #C8920A)" }} />
                <Plane className="w-6 h-6 text-[#C8920A]" />
                <div className="h-px w-20 md:w-36" style={{ background: "linear-gradient(90deg, #C8920A, rgba(200,146,10,0.3))" }} />
              </div>
              <p className="text-[#C8920A] text-xs uppercase tracking-widest font-bold">Direct Export</p>
            </div>
            {/* USA */}
            <div className="text-center">
              <div className="text-5xl mb-3">🇺🇸</div>
              <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>United States</p>
              <p className="text-white/50 text-sm mt-1">New York · Seattle · San Francisco</p>
              <p className="text-white/40 text-xs mt-0.5">Specialty importers · Roasters · Retailers</p>
            </div>
            {/* Plus */}
            <div className="hidden md:flex flex-col items-center gap-2 ml-8">
              <div className="text-3xl text-[#C8920A] font-bold">+</div>
            </div>
            {/* World */}
            <div className="text-center">
              <div className="text-5xl mb-3">🌍</div>
              <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>45+ Countries</p>
              <p className="text-white/50 text-sm mt-1">Europe · Middle East · Asia</p>
              <p className="text-white/40 text-xs mt-0.5">Growing international network</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Mission & Vision</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
                Putting Kenyan Farmers on the World Stage
              </h2>
              <p className="text-[#7D6B58] mt-4 mb-6" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                Our mission is to digitize Kenya's agricultural export supply chain — making it accessible, transparent, and profitable for every stakeholder, from the smallholder farmer in Nyeri to the specialty importer in New York.
              </p>
              <p className="text-[#7D6B58] mb-8" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                Kenya produces some of the world's most prized coffee and tea. We believe these exceptional crops deserve to be discovered, celebrated, and traded internationally with the same sophistication as commodities from any other top-tier origin.
              </p>
              <div className="space-y-3">
                {[
                  "Source 100% of our crops from verified Kenyan farms",
                  "Prioritise the US market as our primary export corridor",
                  "Eliminate unnecessary intermediaries in the export chain",
                  "Provide real-time market intelligence to farmers and buyers",
                  "Ensure fair, transparent pricing for all parties",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0B3D28] mt-0.5 shrink-0" />
                    <span className="text-[#1A1108]" style={{ fontSize: "0.9rem" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden" style={{ boxShadow: "0 24px 64px rgba(11,61,40,0.18)" }}>
                <img src={TEAM_IMG} alt="Our team" className="w-full h-72 sm:h-96 object-cover" />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 rounded-2xl p-4 sm:p-5 bg-white inline-flex sm:block" style={{ boxShadow: "0 8px 32px rgba(26,17,8,0.15)", border: "1px solid rgba(139,85,35,0.1)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(200,146,10,0.1)" }}>
                    <Award className="w-6 h-6 text-[#C8920A]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1108]" style={{ fontSize: "1rem" }}>Est. 2026</p>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>Nairobi, Kenya 🇰🇪</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "#0B3D28" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: "100%", label: "Kenya-Sourced Crops", icon: "🇰🇪" },
              { val: "#1", label: "Market: United States", icon: "🇺🇸" },
              { val: "45+", label: "Countries Served", icon: "🌍" },
              { val: "2026", label: "Year Founded", icon: "🚀" },
            ].map((s) => (
              <div key={s.label} className="text-center rounded-2xl py-8 px-4" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(200,146,10,0.15)" }}>
                <div className="text-3xl mb-3">{s.icon}</div>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 800, color: "#C8920A", lineHeight: 1 }}>{s.val}</p>
                <p className="text-white/50 mt-2" style={{ fontSize: "0.875rem" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Our Journey</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108" }}>
              Built in 2026 — Growing Fast
            </h2>
            <p className="text-[#7D6B58] mt-3 max-w-lg mx-auto" style={{ fontSize: "0.9rem", lineHeight: 1.7 }}>
              We launched with a clear purpose: bring Kenya's world-class agriculture to global buyers, starting with the United States.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block" style={{ background: "linear-gradient(to bottom, transparent, #C8920A, transparent)" }} />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 4px 16px rgba(26,17,8,0.07)", border: "1px solid rgba(139,85,35,0.1)" }}>
                      <h3 className="font-bold text-[#1A1108] mb-1" style={{ fontSize: "1.05rem" }}>{m.title}</h3>
                      <p className="text-[#7D6B58]" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{m.desc}</p>
                    </div>
                  </div>
                  <div className="w-20 h-16 rounded-full flex items-center justify-center shrink-0 z-10 px-2" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", boxShadow: "0 4px 16px rgba(200,146,10,0.35)" }}>
                    <span className="text-white font-bold text-center leading-tight" style={{ fontSize: "0.72rem" }}>{m.year}</span>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>What We Stand For</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108" }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl p-6 group hover:-translate-y-1 transition-transform" style={{ background: "#F8F4EE", border: "1px solid rgba(139,85,35,0.1)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(11,61,40,0.08)" }}>
                  <v.icon className="w-6 h-6 text-[#0B3D28]" />
                </div>
                <h3 className="font-bold text-[#1A1108] mb-2" style={{ fontSize: "1.05rem" }}>{v.title}</h3>
                <p className="text-[#7D6B58]" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-3xl overflow-hidden" style={{ boxShadow: "0 24px 64px rgba(11,61,40,0.15)" }}>
              <img src={TECH_IMG} alt="Agricultural technology" className="w-full h-80 object-cover" />
            </div>
            <div>
              <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Technology & Innovation</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108", lineHeight: 1.2 }}>
                Built for Modern Kenya-to-World Agricultural Trade
              </h2>
              <p className="text-[#7D6B58] mt-4 mb-6" style={{ fontSize: "0.95rem", lineHeight: 1.8 }}>
                Our platform combines real-time bidding infrastructure, AI-powered price analytics, and end-to-end export documentation — purpose-built for Kenya's coffee and tea export sector.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Live Auction Engine", "Real-Time Price Charts", "Digital Document Management", "Shipment Tracking", "Multi-Currency Support", "Role-Based Dashboards"].map((f) => (
                  <div key={f} className="flex items-center gap-2.5 p-3 rounded-xl bg-white" style={{ border: "1px solid rgba(139,85,35,0.1)" }}>
                    <CheckCircle className="w-4 h-4 text-[#0B3D28] shrink-0" />
                    <span className="text-[#1A1108] font-medium" style={{ fontSize: "0.875rem" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Leadership</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#1A1108" }}>
              Meet the Team
            </h2>
            <p className="text-[#7D6B58] mt-3 max-w-md mx-auto" style={{ fontSize: "0.95rem" }}>
              A Kenyan-led team united by a single purpose — transforming how Kenya's finest crops reach global buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform"
                style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 4px 20px rgba(26,17,8,0.08)", background: "#fff" }}
              >
                {/* Avatar block — initials, no photo */}
                <div className="relative h-36 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}cc)` }}>
                  {/* Decorative grid */}
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                  <div className="relative w-20 h-20 rounded-full flex items-center justify-center border-4 border-white/30" style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)" }}>
                    <span className="text-white font-bold" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem" }}>{member.initials}</span>
                  </div>
                  {/* Role badge */}
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider"
                    style={{ background: "rgba(255,255,255,0.2)", color: "#fff", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.3)" }}
                  >
                    {member.tag}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-[#1A1108] mb-0.5" style={{ fontSize: "1.05rem" }}>{member.name}</h3>
                  <p className="font-semibold mb-1" style={{ fontSize: "0.75rem", color: member.color }}>{member.role}</p>
                  <p className="text-[#7D6B58] mb-4" style={{ fontSize: "0.8rem", lineHeight: 1.6 }}>{member.bio}</p>
                  <p className="text-[#7D6B58] flex items-center gap-1 mb-4" style={{ fontSize: "0.72rem" }}>
                    📍 {member.origin}
                  </p>

                  {/* Social handles */}
                  <div className="space-y-2 pt-4" style={{ borderTop: "1px solid rgba(139,85,35,0.08)" }}>
                    <a
                      href={`https://linkedin.com/in/${member.social.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 group/link"
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(10,102,194,0.1)" }}>
                        <Linkedin className="w-3.5 h-3.5" style={{ color: "#0A66C2" }} />
                      </div>
                      <span className="text-[#7D6B58] group-hover/link:text-[#0A66C2] transition-colors truncate" style={{ fontSize: "0.72rem" }}>
                        {member.social.linkedin}
                      </span>
                    </a>
                    <a
                      href={`https://twitter.com/${member.social.twitter.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 group/link"
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(0,0,0,0.06)" }}>
                        <Twitter className="w-3.5 h-3.5 text-[#1A1108]" />
                      </div>
                      <span className="text-[#7D6B58] group-hover/link:text-[#1A1108] transition-colors truncate" style={{ fontSize: "0.72rem" }}>
                        {member.social.twitter}
                      </span>
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="flex items-center gap-2.5 group/link"
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(200,146,10,0.1)" }}>
                        <Mail className="w-3.5 h-3.5 text-[#C8920A]" />
                      </div>
                      <span className="text-[#7D6B58] group-hover/link:text-[#C8920A] transition-colors truncate" style={{ fontSize: "0.72rem" }}>
                        {member.social.email}
                      </span>
                    </a>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(11,61,40,0.08)" }}>
                        <Phone className="w-3.5 h-3.5 text-[#0B3D28]" />
                      </div>
                      <span className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>{member.social.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Standards & Compliance</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#1A1108" }}>Certifications & Memberships</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white" style={{ border: "1px solid rgba(139,85,35,0.12)", boxShadow: "0 2px 8px rgba(26,17,8,0.05)" }}>
                <Award className="w-4 h-4 text-[#C8920A] shrink-0" />
                <span className="font-semibold text-[#1A1108]" style={{ fontSize: "0.875rem" }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 sm:px-6" style={{ background: "linear-gradient(135deg, #081F16, #0B3D28)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C8920A] uppercase tracking-widest mb-3" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Join the Platform</p>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.2 }}>
            Ready to Trade Kenyan Crops with the World?
          </h2>
          <p className="text-white/60 mb-10 max-w-lg mx-auto" style={{ fontSize: "0.95rem", lineHeight: 1.75 }}>
            Whether you're a Kenyan farmer, a US buyer, or a global exporter, Nationwide International Exports has the tools you need to succeed.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/auth"
              className="px-8 py-3.5 rounded-xl font-bold text-[#0B3D28] transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", fontSize: "0.95rem", boxShadow: "0 8px 32px rgba(200,146,10,0.35)" }}
            >
              Create Free Account
            </Link>
            <Link
              to="/marketplace"
              className="px-8 py-3.5 rounded-xl font-semibold text-white transition-all hover:bg-white/15 flex items-center gap-2"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", fontSize: "0.95rem" }}
            >
              Browse Kenyan Lots <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}