import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Globe,
  Clock,
  MessageSquare,
} from "lucide-react";
import { submitContact } from "../../services/api";

const CONTACT_IMG = "https://images.unsplash.com/photo-1765954296215-6c3aadec42aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwb2ZmaWNlJTIwbW9kZXJuJTIwY2xlYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc0NDU0Mjk1fDA&ixlib=rb-4.1.0&q=80&w=1080";

const roles = [
  { key: "farmer", label: "Farmer / Producer" },
  { key: "buyer", label: "Buyer / Importer" },
  { key: "exporter", label: "Exporter / Broker" },
  { key: "investor", label: "Investor / Partner" },
  { key: "other", label: "Other" },
];

const subjects = [
  "General Inquiry",
  "Marketplace & Trading",
  "Live Auctions",
  "Export Services & Documentation",
  "Account & Registration",
  "Partnership Opportunities",
  "Technical Support",
  "Media & Press",
];

const offices = [
  {
    city: "Nairobi (HQ)",
    flag: "🇰🇪",
    address: "Westlands Business Park, Waiyaki Way\nNairobi, Kenya",
    phone: "+254 700 000 000",
    email: "nairobi@nieexports.com",
    hours: "Mon–Fri, 8am–6pm EAT",
  },
  {
    city: "Mombasa Port Office",
    flag: "🇰🇪",
    address: "Shimanzi Road, Port Area\nMombasa, Kenya",
    phone: "+254 720 000 001",
    email: "mombasa@nieexports.com",
    hours: "Mon–Sat, 7am–7pm EAT",
  },
  {
    city: "New York (USA)",
    flag: "🇺🇸",
    address: "350 Fifth Avenue, Suite 4200\nNew York, NY 10118",
    phone: "+1 212 000 0000",
    email: "usa@nieexports.com",
    hours: "Mon–Fri, 9am–5pm EST",
  },
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await submitContact(form);
      if (result.error) {
        setError(result.error);
      } else {
        setSuccess(true);
        setForm({ name: "", email: "", role: "", subject: "", message: "" });
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[42vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={CONTACT_IMG} alt="Contact us" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(8,31,22,0.93) 0%, rgba(11,61,40,0.75) 100%)" }} />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full" style={{ background: "rgba(200,146,10,0.15)", border: "1px solid rgba(200,146,10,0.3)" }}>
              <span className="text-[#C8920A] uppercase tracking-widest" style={{ fontSize: "0.68rem", fontWeight: 700 }}>Get In Touch</span>
            </div>
            <h1 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.1 }}>
              We're Here to{" "}
              <span style={{ color: "#C8920A" }}>Help You Trade</span>
            </h1>
            <p className="text-white/65" style={{ fontSize: "1.05rem", lineHeight: 1.75 }}>
              Reach out to our global trade team for questions about the marketplace, export services, account setup, or partnership opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* ── QUICK CONTACT CARDS ── */}
      <section style={{ background: "#0B3D28", borderBottom: "2px solid rgba(200,146,10,0.25)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { icon: Phone, label: "Call Us", value: "+254 700 000 000", sub: "Mon–Fri, 8am–6pm EAT" },
              { icon: Mail, label: "Email Us", value: "trade@nieexports.com", sub: "Response within 24 hours" },
              { icon: MessageSquare, label: "Live Chat", value: "Chat with an expert", sub: "Available during business hours" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(200,146,10,0.15)" }}>
                  <item.icon className="w-5 h-5 text-[#C8920A]" />
                </div>
                <div className="min-w-0">
                  <p className="text-white/50 uppercase tracking-widest" style={{ fontSize: "0.6rem", fontWeight: 700 }}>{item.label}</p>
                  <p className="text-white font-semibold truncate" style={{ fontSize: "0.9rem" }}>{item.value}</p>
                  <p className="text-white/40" style={{ fontSize: "0.72rem" }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-12 sm:py-20 px-4 sm:px-6" style={{ background: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8" style={{ boxShadow: "0 4px 24px rgba(26,17,8,0.08)", border: "1px solid rgba(139,85,35,0.1)" }}>
                <p className="text-[#C8920A] uppercase tracking-widest mb-2" style={{ fontSize: "0.7rem", fontWeight: 700 }}>Send a Message</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#1A1108", marginBottom: "1.5rem" }}>
                  Let's Start a Conversation
                </h2>

                {success ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(11,61,40,0.1)" }}>
                      <CheckCircle className="w-8 h-8 text-[#0B3D28]" />
                    </div>
                    <h3 className="font-bold text-[#1A1108] mb-2" style={{ fontSize: "1.2rem" }}>Message Received!</h3>
                    <p className="text-[#7D6B58]" style={{ fontSize: "0.9rem" }}>
                      Thank you for reaching out. Our team will respond within 24 business hours.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="mt-6 px-6 py-2.5 rounded-xl text-white font-semibold"
                      style={{ background: "#0B3D28", fontSize: "0.875rem" }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Full Name *</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="John Mwangi"
                          className="w-full px-4 py-2.5 rounded-xl outline-none transition-all"
                          style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                        />
                      </div>
                      <div>
                        <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Email Address *</label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="you@company.com"
                          className="w-full px-4 py-2.5 rounded-xl outline-none transition-all"
                          style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>I Am A</label>
                        <select
                          name="role"
                          value={form.role}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl outline-none transition-all"
                          style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                        >
                          <option value="">Select your role...</option>
                          {roles.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Subject *</label>
                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2.5 rounded-xl outline-none transition-all"
                          style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                        >
                          <option value="">Select a subject...</option>
                          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Message *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        className="w-full px-4 py-3 rounded-xl outline-none transition-all resize-none"
                        style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                      />
                    </div>

                    {error && (
                      <div className="px-4 py-3 rounded-xl text-red-700 bg-red-50" style={{ border: "1px solid rgba(198,40,40,0.2)", fontSize: "0.875rem" }}>
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-bold transition-all hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.95rem", boxShadow: "0 4px 16px rgba(11,61,40,0.3)" }}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Offices & Info */}
            <div className="lg:col-span-2 space-y-6">

              {/* Response Times */}
              <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 12px rgba(26,17,8,0.05)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#C8920A]" />
                  <h3 className="font-bold text-[#1A1108]" style={{ fontSize: "1rem" }}>Response Times</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { type: "General Inquiries", time: "Within 24 hours" },
                    { type: "Trade & Market Questions", time: "Same business day" },
                    { type: "Export Documentation", time: "Within 4 hours" },
                    { type: "Technical Support", time: "Within 2 hours" },
                  ].map((r) => (
                    <div key={r.type} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(139,85,35,0.06)" }}>
                      <span className="text-[#7D6B58]" style={{ fontSize: "0.82rem" }}>{r.type}</span>
                      <span className="font-semibold text-[#0B3D28]" style={{ fontSize: "0.82rem" }}>{r.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Offices */}
              <div className="space-y-4">
                {offices.map((office) => (
                  <div key={office.city} className="bg-white rounded-2xl p-5" style={{ border: "1px solid rgba(139,85,35,0.1)", boxShadow: "0 2px 8px rgba(26,17,8,0.04)" }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{office.flag}</span>
                      <h3 className="font-bold text-[#1A1108]" style={{ fontSize: "0.95rem" }}>{office.city}</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-[#7D6B58]" style={{ fontSize: "0.8rem" }}>
                        <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C8920A]" />
                        <span style={{ whiteSpace: "pre-line" }}>{office.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#7D6B58]" style={{ fontSize: "0.8rem" }}>
                        <Phone className="w-3.5 h-3.5 shrink-0 text-[#C8920A]" />
                        <a href={`tel:${office.phone}`} className="hover:text-[#0B3D28] transition-colors">{office.phone}</a>
                      </div>
                      <div className="flex items-center gap-2 text-[#7D6B58]" style={{ fontSize: "0.8rem" }}>
                        <Mail className="w-3.5 h-3.5 shrink-0 text-[#C8920A]" />
                        <a href={`mailto:${office.email}`} className="hover:text-[#0B3D28] transition-colors">{office.email}</a>
                      </div>
                      <div className="flex items-center gap-2 text-[#7D6B58]" style={{ fontSize: "0.8rem" }}>
                        <Clock className="w-3.5 h-3.5 shrink-0 text-[#C8920A]" />
                        <span>{office.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Global network */}
              <div className="rounded-2xl p-5" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5 text-[#C8920A]" />
                  <h3 className="font-bold text-white" style={{ fontSize: "0.95rem" }}>Global Trade Network</h3>
                </div>
                <p className="text-white/60 mb-4" style={{ fontSize: "0.82rem", lineHeight: 1.6 }}>
                  We have trade representatives and partner agents in 45+ countries to assist with local market requirements.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["🇩🇪", "🇬🇧", "🇺🇸", "🇯🇵", "🇳🇱", "🇦🇺", "🇫🇷", "🇮🇹"].map((flag) => (
                    <span key={flag} className="text-xl">{flag}</span>
                  ))}
                  <span className="text-white/40" style={{ fontSize: "0.75rem", display: "flex", alignItems: "center" }}>+37 more</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}