import { Users, Package, Gavel, DollarSign, CheckCircle2, XCircle, Clock, Shield, TrendingUp, BookOpen, FileText, Plus, Trash2, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { createClient } from "@supabase/supabase-js";

const API = `https://${projectId}.supabase.co/functions/v1/make-server-7a3e7b1a`;

async function getAdminToken() {
  const supabase = createClient(`https://${projectId}.supabase.co`, publicAnonKey);
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token || publicAnonKey;
}

const revenueData = [
  { month: "Oct", revenue: 85000 }, { month: "Nov", revenue: 92000 }, { month: "Dec", revenue: 78000 },
  { month: "Jan", revenue: 105000 }, { month: "Feb", revenue: 98000 }, { month: "Mar", revenue: 120000 },
];

const userDistribution = [
  { name: "Farmers", value: 2500, color: "#2E7D32" },
  { name: "Buyers", value: 850, color: "#6D4C41" },
  { name: "Exporters", value: 120, color: "#C9A227" },
  { name: "Admins", value: 8, color: "#1565C0" },
];

const pendingApprovals = [
  { id: 1, name: "Rwanda Bourbon AA", farmer: "Bugoyi Cooperative", submitted: "Mar 23", type: "Product" },
  { id: 2, name: "Nepal White Tea", farmer: "Jun Chiyabari", submitted: "Mar 24", type: "Product" },
  { id: 3, name: "New Farmer Registration", farmer: "Tana Hills Ltd", submitted: "Mar 25", type: "User" },
  { id: 4, name: "Auction Request #45", farmer: "Guatemala Direct", submitted: "Mar 25", type: "Auction" },
];

const recentPayments = [
  { id: "PAY-301", from: "BuyerCo Ltd", to: "Kaldi Cooperative", amount: "$5,200", status: "Completed" },
  { id: "PAY-302", from: "GreenBean Inc", to: "Makaibari Estate", amount: "$3,600", status: "Processing" },
  { id: "PAY-303", from: "TradeX Partners", to: "Finca La Esperanza", amount: "$7,200", status: "Pending" },
  { id: "PAY-304", from: "Pacific Roasters", to: "Guatemala Direct", amount: "$4,100", status: "Completed" },
];

const categories = ["Coffee", "Tea", "Trade Policy", "Export Guide", "Auctions", "Compliance", "Market Access"];

// ── Content Management Tab ────────────────────────────────────────────────────
function ContentManagement() {
  const [activeTab, setActiveTab] = useState<"blog" | "guides">("blog");
  const [posts,  setPosts]  = useState<any[]>([]);
  const [guides, setGuides] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Blog form
  const [blogForm, setBlogForm] = useState({ title: "", category: "Coffee", content: "", readTime: "5 min read", image: "" });
  // Guide form
  const [guideForm, setGuideForm] = useState({ title: "", category: "Coffee", desc: "", content: "", pages: "", fileUrl: "" });

  const load = async () => {
    setLoading(true);
    try {
      const [pb, pg] = await Promise.all([
        fetch(`${API}/blog`,   { headers: { Authorization: `Bearer ${publicAnonKey}` } }).then(r => r.json()),
        fetch(`${API}/guides`, { headers: { Authorization: `Bearer ${publicAnonKey}` } }).then(r => r.json()),
      ]);
      if (pb.posts)  setPosts(pb.posts);
      if (pg.guides) setGuides(pg.guides);
    } catch(e) { console.error("ContentManagement load error:", e); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const notify = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 3000); };

  const submitBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getAdminToken();
    const res = await fetch(`${API}/blog`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(blogForm),
    });
    const data = await res.json();
    if (data.error) { notify(`Error: ${data.error}`); return; }
    notify("Blog post published!");
    setBlogForm({ title: "", category: "Coffee", content: "", readTime: "5 min read", image: "" });
    load();
  };

  const submitGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getAdminToken();
    const res = await fetch(`${API}/guides`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(guideForm),
    });
    const data = await res.json();
    if (data.error) { notify(`Error: ${data.error}`); return; }
    notify("Export guide published!");
    setGuideForm({ title: "", category: "Coffee", desc: "", content: "", pages: "", fileUrl: "" });
    load();
  };

  const deleteItem = async (id: string, type: "blog" | "guides") => {
    if (!confirm("Delete this item?")) return;
    const token = await getAdminToken();
    await fetch(`${API}/${type}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    notify("Deleted.");
    load();
  };

  const inputClass = "w-full px-3 py-2 rounded-lg outline-none border text-sm";
  const inputStyle = { border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" };
  const labelClass = "block text-xs font-semibold text-[#7D6B58] mb-1";

  return (
    <div className="space-y-6">
      {msg && (
        <div className="px-4 py-3 rounded-xl text-white font-semibold text-sm" style={{ background: msg.startsWith("Error") ? "#c62828" : "#0B3D28" }}>
          {msg}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex gap-2">
        {[
          { key: "blog" as const, label: "📰 Blog Posts", icon: BookOpen },
          { key: "guides" as const, label: "📋 Export Guides", icon: FileText },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all text-sm"
            style={{
              background: activeTab === t.key ? "#0B3D28" : "white",
              color: activeTab === t.key ? "white" : "#7D6B58",
              border: "1px solid rgba(139,85,35,0.15)",
            }}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
        <button onClick={load} className="ml-auto flex items-center gap-1 px-3 py-2 rounded-xl text-[#7D6B58] border text-sm hover:text-[#0B3D28] transition-colors" style={{ borderColor: "rgba(139,85,35,0.15)" }}>
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {/* ── BLOG TAB ── */}
      {activeTab === "blog" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Create form */}
          <div className="bg-white border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-5 flex items-center gap-2" style={{ fontSize: "1rem" }}>
              <Plus className="w-4 h-4 text-[#C8920A]" /> New Blog Post
            </h3>
            <form onSubmit={submitBlog} className="space-y-4">
              <div>
                <label className={labelClass}>Title *</label>
                <input required value={blogForm.title} onChange={e => setBlogForm(f => ({...f, title: e.target.value}))} placeholder="Post title..." className={inputClass} style={inputStyle} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Category *</label>
                  <select value={blogForm.category} onChange={e => setBlogForm(f => ({...f, category: e.target.value}))} className={inputClass} style={inputStyle}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Read Time</label>
                  <input value={blogForm.readTime} onChange={e => setBlogForm(f => ({...f, readTime: e.target.value}))} placeholder="5 min read" className={inputClass} style={inputStyle} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Cover Image URL</label>
                <input value={blogForm.image} onChange={e => setBlogForm(f => ({...f, image: e.target.value}))} placeholder="https://..." className={inputClass} style={inputStyle} />
              </div>
              <div>
                <label className={labelClass}>Content * (Use **bold** for headings, bullet lines start with "- ")</label>
                <textarea
                  required
                  rows={8}
                  value={blogForm.content}
                  onChange={e => setBlogForm(f => ({...f, content: e.target.value}))}
                  placeholder="Write the full article here..."
                  className={`${inputClass} resize-none`}
                  style={inputStyle}
                />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl text-white font-bold text-sm transition-all hover:scale-[1.01]" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)" }}>
                Publish Blog Post
              </button>
            </form>
          </div>

          {/* Existing posts */}
          <div className="bg-white border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-4" style={{ fontSize: "1rem" }}>Published Posts ({posts.length})</h3>
            {posts.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">No dynamic posts yet. Static posts are always visible in the Resources page.</p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {posts.map((post: any) => (
                  <div key={post.id} className="flex items-start justify-between p-3 rounded-xl bg-muted/30 gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold truncate" style={{ fontSize: "0.85rem" }}>{post.title}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>{post.category} · {post.date}</p>
                    </div>
                    <button onClick={() => deleteItem(post.id, "blog")} className="shrink-0 p-1 hover:bg-red-50 rounded-lg text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── GUIDES TAB ── */}
      {activeTab === "guides" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Create form */}
          <div className="bg-white border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-5 flex items-center gap-2" style={{ fontSize: "1rem" }}>
              <Plus className="w-4 h-4 text-[#C8920A]" /> New Export Guide
            </h3>
            <form onSubmit={submitGuide} className="space-y-4">
              <div>
                <label className={labelClass}>Title *</label>
                <input required value={guideForm.title} onChange={e => setGuideForm(f => ({...f, title: e.target.value}))} placeholder="Guide title..." className={inputClass} style={inputStyle} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Category *</label>
                  <select value={guideForm.category} onChange={e => setGuideForm(f => ({...f, category: e.target.value}))} className={inputClass} style={inputStyle}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Pages</label>
                  <input value={guideForm.pages} onChange={e => setGuideForm(f => ({...f, pages: e.target.value}))} placeholder="e.g. 12 pages" className={inputClass} style={inputStyle} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Short Description</label>
                <textarea rows={2} value={guideForm.desc} onChange={e => setGuideForm(f => ({...f, desc: e.target.value}))} placeholder="Brief description for card preview..." className={`${inputClass} resize-none`} style={inputStyle} />
              </div>
              <div>
                <label className={labelClass}>Full Content</label>
                <textarea rows={5} value={guideForm.content} onChange={e => setGuideForm(f => ({...f, content: e.target.value}))} placeholder="Full guide content shown when opened..." className={`${inputClass} resize-none`} style={inputStyle} />
              </div>
              <div>
                <label className={labelClass}>Download URL (optional PDF link)</label>
                <input value={guideForm.fileUrl} onChange={e => setGuideForm(f => ({...f, fileUrl: e.target.value}))} placeholder="https://..." className={inputClass} style={inputStyle} />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl text-white font-bold text-sm transition-all hover:scale-[1.01]" style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)" }}>
                Publish Export Guide
              </button>
            </form>
          </div>

          {/* Existing guides */}
          <div className="bg-white border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-4" style={{ fontSize: "1rem" }}>Published Guides ({guides.length})</h3>
            {guides.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">No dynamic guides yet. Static guides are always visible in the Resources page.</p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {guides.map((guide: any) => (
                  <div key={guide.id} className="flex items-start justify-between p-3 rounded-xl bg-muted/30 gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold truncate" style={{ fontSize: "0.85rem" }}>{guide.title}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>{guide.category} · {guide.pages}</p>
                    </div>
                    <button onClick={() => deleteItem(guide.id, "guides")} className="shrink-0 p-1 hover:bg-red-50 rounded-lg text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── AdminDashboard ────────────────────────────────────────────────────────────
export function AdminDashboard() {
  const [activeView, setActiveView] = useState<"overview" | "content">("overview");

  const stats = [
    { label: "Total Users", value: "3,478", change: "+124", icon: Users, color: "#2E7D32" },
    { label: "Active Products", value: "342", change: "+18", icon: Package, color: "#6D4C41" },
    { label: "Live Auctions", value: "8", change: "+2", icon: Gavel, color: "#C9A227" },
    { label: "Monthly Revenue", value: "$120K", change: "+22%", icon: DollarSign, color: "#1565C0" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between gap-2 mb-6 flex-wrap">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-[#2E7D32]" />
          <div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Admin Dashboard</h1>
            <p className="text-muted-foreground" style={{ fontSize: "0.85rem" }}>Platform management & analytics</p>
          </div>
        </div>
        {/* View switcher */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: "overview" as const, label: "📊 Overview" },
            { key: "content" as const, label: "✏️ Content Manager" },
          ].map(v => (
            <button
              key={v.key}
              onClick={() => setActiveView(v.key)}
              className="px-4 py-2 rounded-xl font-semibold text-sm transition-all"
              style={{
                background: activeView === v.key ? "#0B3D28" : "white",
                color: activeView === v.key ? "white" : "#7D6B58",
                border: "1px solid rgba(139,85,35,0.15)",
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {activeView === "content" ? (
        <ContentManagement />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-border rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}15` }}>
                    <s.icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                  <span className="text-[#2E7D32] flex items-center gap-0.5" style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                    <TrendingUp className="w-3 h-3" /> {s.change}
                  </span>
                </div>
                <p style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</p>
                <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 bg-white border border-border rounded-2xl p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">Revenue Overview</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="month" style={{ fontSize: "0.75rem" }} />
                  <YAxis style={{ fontSize: "0.75rem" }} tickFormatter={(v) => `$${v / 1000}K`} />
                  <Tooltip formatter={(val: number) => [`$${val.toLocaleString()}`, "Revenue"]} />
                  <Line type="monotone" dataKey="revenue" stroke="#2E7D32" strokeWidth={2} dot={{ fill: "#2E7D32", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white border border-border rounded-2xl p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">User Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={userDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {userDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1 mt-2">
                {userDistribution.map((u) => (
                  <div key={u.name} className="flex items-center justify-between" style={{ fontSize: "0.8rem" }}>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: u.color }} />
                      {u.name}
                    </span>
                    <span style={{ fontWeight: 600 }}>{u.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Approvals */}
            <div className="bg-white border border-border rounded-2xl p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">
                <Clock className="w-4 h-4 inline mr-1 text-[#C9A227]" /> Pending Approvals
              </h3>
              <div className="space-y-3">
                {pendingApprovals.map((a) => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                    <div>
                      <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{a.name}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{a.farmer} · {a.submitted}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-muted rounded-lg text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 600 }}>{a.type}</span>
                      <button className="p-1 hover:bg-[#2E7D32]/10 rounded-lg text-[#2E7D32]"><CheckCircle2 className="w-5 h-5" /></button>
                      <button className="p-1 hover:bg-red-50 rounded-lg text-red-500"><XCircle className="w-5 h-5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payments */}
            <div className="bg-white border border-border rounded-2xl p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }} className="mb-4">
                <DollarSign className="w-4 h-4 inline mr-1 text-[#2E7D32]" /> Recent Payments
              </h3>
              <div className="space-y-3">
                {recentPayments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                    <div>
                      <p style={{ fontSize: "0.85rem", fontWeight: 600 }}>{p.from} → {p.to}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>{p.id}</p>
                    </div>
                    <div className="text-right">
                      <p style={{ fontSize: "0.95rem", fontWeight: 700 }}>{p.amount}</p>
                      <span className={`px-2 py-0.5 rounded-full ${
                        p.status === "Completed" ? "bg-[#2E7D32]/10 text-[#2E7D32]" : p.status === "Processing" ? "bg-blue-100 text-blue-700" : "bg-[#C9A227]/10 text-[#C9A227]"
                      }`} style={{ fontSize: "0.7rem", fontWeight: 600 }}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}