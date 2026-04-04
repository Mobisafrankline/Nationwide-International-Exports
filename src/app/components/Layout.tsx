// ─────────────────────────────────────────────────────────────
//  Layout.tsx  –  Nationwide International Exports
//  Clean, well-structured single-file layout component
// ─────────────────────────────────────────────────────────────

import { useAuth } from "./AuthContext";
import { CurrencySelector } from "./CurrencyContext";
import { LanguageSelector } from "./LanguageSelector";
import { SupportChat } from "./SupportChat";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ChevronDown, Coffee, LayoutDashboard,
  Ship, UserPlus, Globe, Phone, Mail, LogOut,
  BookOpen, FileText, Leaf, Headphones,
  Twitter, Facebook, Instagram, Linkedin, Youtube,
  MessageCircle as WhatsApp,
} from "lucide-react";

// ─── Logo image (place file at public/logo.png) ───────────────
const LOGO_SRC = "/logo.png";

// ─── Brand colours ────────────────────────────────────────────
const GOLD   = "#C8920A";
const GOLD_L = "#E8B830";
const GREEN  = "#0B3D28";
const GREEN_D = "#081F16";

// ─── Types ────────────────────────────────────────────────────
interface NavItem {
  label: string;
  path: string;
  icon?: React.ElementType;
  desc?: string;
}

interface DashboardLink {
  label: string;
  path: string;
  icon: string;   // emoji
  color: string;
}

interface SocialLink {
  Icon: React.ElementType;
  href: string;
  label: string;
  color: string;
}

// ─── Static data ──────────────────────────────────────────────
const DASHBOARD_LINKS: DashboardLink[] = [
  { label: "Farmer Dashboard",   path: "/dashboard/farmer",   icon: "🌱", color: "#4CAF50" },
  { label: "Buyer Dashboard",    path: "/dashboard/buyer",    icon: "🛒", color: "#2196F3" },
  { label: "Exporter Dashboard", path: "/dashboard/exporter", icon: "📦", color: "#FF9800" },
  { label: "Admin Dashboard",    path: "/dashboard/admin",    icon: "⚙️", color: "#9C27B0" },
];

const ROLE_TO_DASH: Record<string, string> = {
  farmer:   "/dashboard/farmer",
  buyer:    "/dashboard/buyer",
  exporter: "/dashboard/exporter",
  admin:    "/dashboard/admin",
};

const PRODUCTS_NAV: NavItem[] = [
  { label: "Coffee",          path: "/products?category=coffee", icon: Coffee, desc: "Arabica, Robusta & specialty grades" },
  { label: "Tea",             path: "/products?category=tea",    icon: Leaf,   desc: "Black, green, white & oolong" },
  { label: "Export Services", path: "/export-services",          icon: Ship,   desc: "Shipping, logistics & documentation" },
];

const RESOURCES_NAV: NavItem[] = [
  { label: "Blog & Insights", path: "/resources",               icon: BookOpen, desc: "Market news and analysis" },
  { label: "Export Guides",   path: "/resources?section=guides", icon: FileText, desc: "Compliance and documentation" },
];

const SOCIAL_LINKS: SocialLink[] = [
  { Icon: Facebook,  href: "https://facebook.com/nieexports",         label: "Facebook",  color: "#1877F2" },
  { Icon: Twitter,   href: "https://twitter.com/nieexports",          label: "X/Twitter", color: "#1DA1F2" },
  { Icon: Instagram, href: "https://instagram.com/nieexports",        label: "Instagram", color: "#E1306C" },
  { Icon: Linkedin,  href: "https://linkedin.com/company/nieexports", label: "LinkedIn",  color: "#0A66C2" },
  { Icon: Youtube,   href: "https://youtube.com/@nieexports",         label: "YouTube",   color: "#FF0000" },
  { Icon: WhatsApp,  href: "https://wa.me/254700000000",              label: "WhatsApp",  color: "#25D366" },
];

const FOOTER_FLAGS = ["🇰🇪", "🇺🇸", "🇬🇧", "🇩🇪", "🇦🇺", "🇯🇵"];

// ─────────────────────────────────────────────────────────────
//  Sub-components
// ─────────────────────────────────────────────────────────────

// ── Logo mark ─────────────────────────────────────────────────
function LogoMark() {
  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
    >
      <img
        src={LOGO_SRC}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain p-1"
        onError={(e) => {
          // Graceful fallback to Coffee icon if image is missing
          const target = e.currentTarget;
          target.style.display = "none";
          const fallback = document.createElement("span");
          fallback.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`;
          target.parentNode?.appendChild(fallback.firstChild!);
        }}
      />
    </div>
  );
}

// ── Wordmark (text beside logo) ───────────────────────────────
function Wordmark({ size = "sm" }: { size?: "sm" | "lg" }) {
  const titleSize  = size === "lg" ? "1.1rem" : "1.05rem";
  const subtitleSz = size === "lg" ? "0.58rem" : "0.6rem";
  return (
    <div className={size === "sm" ? "hidden sm:block leading-tight" : "leading-tight"}>
      <div
        className="text-white"
        style={{ fontFamily: "'Playfair Display', serif", fontSize: titleSize, fontWeight: 700, letterSpacing: "-0.01em" }}
      >
        Nationwide
      </div>
      <div style={{ fontSize: subtitleSz, fontWeight: 600, letterSpacing: "0.12em", color: GOLD, textTransform: "uppercase" }}>
        International Exports
      </div>
    </div>
  );
}

// ── Dropdown menu ─────────────────────────────────────────────
interface DropdownMenuProps {
  name: string;
  items: NavItem[];
  label: string;
  icon: React.ElementType;
  activeDropdown: string | null;
  currentPath: string;
  onToggle: (name: string) => void;
  onClose: () => void;
}

function DropdownMenu({ name, items, label, icon: Icon, activeDropdown, currentPath, onToggle, onClose }: DropdownMenuProps) {
  const isOpen    = activeDropdown === name;
  const anyActive = items.some((i) => currentPath.startsWith(i.path.split("?")[0]));

  return (
    <div className="relative">
      <button
        onClick={() => onToggle(name)}
        className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all text-sm font-medium ${
          anyActive ? `text-[${GOLD}]` : "text-white/70 hover:text-white"
        }`}
        style={anyActive ? { color: GOLD } : undefined}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Icon className="w-3.5 h-3.5" />
        {label}
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-2 w-60 rounded-xl overflow-hidden z-50"
          style={{
            background: "#FFFFFF",
            boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
            border: `1px solid rgba(200,146,10,0.15)`,
          }}
        >
          {/* Dropdown header */}
          <div style={{ background: GREEN, padding: "10px 16px" }}>
            <p className="text-white/60 uppercase tracking-widest text-[0.58rem] font-bold">{label}</p>
          </div>

          {/* Dropdown items */}
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className="flex items-start gap-3 px-4 py-3 hover:bg-[#F8F4EE] transition-colors"
            >
              {item.icon && (
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "rgba(11,61,40,0.08)" }}
                >
                  <item.icon className="w-4 h-4 text-[#0B3D28]" />
                </div>
              )}
              <div>
                <p className="font-semibold text-[#1A1108] text-sm">{item.label}</p>
                {item.desc && <p className="text-[#7D6B58] text-[0.72rem]">{item.desc}</p>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Avatar initial badge ───────────────────────────────────────
function AvatarBadge({ name, email }: { name?: string; email?: string }) {
  const initial = name?.[0]?.toUpperCase() || email?.[0]?.toUpperCase() || "U";
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
      style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
    >
      {initial}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Top info bar
// ─────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{ background: GREEN_D, borderBottom: `1px solid rgba(200,146,10,0.2)` }}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between">
        {/* Left – contact */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+14049164814"
            className="flex items-center gap-1 text-white/50 hover:text-white/80 transition-colors"
            style={{ fontSize: "0.68rem" }}
          >
            <Phone className="w-3 h-3 shrink-0" />
            <span className="hidden sm:inline">+1 (404) 916-4814</span>
          </a>
          <a
            href="mailto:trade@nieexports.com"
            className="hidden md:flex items-center gap-1.5 text-white/50 hover:text-white/80 transition-colors"
            style={{ fontSize: "0.68rem" }}
          >
            <Mail className="w-3 h-3" />
            trade@nieexports.com
          </a>
        </div>

        {/* Right – selectors + reach */}
        <div className="flex items-center gap-2">
          <LanguageSelector dark />
          <div className="w-px h-3 bg-white/20" />
          <CurrencySelector dark />
          <div className="hidden lg:flex items-center gap-1 text-white/40 ml-1" style={{ fontSize: "0.68rem" }}>
            <Globe className="w-3 h-3" style={{ color: GOLD }} />
            <span>45+ Countries</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Desktop navigation
// ─────────────────────────────────────────────────────────────
interface DesktopNavProps {
  activeDropdown: string | null;
  currentPath: string;
  onToggle: (name: string) => void;
  onClose: () => void;
  user: ReturnType<typeof useAuth>["user"];
  isDashboard: boolean;
}

function DesktopNav({ activeDropdown, currentPath, onToggle, onClose, user, isDashboard }: DesktopNavProps) {
  const isActive = (path: string) =>
    currentPath === path || currentPath.startsWith(path + "/");

  const linkCls = (active: boolean) =>
    `px-3 py-2 rounded-md transition-all text-sm font-medium ${
      active ? "" : "text-white/70 hover:text-white"
    }`;

  return (
    <div className="hidden xl:flex items-center gap-0.5">
      <Link to="/about" className={linkCls(isActive("/about"))} style={isActive("/about") ? { color: GOLD } : undefined}>
        About
      </Link>

      <DropdownMenu
        name="products" items={PRODUCTS_NAV} label="Products" icon={Coffee}
        activeDropdown={activeDropdown} currentPath={currentPath}
        onToggle={onToggle} onClose={onClose}
      />

      <Link to="/marketplace" className={linkCls(isActive("/marketplace"))} style={isActive("/marketplace") ? { color: GOLD } : undefined}>
        Marketplace
      </Link>

      <Link to="/process" className={linkCls(isActive("/process"))} style={isActive("/process") ? { color: GOLD } : undefined}>
        Process
      </Link>

      <DropdownMenu
        name="resources" items={RESOURCES_NAV} label="Resources" icon={BookOpen}
        activeDropdown={activeDropdown} currentPath={currentPath}
        onToggle={onToggle} onClose={onClose}
      />

      <Link
        to="/contact"
        className={`flex items-center gap-1 ${linkCls(isActive("/contact"))}`}
        style={isActive("/contact") ? { color: GOLD } : undefined}
      >
        <Headphones className="w-3.5 h-3.5" />
        Contact
      </Link>

      {/* Dashboard dropdown – authenticated users only */}
      {user && (
        <div className="relative">
          <button
            onClick={() => onToggle("dashboard")}
            className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all text-sm font-medium ${
              isDashboard ? "" : "text-white/70 hover:text-white"
            }`}
            style={isDashboard ? { color: GOLD } : undefined}
            aria-expanded={activeDropdown === "dashboard"}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard
            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === "dashboard" ? "rotate-180" : ""}`} />
          </button>

          {activeDropdown === "dashboard" && (
            <div
              className="absolute top-full right-0 mt-2 w-56 rounded-xl overflow-hidden z-50"
              style={{ background: "#FFFFFF", boxShadow: "0 16px 48px rgba(0,0,0,0.2)", border: `1px solid rgba(200,146,10,0.15)` }}
            >
              <div style={{ background: GREEN, padding: "10px 16px" }}>
                <p className="text-white/60 uppercase tracking-widest text-[0.6rem] font-bold">My Dashboard</p>
              </div>
              {DASHBOARD_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#F8F4EE] transition-colors text-[#1A1108] text-sm font-medium"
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
  );
}

// ─────────────────────────────────────────────────────────────
//  Right action buttons (auth / user)
// ─────────────────────────────────────────────────────────────
interface NavActionsProps {
  user: ReturnType<typeof useAuth>["user"];
  loading: boolean;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onSignOut: () => void;
}

function NavActions({ user, loading, mobileOpen, onToggleMobile, onSignOut }: NavActionsProps) {
  return (
    <div className="flex items-center gap-2">
      {!loading && user ? (
        <div className="hidden sm:flex items-center gap-2">
          <Link
            to={ROLE_TO_DASH[user.role] || "/dashboard/buyer"}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium"
          >
            <AvatarBadge name={user.name} email={user.email} />
            <span className="max-w-[100px] truncate">{user.name || user.email}</span>
          </Link>
          <button
            onClick={onSignOut}
            title="Sign out"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors text-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : !loading ? (
        <Link
          to="/auth"
          className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg text-[#0B3D28] font-semibold transition-all hover:scale-105 text-sm"
          style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
        >
          <UserPlus className="w-3.5 h-3.5" />
          Get Started
        </Link>
      ) : null}

      {/* Hamburger */}
      <button
        onClick={onToggleMobile}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        className="xl:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Mobile menu
// ─────────────────────────────────────────────────────────────
interface MobileMenuProps {
  user: ReturnType<typeof useAuth>["user"];
  loading: boolean;
  currentPath: string;
  onClose: () => void;
  onSignOut: () => void;
}

const MOBILE_MAIN_LINKS = [
  { label: "About Us",    path: "/about" },
  { label: "Process",     path: "/process" },
  { label: "Marketplace", path: "/marketplace" },
  { label: "Contact",     path: "/contact" },
];

function MobileMenu({ user, loading, currentPath, onClose, onSignOut }: MobileMenuProps) {
  const isActive = (path: string) =>
    currentPath === path || currentPath.startsWith(path + "/");

  const mobileLinkCls = (active: boolean) =>
    `flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      active ? "bg-[#C8920A]/20" : "text-white/70 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <div style={{ background: GREEN_D, borderTop: `1px solid rgba(200,146,10,0.2)` }}>
      <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">

        {/* User card */}
        {!loading && user && (
          <div
            className="flex items-center justify-between px-4 py-3 mb-2 rounded-xl"
            style={{ background: "rgba(200,146,10,0.1)", border: `1px solid rgba(200,146,10,0.2)` }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
              >
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <p className="text-white font-semibold text-[0.82rem]">{user.name}</p>
                <p className="text-white/50 capitalize text-[0.7rem]">{user.role}</p>
              </div>
            </div>
            <button onClick={onSignOut} className="text-white/50 hover:text-white transition-colors p-1" aria-label="Sign out">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main links */}
        {MOBILE_MAIN_LINKS.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={onClose}
            className={mobileLinkCls(isActive(link.path))}
            style={isActive(link.path) ? { color: GOLD } : undefined}
          >
            {link.label}
          </Link>
        ))}

        {/* Products section */}
        <MobileSection title="Products" items={PRODUCTS_NAV} onClose={onClose} />

        {/* Resources section */}
        <MobileSection title="Resources" items={RESOURCES_NAV} onClose={onClose} />

        {/* Dashboard section – authenticated users only */}
        {!loading && user && (
          <div className="pt-2 border-t border-white/10">
            <MobileSectionHeading>My Dashboard</MobileSectionHeading>
            {DASHBOARD_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
              >
                <span className="text-base">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        )}

        {/* CTA – unauthenticated */}
        {!loading && !user && (
          <div className="pt-2 border-t border-white/10 px-1">
            <Link
              to="/auth"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg text-[#0B3D28] font-semibold text-sm"
              style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
            >
              <UserPlus className="w-4 h-4" />
              Get Started
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// Small helpers used inside MobileMenu
function MobileSectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-4 py-2 text-white/30 uppercase tracking-widest text-[0.6rem] font-bold">
      {children}
    </p>
  );
}

function MobileSection({ title, items, onClose }: { title: string; items: NavItem[]; onClose: () => void }) {
  return (
    <div className="pl-2">
      <MobileSectionHeading>{title}</MobileSectionHeading>
      {items.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
        >
          {item.icon && <item.icon className="w-3.5 h-3.5" />}
          {item.label}
        </Link>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Footer
// ─────────────────────────────────────────────────────────────
function Footer() {
  const PLATFORM_LINKS = [
    { label: "Marketplace",  path: "/marketplace" },
    { label: "Exporter Hub", path: "/exporter-hub" },
  ];

  const PRODUCT_LINKS = [
    { label: "Coffee Catalogue", path: "/products?category=coffee" },
    { label: "Tea Catalogue",    path: "/products?category=tea" },
    { label: "Export Services",  path: "/export-services" },
    { label: "Resources",        path: "/resources" },
  ];

  const COMPANY_LINKS = [
    { label: "About Us",      path: "/about" },
    { label: "Process",       path: "/process" },
    { label: "Contact",       path: "/contact" },
    { label: "Blog",          path: "/resources" },
    { label: "Export Guides", path: "/resources?section=guides" },
    { label: "Sign In",       path: "/auth" },
  ];

  return (
    <footer style={{ background: GREEN_D }}>
      {/* Gold rule */}
      <div style={{ height: "3px", background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo + wordmark */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${GOLD}, ${GOLD_L})` }}
              >
                <img
                  src={LOGO_SRC}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain p-1"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).replaceWith(createCoffeeSvg()); }}
                />
              </div>
              <Wordmark size="lg" />
            </div>

            <p className="text-white/50 leading-relaxed mb-5 text-sm">
              The premier digital marketplace connecting Kenya's premium coffee & tea
              producers with global buyers. Transparent pricing, live auctions, and
              seamless export services.
            </p>

            {/* Social icons */}
            <div className="mb-5">
              <p className="text-white/30 uppercase tracking-widest text-[0.6rem] font-bold mb-3">Follow Us</p>
              <div className="flex items-center gap-2 flex-wrap">
                {SOCIAL_LINKS.map(({ Icon, href, label, color }) => (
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

            {/* Country flags */}
            <div className="flex items-center gap-3 flex-wrap">
              {FOOTER_FLAGS.map((f) => (
                <span key={f} style={{ fontSize: "1.25rem" }}>{f}</span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <FooterLinkCol title="Platform" links={PLATFORM_LINKS} />
          <FooterLinkCol title="Products" links={PRODUCT_LINKS} />
          <FooterLinkCol title="Company"  links={COMPANY_LINKS} />
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-white/30 text-[0.8rem]">
            © 2026 Nationwide International Exports Ltd. All rights reserved. · Nairobi, Kenya 🇰🇪
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            <span className="text-white/40 text-[0.8rem]">Live Trading Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Footer column helper
function FooterLinkCol({ title, links }: { title: string; links: { label: string; path: string }[] }) {
  return (
    <div>
      <h4 className="text-white mb-4 uppercase tracking-widest text-[0.65rem] font-bold">{title}</h4>
      <div className="space-y-3">
        {links.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="block text-white/50 hover:text-[#C8920A] transition-colors text-sm"
            style={{ "--hover-color": GOLD } as React.CSSProperties}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

// Tiny helper to create a Coffee SVG node for img onError fallback
function createCoffeeSvg(): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "white");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.innerHTML = `<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>`;
  return svg;
}

// ─────────────────────────────────────────────────────────────
//  Root Layout
// ─────────────────────────────────────────────────────────────
export function Layout() {
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled,       setScrolled]       = useState(false);

  const location  = useLocation();
  const navigate  = useNavigate();
  const { user, signOut, loading } = useAuth();
  const navRef = useRef<HTMLElement>(null);

  const isDashboard = location.pathname.startsWith("/dashboard");

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const toggleDropdown = (name: string) =>
    setActiveDropdown((prev) => (prev === name ? null : name));

  const closeDropdown = () => setActiveDropdown(null);

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── Top info bar ── */}
      <TopBar />

      {/* ── Main navbar ── */}
      <nav
        ref={navRef}
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: GREEN,
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.25)" : "none",
          borderBottom: `2px solid ${GOLD}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Nationwide International Exports – Home">
              <LogoMark />
              <Wordmark />
            </Link>

            {/* Desktop nav links */}
            <DesktopNav
              activeDropdown={activeDropdown}
              currentPath={location.pathname}
              onToggle={toggleDropdown}
              onClose={closeDropdown}
              user={!loading ? user : null}
              isDashboard={isDashboard}
            />

            {/* Auth / hamburger */}
            <NavActions
              user={!loading ? user : null}
              loading={loading}
              mobileOpen={mobileOpen}
              onToggleMobile={() => setMobileOpen((o) => !o)}
              onSignOut={handleSignOut}
            />
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <MobileMenu
            user={!loading ? user : null}
            loading={loading}
            currentPath={location.pathname}
            onClose={() => setMobileOpen(false)}
            onSignOut={handleSignOut}
          />
        )}
      </nav>

      {/* ── Page content ── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── AI Support Chat ── */}
      <SupportChat />
    </div>
  );
}