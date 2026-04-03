import { useAuth } from "./AuthContext";
import { CurrencySelector } from "./CurrencyContext";
import { LanguageSelector } from "./LanguageSelector";
import { SupportChat } from "./SupportChat";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Coffee,
  LayoutDashboard,
  Gavel,
  BarChart2,
  Ship,
  UserPlus,
  Globe,
  Phone,
  Mail,
  LogOut,
  BookOpen,
  FileText,
  Leaf,
  Headphones,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle as WhatsApp,
} from "lucide-react";

const dashboardLinks = [
  { label: "Farmer Dashboard", path: "/dashboard/farmer", color: "#4CAF50", icon: "🌱" },
  { label: "Buyer Dashboard", path: "/dashboard/buyer", color: "#2196F3", icon: "🛒" },
  { label: "Exporter Dashboard", path: "/dashboard/exporter", color: "#FF9800", icon: "📦" },
  { label: "Admin Dashboard", path: "/dashboard/admin", color: "#9C27B0", icon: "⚙️" },
];

const roleToDash: Record<string, string> = {
  farmer: "/dashboard/farmer",
  buyer: "/dashboard/buyer",
  exporter: "/dashboard/exporter",
  admin: "/dashboard/admin",
};

interface DropdownItem {
  label: string;
  path: string;
  icon?: React.ElementType;
  desc?: string;
}

const productsDropdown: DropdownItem[] = [
  { label: "Coffee", path: "/products?category=coffee", icon: Coffee, desc: "Arabica, Robusta & specialty grades" },
  { label: "Tea", path: "/products?category=tea", icon: Leaf, desc: "Black, green, white & oolong" },
  { label: "Export Services", path: "/export-services", icon: Ship, desc: "Shipping, logistics & documentation" },
];

const resourcesDropdown: DropdownItem[] = [
  { label: "Blog & Insights", path: "/resources", icon: BookOpen, desc: "Market news and analysis" },
  { label: "Export Guides", path: "/resources?section=guides", icon: FileText, desc: "Compliance and documentation" },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut, loading } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const isActive = (path: string) => 
    location.pathname === path || location.pathname.startsWith(path + "/");

  const navLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-md transition-all text-sm font-medium ${active ? "text-[#C8920A]" : "text-white/70 hover:text-white"}`;

  const DropdownMenu = ({ 
    name, 
    items, 
    label, 
    icon: Icon 
  }: { 
    name: string; 
    items: DropdownItem[]; 
    label: string; 
    icon: React.ElementType;
  }) => {
    const isOpen = activeDropdown === name;
    const anyActive = items.some((i) => location.pathname.startsWith(i.path.split("?")[0]));

    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => toggleDropdown(name)}
          className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all text-sm font-medium ${anyActive ? "text-[#C8920A]" : "text-white/70 hover:text-white"}`}
        >
          <Icon className="w-3.5 h-3.5" />
          {label}
          <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div
            className="absolute top-full left-0 mt-2 w-60 rounded-xl overflow-hidden z-50"
            style={{ 
              background: "#FFFFFF", 
              boxShadow: "0 16px 48px rgba(0,0,0,0.18)", 
              border: "1px solid rgba(200,146,10,0.15)" 
            }}
          >
            <div style={{ background: "#0B3D28", padding: "10px 16px" }}>
              <p className="text-white/60 uppercase tracking-widest text-[0.58rem] font-bold">{label}</p>
            </div>
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setActiveDropdown(null)}
                className="flex items-start gap-3 px-4 py-3 hover:bg-[#F8F4EE] transition-colors"
              >
                {item.icon && (
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" 
                       style={{ background: "rgba(11,61,40,0.08)" }}>
                    <item.icon className="w-4 h-4 text-[#0B3D28]" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.875rem" }}>{item.label}</p>
                  {item.desc && <p className="text-[#7D6B58] text-[0.72rem]">{item.desc}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* Top Info Bar */}
      <div style={{ background: "#081F16", borderBottom: "1px solid rgba(200,146,10,0.2)" }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="tel:+254700000000" className="flex items-center gap-1 text-white/50 hover:text-white/80 transition-colors" style={{ fontSize: "0.68rem" }}>
              <Phone className="w-3 h-3 shrink-0" />
              <span className="hidden sm:inline">+254 700 000 000</span>
            </a>
            <a href="mailto:trade@nieexports.com" className="hidden md:flex items-center gap-1.5 text-white/50 hover:text-white/80 transition-colors" style={{ fontSize: "0.68rem" }}>
              <Mail className="w-3 h-3" /> trade@nieexports.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSelector dark />
            <div className="w-px h-3 bg-white/20" />
            <CurrencySelector dark />
            <div className="hidden lg:flex items-center gap-1 text-white/40 ml-1" style={{ fontSize: "0.68rem" }}>
              <Globe className="w-3 h-3 text-[#C8920A]" />
              <span>45+ Countries</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: "#0B3D28",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.25)" : "none",
          borderBottom: "2px solid #C8920A",
        }}
        ref={dropdownRef}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}
              >
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
                  Nationwide
                </div>
                <div style={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.12em", color: "#C8920A", textTransform: "uppercase" }}>
                  International Exports
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-0.5">
              <Link to="/about" className={navLinkClass(isActive("/about"))}>About</Link>

              <DropdownMenu name="products" items={productsDropdown} label="Products" icon={Coffee} />

              <Link to="/marketplace" className={navLinkClass(isActive("/marketplace"))}>Marketplace</Link>

              {/* Auctions - Commented Out */}
              {/* <Link to="/auctions" className={navLinkClass(isActive("/auctions"))}>
                <span className="flex items-center gap-1">
                  <Gavel className="w-3.5 h-3.5" /> Auctions
                </span>
              </Link> */}

              {/* Market Intelligence - Commented Out */}
              {/* <Link to="/intelligence" className={navLinkClass(isActive("/intelligence"))}>
                <span className="flex items-center gap-1">
                  <BarChart2 className="w-3.5 h-3.5" /> Intelligence
                </span>
              </Link> */}

              <Link to="/process" className={navLinkClass(isActive("/process"))}>
                Process
              </Link>

              <DropdownMenu name="resources" items={resourcesDropdown} label="Resources" icon={BookOpen} />

              <Link to="/contact" className={navLinkClass(isActive("/contact"))}>
                <span className="flex items-center gap-1">
                  <Headphones className="w-3.5 h-3.5" /> Contact
                </span>
              </Link>

              {!loading && user && (
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("dashboard")}
                    className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all text-sm font-medium ${isDashboard ? "text-[#C8920A]" : "text-white/70 hover:text-white"}`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Dashboard
                    <ChevronDown className={`w-3 h-3 transition-transform ${activeDropdown === "dashboard" ? "rotate-180" : ""}`} />
                  </button>
                  {activeDropdown === "dashboard" && (
                    <div
                      className="absolute top-full right-0 mt-2 w-56 rounded-xl overflow-hidden z-50"
                      style={{ background: "#FFFFFF", boxShadow: "0 16px 48px rgba(0,0,0,0.2)", border: "1px solid rgba(200,146,10,0.15)" }}
                    >
                      <div style={{ background: "#0B3D28", padding: "10px 16px" }}>
                        <p className="text-white/60 uppercase tracking-widest" style={{ fontSize: "0.6rem", fontWeight: 700 }}>My Dashboard</p>
                      </div>
                      {dashboardLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-[#F8F4EE] transition-colors"
                          style={{ fontSize: "0.875rem", color: "#1A1108", fontWeight: 500 }}
                        >
                          <span className="text-base">{link.icon}</span>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {!loading && user ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to={roleToDash[user.role] || "/dashboard/buyer"}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium"
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" 
                         style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}>
                      {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
                    </div>
                    <span className="max-w-[100px] truncate">{user.name || user.email}</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors text-sm"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : !loading ? (
                <Link
                  to="/auth"
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg text-[#0B3D28] font-semibold transition-all hover:scale-105 text-sm"
                  style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}
                >
                  <UserPlus className="w-3.5 h-3.5" /> Get Started
                </Link>
              ) : null}

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{ background: "#081F16", borderTop: "1px solid rgba(200,146,10,0.2)" }}>
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {!loading && user && (
                <div className="flex items-center justify-between px-4 py-3 mb-2 rounded-xl" 
                     style={{ background: "rgba(200,146,10,0.1)", border: "1px solid rgba(200,146,10,0.2)" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" 
                         style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}>
                      {user.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="text-white font-semibold" style={{ fontSize: "0.82rem" }}>{user.name}</p>
                      <p className="text-white/50 capitalize" style={{ fontSize: "0.7rem" }}>{user.role}</p>
                    </div>
                  </div>
                  <button onClick={handleSignOut} className="text-white/50 hover:text-white transition-colors p-1">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              {[
                { label: "About Us", path: "/about" },
                { label: "Process", path: "/process" },
                { label: "Marketplace", path: "/marketplace" },
                // { label: "Auctions", path: "/auctions" },           // Commented Out
                // { label: "Market Intelligence", path: "/intelligence" }, // Commented Out
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path) ? "bg-[#C8920A]/20 text-[#C8920A]" : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pl-2">
                <p className="px-4 py-1.5 text-white/30 uppercase tracking-widest" style={{ fontSize: "0.6rem", fontWeight: 700 }}>Products</p>
                {productsDropdown.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    onClick={() => setMobileOpen(false)} 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {item.icon && <item.icon className="w-3.5 h-3.5" />} {item.label}
                  </Link>
                ))}
              </div>

              <div className="pl-2">
                <p className="px-4 py-1.5 text-white/30 uppercase tracking-widest" style={{ fontSize: "0.6rem", fontWeight: 700 }}>Resources</p>
                {resourcesDropdown.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    onClick={() => setMobileOpen(false)} 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {item.icon && <item.icon className="w-3.5 h-3.5" />} {item.label}
                  </Link>
                ))}
              </div>

              {!loading && user && (
                <div className="pt-2 border-t border-white/10">
                  <p className="px-4 py-2 text-white/30 uppercase tracking-widest" style={{ fontSize: "0.6rem", fontWeight: 700 }}>My Dashboard</p>
                  {dashboardLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <span className="text-base">{link.icon}</span>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}

              {!loading && !user && (
                <div className="pt-2 border-t border-white/10 px-1">
                  <Link
                    to="/auth"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-[#0B3D28] font-semibold text-sm"
                    style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}
                  >
                    <UserPlus className="w-4 h-4" /> Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ background: "#081F16" }}>
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #C8920A, transparent)" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}>
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>Nationwide</div>
                  <div style={{ fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.12em", color: "#C8920A", textTransform: "uppercase" }}>International Exports</div>
                </div>
              </div>
              <p className="text-white/50 leading-relaxed mb-5" style={{ fontSize: "0.875rem" }}>
                The premier digital marketplace connecting Kenya's premium coffee & tea producers with global buyers. Transparent pricing, live auctions, and seamless export services.
              </p>

              {/* Social Media */}
              <div className="mb-5">
                <p className="text-white/30 uppercase tracking-widest mb-3" style={{ fontSize: "0.6rem", fontWeight: 700 }}>Follow Us</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { Icon: Facebook, href: "https://facebook.com/nieexports", label: "Facebook", color: "#1877F2" },
                    { Icon: Twitter, href: "https://twitter.com/nieexports", label: "X / Twitter", color: "#1DA1F2" },
                    { Icon: Instagram, href: "https://instagram.com/nieexports", label: "Instagram", color: "#E1306C" },
                    { Icon: Linkedin, href: "https://linkedin.com/company/nieexports", label: "LinkedIn", color: "#0A66C2" },
                    { Icon: Youtube, href: "https://youtube.com/@nieexports", label: "YouTube", color: "#FF0000" },
                    { Icon: WhatsApp, href: "https://wa.me/254700000000", label: "WhatsApp", color: "#25D366" },
                  ].map(({ Icon, href, label, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={label}
                      className="group w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = color + "22";
                        e.currentTarget.style.borderColor = color + "55";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      }}
                    >
                      <Icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {["🇰🇪", "🇺🇸", "🇬🇧", "🇩🇪", "🇦🇺", "🇯🇵"].map((flag) => (
                  <span key={flag} style={{ fontSize: "1.25rem" }}>{flag}</span>
                ))}
              </div>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Platform</h4>
              <div className="space-y-3">
                {[
                  { label: "Marketplace", path: "/marketplace" },
                  // { label: "Live Auctions", path: "/auctions" },           // Commented
                  // { label: "Market Intelligence", path: "/intelligence" }, // Commented
                  { label: "Exporter Hub", path: "/exporter-hub" },
                ].map((item) => (
                  <Link key={item.label} to={item.path} className="block text-white/50 hover:text-[#C8920A] transition-colors" style={{ fontSize: "0.875rem" }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Products</h4>
              <div className="space-y-3">
                {[
                  { label: "Coffee Catalogue", path: "/products?category=coffee" },
                  { label: "Tea Catalogue", path: "/products?category=tea" },
                  { label: "Export Services", path: "/export-services" },
                  { label: "Resources", path: "/resources" },
                ].map((item) => (
                  <Link key={item.label} to={item.path} className="block text-white/50 hover:text-[#C8920A] transition-colors" style={{ fontSize: "0.875rem" }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white mb-4 uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>Company</h4>
              <div className="space-y-3">
                {[
                  { label: "About Us", path: "/about" },
                  { label: "Process", path: "/process" },
                  { label: "Contact", path: "/contact" },
                  { label: "Blog", path: "/resources" },
                  { label: "Export Guides", path: "/resources?section=guides" },
                  { label: "Sign In", path: "/auth" },
                ].map((item) => (
                  <Link key={item.label} to={item.path} className="block text-white/50 hover:text-[#C8920A] transition-colors" style={{ fontSize: "0.875rem" }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="text-white/30" style={{ fontSize: "0.8rem" }}>
              © 2026 Nationwide International Exports Ltd. All rights reserved. · Nairobi, Kenya 🇰🇪
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                <span className="text-white/40" style={{ fontSize: "0.8rem" }}>Live Trading Active</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Support Chat */}
      <SupportChat />
    </div>
  );
}