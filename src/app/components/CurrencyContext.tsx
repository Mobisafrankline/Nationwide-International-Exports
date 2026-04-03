import { createContext, useContext, useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export const CURRENCIES = [
  { code: "USD", symbol: "$",   name: "US Dollar",           rate: 1       },
  { code: "EUR", symbol: "€",   name: "Euro",                rate: 0.92    },
  { code: "GBP", symbol: "£",   name: "British Pound",       rate: 0.79    },
  { code: "KES", symbol: "KSh", name: "Kenyan Shilling",     rate: 129.5   },
  { code: "AUD", symbol: "A$",  name: "Australian Dollar",   rate: 1.53    },
  { code: "CAD", symbol: "C$",  name: "Canadian Dollar",     rate: 1.36    },
  { code: "JPY", symbol: "¥",   name: "Japanese Yen",        rate: 149.8   },
  { code: "CHF", symbol: "Fr",  name: "Swiss Franc",         rate: 0.90    },
  { code: "SGD", symbol: "S$",  name: "Singapore Dollar",    rate: 1.35    },
  { code: "AED", symbol: "AED", name: "UAE Dirham",          rate: 3.67    },
];

export type CurrencyOption = typeof CURRENCIES[number];

interface CurrencyContextType {
  currency: CurrencyOption;
  setCurrency: (c: CurrencyOption) => void;
  format: (usdAmount: number, decimals?: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyOption>(CURRENCIES[0]);

  const format = (usdAmount: number, decimals?: number) => {
    const converted = usdAmount * currency.rate;
    const noDecimals = currency.code === "JPY" || currency.code === "KES";
    const dp = decimals !== undefined ? decimals : noDecimals ? 0 : 2;
    const formatted = noDecimals
      ? Math.round(converted).toLocaleString()
      : converted.toFixed(dp);
    return `${currency.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}

/** Compact dropdown for embedding in the navbar */
export function CurrencySelector({ dark = false }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const textColor   = dark ? "text-white/70 hover:text-white" : "text-[#7D6B58] hover:text-[#0B3D28]";
  const dropBg      = "bg-white";
  const dropBorder  = "border border-[rgba(200,146,10,0.18)]";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all text-xs font-semibold ${textColor}`}
        style={{ letterSpacing: "0.02em" }}
      >
        <span>{currency.symbol}</span>
        <span>{currency.code}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className={`absolute right-0 top-full mt-1.5 w-52 rounded-xl overflow-hidden z-[200] ${dropBg} ${dropBorder}`}
          style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.16)" }}
        >
          <div className="px-3 py-2" style={{ background: "#0B3D28" }}>
            <p className="text-white/60 uppercase tracking-widest" style={{ fontSize: "0.58rem", fontWeight: 700 }}>Select Currency</p>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                onClick={() => { setCurrency(c); setOpen(false); }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-[#F8F4EE] transition-colors ${
                  c.code === currency.code ? "bg-[#F8F4EE]" : ""
                }`}
              >
                <span className="font-semibold text-[#1A1108]" style={{ fontSize: "0.83rem" }}>
                  {c.name}
                </span>
                <span
                  className="font-bold ml-2 shrink-0"
                  style={{ fontSize: "0.78rem", color: c.code === currency.code ? "#C8920A" : "#7D6B58" }}
                >
                  {c.symbol} {c.code}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
