import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, ChevronRight, Coffee, Minimize2 } from "lucide-react";

type Role = "bot" | "user";
interface Message { id: number; role: Role; text: string; time: string; options?: string[]; }

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

// ── Knowledge Base ─────────────────────────────────────────────────────────────
const KB: Array<{ keys: string[]; answer: string; options?: string[] }> = [
  {
    keys: ["hello", "hi", "hey", "good morning", "good afternoon", "start", "help"],
    answer: "👋 Hello! Welcome to **Nationwide International Exports** support. I'm here to help you with our platform.\n\nWhat can I assist you with today?",
    options: ["Products & Grades", "How to Buy", "Auctions", "Export Services", "Pricing & Payment", "Shipping & Delivery", "Registration", "Contact Team"],
  },
  {
    keys: ["product", "coffee", "tea", "grade", "aa", "ab", "bop", "gfop", "catalogue", "catalog", "variety"],
    answer: "☕ We offer **60 premium products** from 12 Kenyan regions:\n\n**Coffee Grades:**\n• AA – Largest, highest quality (screen 18+)\n• AB – Excellent quality, most common export\n• PB – Peaberry, unique single-seed bean\n• C – Budget-friendly commercial grade\n\n**Tea Grades:**\n• BOP / BOP1 – Broken Orange Pekoe (CTC)\n• BOPF – Fine broken grade\n• OP / GFOP – Whole leaf, premium orthodox\n• Special – Purple tea, white tea, green tea\n\nAll products originate exclusively from Kenya 🇰🇪",
    options: ["Which region is best?", "How to order?", "Minimum order quantity", "Back to menu"],
  },
  {
    keys: ["region", "nyeri", "kericho", "meru", "kirinyaga", "nandi", "embu", "limuru", "kiambu", "kisii", "murang", "mt kenya"],
    answer: "📍 Our products come from Kenya's **top 12 growing regions**:\n\n☕ **Best for Coffee:**\n• Nyeri – Bright acidity, blackcurrant notes\n• Kirinyaga – Complex, wine-like finish\n• Murang'a – Balanced, citrus notes\n• Mt. Kenya – High altitude specialty\n• Kiambu – Classic Kenyan brightness\n\n🍃 **Best for Tea:**\n• Kericho – World-famous CTC black tea\n• Nandi Hills – Premium orthodox grades\n• Kisii – Purple & specialty teas\n• Limuru – Cooler climate, delicate whites\n\nAll regions have KEBS certification.",
    options: ["Tell me about coffee grades", "How to buy?", "Back to menu"],
  },
  {
    keys: ["buy", "order", "purchase", "how to", "process", "step"],
    answer: "🛒 **How to Buy on Our Platform:**\n\n1️⃣ **Register** – Create a free Buyer account\n2️⃣ **Browse** – Explore 60+ Kenyan products\n3️⃣ **Filter** – By type, grade, region, price\n4️⃣ **Select** – Choose your product & quantity\n5️⃣ **Request Quote** – Or buy at listed price\n6️⃣ **Payment** – Secure international transfer\n7️⃣ **Documentation** – We handle all paperwork\n8️⃣ **Shipment** – FOB Mombasa or CIF destination\n\nMinimum order quantities vary by product (50kg–1,000 lbs).",
    options: ["Minimum order quantity", "Payment methods", "Shipping options", "Back to menu"],
  },
  {
    keys: ["minimum", "min order", "quantity", "moq", "how much", "kg", "lbs", "pound"],
    answer: "📦 **Minimum Order Quantities:**\n\n**Tea:**\n• Premium / Special grades – 50–100 kg\n• Orthodox whole leaf – 100–200 kg\n• CTC / BOP grades – 250–500 kg\n\n**Coffee:**\n• PB / Specialty – 250–500 lbs\n• AA / AB – 500–1,000 lbs\n• Commercial grades – 1,000+ lbs\n\nSample orders (5–10 kg/lbs) available for qualified buyers. Contact our trade team for flexible quantities on long-term contracts.",
    options: ["How to order?", "Pricing", "Contact trade team", "Back to menu"],
  },
  {
    keys: ["auction", "bid", "live", "gavel", "lot", "bidding", "reserve"],
    answer: "🔨 **Live Auction System:**\n\nOur platform hosts **real-time coffee & tea auctions** modelled on the Mombasa auction system.\n\n📅 **Schedule:** Auctions run Mon–Fri, twice daily\n⏱️ **Duration:** 30–90 minutes per session\n🏷️ **Lots:** 10–50 lots per session\n📊 **Min bid increments:** $0.05/lb or $0.10/kg\n\n**To participate:**\n1. Register & complete KYC verification\n2. Fund your bid escrow account\n3. Join any scheduled auction\n4. Bid on lots in real time\n5. Win & complete settlement within 48 hrs",
    options: ["How to register?", "Payment for auctions", "Current auction schedule", "Back to menu"],
  },
  {
    keys: ["export", "service", "documentation", "certificate", "customs", "shipping service", "exporter hub", "compliance"],
    answer: "🚢 **Export Services We Provide:**\n\n✅ Coffee Board of Kenya export permits\n✅ Phytosanitary certificates (KEPHIS)\n✅ KEBS quality certification\n✅ ICO certificates of origin\n✅ Packing lists & commercial invoices\n✅ Bill of lading coordination\n✅ Customs clearance (Mombasa Port)\n✅ EUDR deforestation compliance docs\n✅ Organic / Rainforest Alliance paperwork\n\nWe work with all major Incoterms: FOB, CIF, DAP, DDP\n\n⏱️ Processing time: 3–7 business days",
    options: ["What is FOB vs CIF?", "How long does shipping take?", "Pricing for export services", "Back to menu"],
  },
  {
    keys: ["fob", "cif", "ddp", "dap", "incoterm", "who pays", "freight", "insurance"],
    answer: "📋 **Key Incoterms Explained:**\n\n🔵 **FOB (Free on Board) Mombasa**\n→ We load onto vessel. You pay freight & insurance from Mombasa. Most common.\n\n🟡 **CIF (Cost, Insurance, Freight)**\n→ We pay freight & insurance to your destination port. Risk transfers at origin.\n\n🟢 **DAP (Delivered at Place)**\n→ We deliver to your door. You pay import duties.\n\n🔴 **DDP (Delivered Duty Paid)**\n→ Fully delivered, all costs paid. Premium option.\n\n**Recommendation:** FOB for experienced importers; DDP for new buyers.",
    options: ["How long does shipping take?", "Export services", "Contact team for quote", "Back to menu"],
  },
  {
    keys: ["shipping", "delivery", "transit", "days", "how long", "arrive", "port", "mombasa"],
    answer: "🌍 **Shipping & Transit Times:**\n\n🇺🇸 **USA (East Coast):** 25–35 days\n🇺🇸 **USA (West Coast):** 30–40 days\n🇬🇧 **UK:** 20–28 days\n🇩🇪 **Germany / Netherlands:** 22–30 days\n🇦🇺 **Australia:** 25–35 days\n🇯🇵 **Japan:** 20–28 days\n\n📦 **Shipping modes:**\n• FCL (Full Container Load) – 20ft or 40ft\n• LCL (Less than Container Load) – for smaller orders\n• Air freight – 5–7 days (premium, specialty lots)\n\nAll shipments tracked via our platform dashboard.",
    options: ["Export documentation", "Incoterms explained", "Back to menu"],
  },
  {
    keys: ["price", "pricing", "cost", "rate", "per kg", "per lb", "how much", "charge", "fee"],
    answer: "💰 **Product Pricing (USD):**\n\n**Coffee:**\n• Grade C – $2.80–$3.50/lb\n• Grade AB – $4.50–$5.50/lb\n• Grade AA – $5.50–$7.00/lb\n• PB Peaberry – $6.00–$8.50/lb\n\n**Tea:**\n• CTC / BOP – $6.50–$10.00/kg\n• Orthodox whole leaf – $11.00–$18.00/kg\n• Specialty / Purple Tea – $15.00–$24.00/kg\n• White Tea – $20.00–$28.00/kg\n\n💱 Prices shown in your selected currency (use the currency switcher in the top bar).\n\nPrices are updated weekly based on Mombasa auction benchmarks.",
    options: ["How to buy?", "Payment methods", "Get a quote", "Back to menu"],
  },
  {
    keys: ["payment", "pay", "transfer", "wire", "bank", "swift", "letter of credit", "lc", "invoice"],
    answer: "💳 **Payment Methods Accepted:**\n\n🏦 **Bank Wire Transfer (SWIFT)**\nMost common for B2B trade. Details provided after order confirmation.\n\n📄 **Letter of Credit (L/C)**\nFor large orders ($50,000+). We accept irrevocable L/Cs from top-rated banks.\n\n💻 **Platform Escrow**\nFor auctions – funds held securely until shipment confirmed.\n\n🕐 **Payment terms:**\n• Spot market: 50% advance, 50% before shipment\n• Regular buyers: Net-30 after credit approval\n• Auctions: Full payment within 48 hours of winning\n\nAll transactions are in USD, EUR, or GBP.",
    options: ["How to order?", "Auction process", "Back to menu"],
  },
  {
    keys: ["register", "sign up", "signup", "account", "create", "join", "new user"],
    answer: "📝 **How to Register:**\n\n1. Click **\"Get Started\"** in the top navigation\n2. Choose your role:\n   • 🌱 Farmer – List & sell your produce\n   • 🛒 Buyer – Purchase coffee & tea\n   • 📦 Exporter – Manage shipments\n   • ⚙️ Admin – Platform management\n3. Enter your name, email & password\n4. Account is instantly activated\n\n✅ Registration is **100% free**\n📧 All emails are verified automatically\n🔒 Your data is secured with Supabase Auth",
    options: ["What is a buyer account?", "Farmer registration", "Back to menu"],
  },
  {
    keys: ["farmer", "producer", "smallholder", "cooperative", "sell", "list product", "upload"],
    answer: "🌱 **For Farmers & Producers:**\n\nJoin 2,500+ Kenyan farmers already on the platform.\n\n**What you can do:**\n✅ List your coffee & tea products\n✅ Set your own prices or offer for auction\n✅ Get verified quality certifications\n✅ Access global buyers in 45+ countries\n✅ Receive payments in KES or USD\n✅ Track your sales & revenue\n\n**Supported cooperatives:**\nKTDA members, New KCC, and independent estates are all welcome.\n\n**Requirements:** Valid business registration, KEBS product certification.",
    options: ["How to register?", "What documentation needed?", "Contact our team", "Back to menu"],
  },
  {
    keys: ["contact", "team", "email", "phone", "call", "speak", "human", "agent", "person", "reach"],
    answer: "📞 **Contact Our Trade Team:**\n\n🇰🇪 **Nairobi HQ (Primary)**\n📍 Westlands Business Park, Waiyaki Way\n📞 +254 700 000 000\n📧 trade@nieexports.com\n⏰ Mon–Fri, 8am–6pm EAT\n\n🇰🇪 **Mombasa Port Office**\n📞 +254 720 000 001\n📧 mombasa@nieexports.com\n⏰ Mon–Sat, 7am–7pm EAT\n\n🇺🇸 **New York (USA)**\n📞 +1 212 000 0000\n📧 usa@nieexports.com\n⏰ Mon–Fri, 9am–5pm EST\n\n**Response times:**\n• General inquiries: within 24 hours\n• Trade questions: same business day\n• Export docs: within 4 hours",
    options: ["Back to menu"],
  },
  {
    keys: ["certification", "organic", "rainforest", "fair trade", "kebs", "phytosanitary", "kcb", "kephis"],
    answer: "🏆 **Certifications We Handle:**\n\n**Mandatory (all exports):**\n• KEBS – Kenya Bureau of Standards quality mark\n• KEPHIS – Phytosanitary health certificate\n• KCB – Coffee Board of Kenya export permit\n• ICO – International Coffee Organization cert\n\n**Premium / Optional:**\n• Rainforest Alliance (RA)\n• UTZ / SAN certification\n• Organic (IFOAM accredited body)\n• EUDR Deforestation Compliance\n• Fair Trade USA\n\n⏱️ Typical certification processing: 3–5 business days\n💰 Certification fees vary by type – contact us for quote.",
    options: ["Export services", "Documentation process", "Back to menu"],
  },
  {
    keys: ["intelligence", "market", "price data", "analytics", "report", "trend", "forecast"],
    answer: "📊 **Market Intelligence Features:**\n\nOur Market Intelligence hub provides:\n\n📈 **Real-time price tracking** – Daily Mombasa auction prices\n🌍 **Global demand analysis** – Import trends by country\n☁️ **Weather & crop forecasting** – Kenya growing region data\n📉 **Price alerts** – Email/SMS when your target price is hit\n📋 **Weekly market reports** – Sent to your inbox\n🔍 **Grade comparison tools** – Historical price differentials\n\nAvailable to all registered users.\nPremium analytics available for Exporter & Buyer accounts.",
    options: ["How to register?", "Back to menu"],
  },
  {
    keys: ["about", "company", "who", "founded", "team", "ceo", "stanley", "gerald", "mary", "frankline"],
    answer: "🏢 **About Nationwide International Exports:**\n\nFounded in **2026**, we are Kenya's leading digital platform for premium coffee & tea export.\n\n**Our Leadership Team:**\n👨‍💼 **Stanley Kamau** – CEO\n👨‍💼 **Gerald Njoroge** – COO\n👩‍💼 **Mary Njoroge** – HR Director\n💻 **Mobisa Frankline** – IT Officer & Digital Marketer\n\n**What we do:**\n• Connect Kenyan farmers with global buyers\n• Facilitate transparent live auctions\n• Handle full export documentation\n• Provide market intelligence & analytics\n\n🌍 Serving 45+ countries worldwide\n🇰🇪 Headquartered in Nairobi, Kenya",
    options: ["Contact team", "Our products", "Back to menu"],
  },
  {
    keys: ["thanks", "thank you", "great", "awesome", "helpful", "perfect", "good", "bye", "goodbye"],
    answer: "😊 You're very welcome! It was a pleasure assisting you.\n\nFeel free to come back anytime you need help. Our team is also available at **trade@nieexports.com** for detailed inquiries.\n\n☕ Happy trading!",
    options: ["Back to menu"],
  },
];

function getResponse(input: string): { answer: string; options?: string[] } {
  const lower = input.toLowerCase();
  for (const entry of KB) {
    if (entry.keys.some(k => lower.includes(k))) {
      return { answer: entry.answer, options: entry.options };
    }
  }
  return {
    answer: "I'm not sure about that specific question. Let me connect you to the right resource.\n\nYou can:\n• 📧 Email us at **trade@nieexports.com**\n• 📞 Call **+254 700 000 000**\n• 📝 Use our Contact page for detailed inquiries\n\nOr try asking me about products, auctions, shipping, pricing, or registration.",
    options: ["Products & Grades", "How to Buy", "Auctions", "Contact Team", "Back to menu"],
  };
}

function formatBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  );
}

function renderMessage(text: string) {
  return text.split("\n").map((line, i) => (
    <span key={i} className="block">{formatBold(line)}{i < text.split("\n").length - 1 && <br />}</span>
  ));
}

let msgId = 0;

const WELCOME: Message = {
  id: msgId++,
  role: "bot",
  text: "👋 Hello! Welcome to **Nationwide International Exports** support.\n\nI'm your AI trade assistant. Ask me anything about our products, auctions, shipping, pricing, or export services.",
  time: now(),
  options: ["Products & Grades", "How to Buy", "Auctions", "Export Services", "Pricing & Payment", "Shipping & Delivery", "Registration", "Contact Team"],
};

export function SupportChat() {
  const [open, setOpen]       = useState(false);
  const [minimised, setMin]   = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput]     = useState("");
  const [typing, setTyping]   = useState(false);
  const [unread, setUnread]   = useState(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setMin(false);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  const addBotMessage = (text: string, options?: string[]) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { id: msgId++, role: "bot", text, time: now(), options }]);
      if (!open) setUnread(n => n + 1);
    }, 900 + Math.random() * 500);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { id: msgId++, role: "user", text: trimmed, time: now() }]);
    setInput("");
    const { answer, options } = getResponse(trimmed);
    addBotMessage(answer, options);
  };

  const handleOption = (opt: string) => {
    if (opt === "Back to menu") {
      setMessages(prev => [...prev, { id: msgId++, role: "user", text: opt, time: now() }]);
      addBotMessage(WELCOME.text, WELCOME.options);
    } else {
      sendMessage(opt);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[400]">
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="relative group flex items-center gap-2 pl-3 pr-4 sm:pl-4 sm:pr-5 py-3 rounded-full text-white font-bold shadow-2xl transition-all hover:scale-105 active:scale-95"
            style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", boxShadow: "0 8px 32px rgba(11,61,40,0.45)" }}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline" style={{ fontSize: "0.875rem" }}>Support Chat</span>
            {unread > 0 && (
              <span className="absolute -top-1.5 -right-1 w-5 h-5 rounded-full bg-[#C8920A] text-white flex items-center justify-center font-bold" style={{ fontSize: "0.68rem" }}>
                {unread}
              </span>
            )}
            <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: "#0B3D28" }} />
          </button>
        )}
      </div>

      {/* Chat Window */}
      {open && (
        <div
          className={`fixed z-[400] flex flex-col rounded-none sm:rounded-2xl overflow-hidden transition-all duration-300 ${minimised ? "h-14" : "h-full sm:h-[580px] sm:max-h-[90vh]"}`}
          style={{
            width: "100%",
            maxWidth: "420px",
            right: 0,
            bottom: 0,
            left: "auto",
            background: "#FFFFFF",
            boxShadow: "0 24px 72px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.12)",
            border: "1px solid rgba(200,146,10,0.15)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 shrink-0"
            style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)", cursor: minimised ? "pointer" : "default" }}
            onClick={() => minimised && setMin(false)}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(200,146,10,0.2)", border: "1.5px solid rgba(200,146,10,0.4)" }}>
                <Bot className="w-5 h-5 text-[#C8920A]" />
              </div>
              <div>
                <p className="text-white font-bold" style={{ fontSize: "0.875rem" }}>NIE Support AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] animate-pulse" />
                  <span className="text-white/60" style={{ fontSize: "0.68rem" }}>Online · Typically replies instantly</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => { e.stopPropagation(); setMin(m => !m); }}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Powered by */}
          {!minimised && (
            <div className="flex items-center justify-center gap-1.5 py-1.5 shrink-0" style={{ background: "rgba(200,146,10,0.06)", borderBottom: "1px solid rgba(200,146,10,0.1)" }}>
              <Coffee className="w-3 h-3 text-[#C8920A]" />
              <span className="text-[#7D6B58] uppercase tracking-widest" style={{ fontSize: "0.58rem", fontWeight: 700 }}>Nationwide International Exports · AI Assistant</span>
            </div>
          )}

          {/* Messages */}
          {!minimised && (
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ background: "#F8F4EE" }}>
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                  {msg.role === "bot" && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#0B3D28" }}>
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div className="max-w-[82%]">
                    <div
                      className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                      style={{
                        background: msg.role === "user" ? "linear-gradient(135deg, #0B3D28, #1A5C47)" : "#FFFFFF",
                        color: msg.role === "user" ? "white" : "#1A1108",
                        borderBottomRightRadius: msg.role === "user" ? "4px" : "16px",
                        borderBottomLeftRadius: msg.role === "bot" ? "4px" : "16px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                      }}
                    >
                      {renderMessage(msg.text)}
                    </div>

                    {/* Quick-reply options */}
                    {msg.options && msg.options.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => handleOption(opt)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-full font-semibold text-[#0B3D28] hover:text-white transition-all hover:scale-105"
                            style={{
                              fontSize: "0.72rem",
                              background: "#FFFFFF",
                              border: "1.5px solid rgba(11,61,40,0.2)",
                              boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                            }}
                            onMouseEnter={e => (e.currentTarget.style.background = "#0B3D28")}
                            onMouseLeave={e => (e.currentTarget.style.background = "#FFFFFF")}
                          >
                            <ChevronRight className="w-3 h-3" /> {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    <p className="text-[#7D6B58] mt-1" style={{ fontSize: "0.6rem" }}>{msg.time}</p>
                  </div>

                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "linear-gradient(135deg, #C8920A, #E8B830)" }}>
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: "#0B3D28" }}>
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white" style={{ borderBottomLeftRadius: "4px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map(i => (
                        <span
                          key={i}
                          className="w-2 h-2 rounded-full bg-[#0B3D28] animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s`, opacity: 0.6 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
          )}

          {/* Input */}
          {!minimised && (
            <div className="px-4 py-3 shrink-0 bg-white" style={{ borderTop: "1px solid rgba(139,85,35,0.1)" }}>
              <form
                onSubmit={e => { e.preventDefault(); sendMessage(input); }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-2.5 rounded-xl outline-none text-sm text-[#1A1108]"
                  style={{ background: "#F8F4EE", border: "1.5px solid rgba(139,85,35,0.15)", fontSize: "0.875rem" }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                  style={{ background: "linear-gradient(135deg, #0B3D28, #1A5C47)" }}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <p className="text-center text-[#7D6B58] mt-2" style={{ fontSize: "0.6rem" }}>
                AI assistant · For urgent matters call +254 700 000 000
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}