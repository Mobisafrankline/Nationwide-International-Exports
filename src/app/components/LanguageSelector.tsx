import { useState, useEffect, useRef } from "react";
import { ChevronDown, Languages } from "lucide-react";

const LANGUAGES = [
  { code: "en",    name: "English",    native: "English",    flag: "🇬🇧" },
  { code: "fr",    name: "French",     native: "Français",   flag: "🇫🇷" },
  { code: "es",    name: "Spanish",    native: "Español",    flag: "🇪🇸" },
  { code: "zh-CN", name: "Chinese",    native: "中文",        flag: "🇨🇳" },
  { code: "ar",    name: "Arabic",     native: "العربية",    flag: "🇸🇦" },
  { code: "sw",    name: "Swahili",    native: "Kiswahili",  flag: "🇰🇪" },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

function injectGoogleTranslate() {
  if (document.getElementById("gt-script")) return;
  window.googleTranslateElementInit = () => {
    if (!window.google?.translate?.TranslateElement) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: "en,fr,es,zh-CN,ar,sw",
        autoDisplay: false,
      },
      "google_translate_element"
    );
  };
  const script = document.createElement("script");
  script.id = "gt-script";
  script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}

function triggerGoogleTranslate(langCode: string) {
  // Reset to English first if switching back
  if (langCode === "en") {
    // Remove googtrans cookies and reload
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname}`;
    window.location.reload();
    return;
  }
  // Set cookie for Google Translate
  const cookieVal = `/en/${langCode}`;
  document.cookie = `googtrans=${cookieVal}; path=/`;
  document.cookie = `googtrans=${cookieVal}; path=/; domain=.${window.location.hostname}`;

  // Try direct widget change first
  const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
  if (select) {
    select.value = langCode;
    select.dispatchEvent(new Event("change"));
  } else {
    // Widget not ready — reload so cookie takes effect
    window.location.reload();
  }
}

function getActiveLanguage(): string {
  const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
  return match ? match[1] : "en";
}

export function LanguageSelector({ dark = false }: { dark?: boolean }) {
  const [open, setOpen]         = useState(false);
  const [current, setCurrent]   = useState("en");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    injectGoogleTranslate();
    setCurrent(getActiveLanguage());
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const activeLang = LANGUAGES.find(l => l.code === current) || LANGUAGES[0];
  const textColor  = dark ? "text-white/70 hover:text-white" : "text-[#7D6B58] hover:text-[#0B3D28]";

  const handleSelect = (code: string) => {
    setOpen(false);
    setCurrent(code);
    triggerGoogleTranslate(code);
  };

  return (
    <>
      {/* Hidden Google Translate mount point */}
      <div id="google_translate_element" style={{ display: "none" }} />

      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen(o => !o)}
          className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all text-xs font-semibold ${textColor}`}
          style={{ letterSpacing: "0.02em" }}
          title="Change Language"
        >
          <Languages className="w-3 h-3" />
          <span>{activeLang.flag}</span>
          <span className="hidden sm:inline">{activeLang.native}</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>

        {open && (
          <div
            className="absolute right-0 top-full mt-1.5 w-52 rounded-xl overflow-hidden z-[200] bg-white"
            style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.18)", border: "1px solid rgba(200,146,10,0.18)" }}
          >
            <div className="px-3 py-2" style={{ background: "#0B3D28" }}>
              <p className="text-white/60 uppercase tracking-widest flex items-center gap-1.5" style={{ fontSize: "0.58rem", fontWeight: 700 }}>
                <Languages className="w-3 h-3" /> Select Language
              </p>
            </div>
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#F8F4EE] transition-colors ${lang.code === current ? "bg-[#F8F4EE]" : ""}`}
              >
                <span className="text-lg">{lang.flag}</span>
                <div>
                  <p className="font-semibold text-[#1A1108]" style={{ fontSize: "0.83rem" }}>{lang.native}</p>
                  <p className="text-[#7D6B58]" style={{ fontSize: "0.68rem" }}>{lang.name}</p>
                </div>
                {lang.code === current && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#C8920A]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Global style to hide Google Translate bar */}
      <style>{`
        .goog-te-banner-frame, .goog-te-balloon-frame { display: none !important; }
        body { top: 0 !important; }
        .skiptranslate { display: none !important; }
        iframe.goog-te-menu-frame { box-shadow: none !important; }
      `}</style>
    </>
  );
}
