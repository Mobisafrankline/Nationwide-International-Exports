import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, Mail, Lock, User, Building2, Coffee, Leaf, Tractor, ShoppingCart, PackageCheck, ShieldCheck, AlertCircle, CheckCircle } from "lucide-react";
import { useAuth } from "./AuthContext";

const roles = [
  { key: "farmer", label: "Farmer", icon: Tractor, desc: "List your produce", dashPath: "/dashboard/farmer" },
  { key: "buyer", label: "Buyer", icon: ShoppingCart, desc: "Source premium lots", dashPath: "/dashboard/buyer" },
  { key: "exporter", label: "Exporter", icon: PackageCheck, desc: "Manage exports", dashPath: "/dashboard/exporter" },
  { key: "admin", label: "Admin", icon: ShieldCheck, desc: "Platform admin", dashPath: "/dashboard/admin" },
];

export function AuthPage() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("buyer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    company: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMsg("");

    if (mode === "forgot") {
      // Simulate forgot password (Supabase sendPasswordResetEmail would go here)
      setSuccessMsg("If an account exists for this email, you'll receive a password reset link shortly.");
      setLoading(false);
      return;
    }

    if (mode === "login") {
      const result = await signIn(form.email, form.password);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }
      // Redirect to appropriate dashboard
      const currentRole = role; // the selected role matters for redirect
      const dashRole = roles.find((r) => r.key === currentRole)?.dashPath || "/dashboard/buyer";
      navigate(dashRole);
    } else {
      // Register
      if (!form.name.trim()) {
        setError("Please enter your full name.");
        setLoading(false);
        return;
      }
      const result = await signUp(form.email, form.password, form.name, form.company, role);
      if (result.error) {
        setError(result.error);
        setLoading(false);
        return;
      }
      const dashRole = roles.find((r) => r.key === role)?.dashPath || "/dashboard/buyer";
      navigate(dashRole);
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-[calc(100vh-120px)] flex items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #081F16 0%, #0B3D28 60%, #0d4d33 100%)" }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(#C8920A 1px, transparent 1px), linear-gradient(90deg, #C8920A 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform hover:scale-105"
              style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)", boxShadow: "0 8px 24px rgba(200,146,10,0.4)" }}
            >
              <Coffee className="w-7 h-7 text-white" />
            </div>
          </Link>
          <h1 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", fontWeight: 700 }}>
            {mode === "login" ? "Welcome Back" : mode === "register" ? "Join the Platform" : "Reset Password"}
          </h1>
          <p className="text-white/50 mt-1" style={{ fontSize: "0.9rem" }}>
            {mode === "login"
              ? "Sign in to your Nationwide account"
              : mode === "register"
              ? "Start trading coffee & tea globally"
              : "We'll send you a secure reset link"}
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6"
          style={{ background: "#FFFFFF", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}
        >
          <form onSubmit={handleSubmit}>
            {/* Role selector (register only) */}
            {mode === "register" && (
              <div className="mb-5">
                <label className="block mb-2 text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.65rem", fontWeight: 700 }}>
                  I am a
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {roles.map((r) => (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => setRole(r.key)}
                      className={`flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 transition-all text-left ${
                        role === r.key
                          ? "border-[#0B3D28] bg-[#0B3D28]/5"
                          : "border-transparent bg-[#F8F4EE] hover:border-[#0B3D28]/20"
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: role === r.key ? "#0B3D28" : "rgba(11,61,40,0.1)" }}
                      >
                        <r.icon className={`w-4 h-4 ${role === r.key ? "text-white" : "text-[#0B3D28]"}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.82rem" }}>{r.label}</p>
                        <p className="text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>{r.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Full name (register only) */}
            {mode === "register" && (
              <div className="mb-4">
                <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58]" />
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    type="text"
                    placeholder="John Mwangi"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all"
                    style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                  />
                </div>
              </div>
            )}

            {/* Company (register only) */}
            {mode === "register" && (
              <div className="mb-4">
                <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Company / Farm Name</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58]" />
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    type="text"
                    placeholder="Sunrise Coffee Farms Ltd"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all"
                    style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Email Address *</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58]" />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="you@company.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all"
                  style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                />
              </div>
            </div>

            {/* Password */}
            {mode !== "forgot" && (
              <div className="mb-4">
                <label className="block mb-1.5 text-[#7D6B58]" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
                  Password {mode === "register" && <span className="text-[#7D6B58]/60">(min. 6 characters)</span>}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7D6B58]" />
                  <input
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl outline-none transition-all"
                    style={{ border: "1.5px solid rgba(139,85,35,0.2)", background: "#F8F4EE", fontSize: "0.875rem" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D6B58] hover:text-[#1A1108]"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot password link */}
            {mode === "login" && (
              <div className="flex justify-end mb-5">
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-[#0B3D28] hover:text-[#C8920A] transition-colors"
                  style={{ fontSize: "0.8rem", fontWeight: 600 }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 mb-4 px-3 py-2.5 rounded-xl" style={{ background: "rgba(198,40,40,0.07)", border: "1px solid rgba(198,40,40,0.2)" }}>
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-red-700" style={{ fontSize: "0.82rem" }}>{error}</p>
              </div>
            )}

            {/* Success */}
            {successMsg && (
              <div className="flex items-start gap-2 mb-4 px-3 py-2.5 rounded-xl" style={{ background: "rgba(11,61,40,0.07)", border: "1px solid rgba(11,61,40,0.2)" }}>
                <CheckCircle className="w-4 h-4 text-[#0B3D28] shrink-0 mt-0.5" />
                <p className="text-[#0B3D28]" style={{ fontSize: "0.82rem" }}>{successMsg}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-bold transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", fontSize: "0.95rem", boxShadow: "0 4px 16px rgba(11,61,40,0.3)" }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {mode === "login" ? "Signing In..." : mode === "register" ? "Creating Account..." : "Sending..."}
                </>
              ) : (
                mode === "login" ? "Sign In" : mode === "register" ? "Create Account" : "Send Reset Link"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(139,85,35,0.12)" }} />
            <span className="text-[#7D6B58]" style={{ fontSize: "0.72rem" }}>OR</span>
            <div className="flex-1 h-px" style={{ background: "rgba(139,85,35,0.12)" }} />
          </div>

          {/* Social Buttons (UI only) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium transition-colors"
              style={{ border: "1.5px solid rgba(139,85,35,0.15)", background: "#F8F4EE", fontSize: "0.82rem", color: "#1A1108" }}
            >
              <span>🌐</span> Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium transition-colors"
              style={{ border: "1.5px solid rgba(139,85,35,0.15)", background: "#F8F4EE", fontSize: "0.82rem", color: "#1A1108" }}
            >
              <Leaf className="w-3.5 h-3.5 text-[#0B3D28]" /> LinkedIn
            </button>
          </div>

          {/* Switch mode */}
          <div className="text-center mt-5 pt-5" style={{ borderTop: "1px solid rgba(139,85,35,0.1)", fontSize: "0.85rem" }}>
            {mode === "login" ? (
              <p className="text-[#7D6B58]">
                Don't have an account?{" "}
                <button type="button" onClick={() => { setMode("register"); setError(""); }} className="text-[#0B3D28] font-bold hover:text-[#C8920A] transition-colors">
                  Sign up free
                </button>
              </p>
            ) : mode === "register" ? (
              <p className="text-[#7D6B58]">
                Already have an account?{" "}
                <button type="button" onClick={() => { setMode("login"); setError(""); }} className="text-[#0B3D28] font-bold hover:text-[#C8920A] transition-colors">
                  Sign in
                </button>
              </p>
            ) : (
              <p className="text-[#7D6B58]">
                Remember your password?{" "}
                <button type="button" onClick={() => { setMode("login"); setError(""); }} className="text-[#0B3D28] font-bold hover:text-[#C8920A] transition-colors">
                  Back to sign in
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {["🔒 SSL Secured", "✅ Verified Platform", "🌍 45+ Countries"].map((item) => (
            <span key={item} className="text-white/30" style={{ fontSize: "0.7rem" }}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
