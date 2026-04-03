import { useState } from "react";

interface Step {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  dot: string;
  highlight?: boolean;
}

const steps: Step[] = [
  {
    id: "01",
    phase: "Cultivation",
    title: "Farm Cultivation & Harvesting",
    subtitle: "Kirinyaga · Nyeri · Murang'a · Kiambu · Kericho · Nandi",
    description:
      "Kenya's premium Arabica coffee and high-quality teas thrive at elevations of 1,400–2,700 m. Smallholder farmers and estates carefully tend their crops, hand-picking only the ripest cherries and tea leaves during the long and short rains.",
    details: [
      "Hand-picked at peak ripeness for superior flavour",
      "SL-28 & SL-34 for coffee; high-quality clones for tea",
      "Altitude-driven slow maturation enhances complexity",
      "Tea: strict two-leaves-and-a-bud standard on every flush",
    ],
    image: "https://images.unsplash.com/photo-1642613623908-25bdb332f44d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvZmZlZSUyMFF1YWxpdHklMjBDb250cm9sfGVufDB8fDB8fHww",
    imageAlt: "Kenyan coffee and tea farms on lush hillsides",
    dot: "#4ade80",
  },
  {
    id: "02",
    phase: "Processing",
    title: "Primary Processing",
    subtitle: "Washing Stations · Factories · Private Mills",
    description:
      "Freshly harvested coffee cherries and tea leaves are processed within hours. Coffee undergoes wet or dry processing, while tea is withered, rolled, oxidized, and dried to develop its signature flavour profiles.",
    details: [
      "Coffee: pulping, fermentation, and washing within 6–12 hours",
      "Tea: withering and rolling to release essential oils",
      "Careful grading separates premium lots (AA, AB, GFOP, BOP)",
      "Raised African beds for sun-drying coffee and controlled drying for tea",
    ],
    image: "https://images.unsplash.com/photo-1649616551649-06bbf4d11354?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Coffee washing station and tea processing factory in Kenya",
    dot: "#34d399",
  },
  {
    id: "03",
    phase: "Dry Milling & Grading",
    title: "Dry Milling & Grading",
    subtitle: "Nairobi · Thika · Ruiru · Kericho",
    description:
      "Coffee parchment is hulled and graded, while finished tea is sorted, cleaned, and packed. Kenya’s rigorous grading standards ensure consistent quality for both beverages before they reach the market.",
    details: [
      "Coffee: hulling, density grading, and colour sorting",
      "Tea: final sorting, grading, and blending preparation",
      "Electronic sorters reduce defects to industry-leading levels",
      "Vacuum-sealed or jute packaging to preserve freshness",
    ],
    image: "https://images.unsplash.com/photo-1599014100622-578963fc3f96?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlJTIwRHJ5JTIwTWlsbGluZyUyMCUyNiUyMEdyYWRpbmd8ZW58MHx8MHx8fDA%3D",
    imageAlt: "Dry milling and grading facility for coffee and tea in Kenya",
    dot: "#86efac",
  },
  {
    id: "04",
    phase: "Quality Control",
    title: "Cupping & Quality Certification",
    subtitle: "Licensed Liquoring Agents · SCA & ISO Standards",
    description:
      "Every lot undergoes rigorous quality assessment. Coffee is cupped using SCA protocol, while tea is evaluated by professional liquorers for liquor colour, aroma, taste, and strength.",
    details: [
      "Coffee: SCA cupping (aroma, flavour, acidity, body)",
      "Tea: professional tasting for briskness, strength & flavour",
      "Only top-scoring lots (80+ for coffee) qualify for premium export",
      "Full traceability and certification maintained throughout",
    ],
    image: "https://images.unsplash.com/photo-1589644890607-541f5001ee11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvZmZlZSUyMFF1YWxpdHklMjBDb250cm9sfGVufDB8fDB8fHww",
    imageAlt: "Professional cupping and tea tasting session in Kenya",
    dot: "#fde047",
  },
  {
    id: "05",
    phase: "Auction & Sale",
    title: "Auction & Market Access",
    subtitle: "Nairobi Coffee Exchange · Direct Sales · Private Treaty",
    description:
      "Premium Kenyan coffee is sold through the renowned Nairobi Coffee Exchange every Tuesday. High-quality tea is primarily sold via direct contracts and private treaty, giving buyers access to Kenya’s best lots.",
    details: [
      "Coffee: open-outcry auction at NCE every Tuesday",
      "Tea: direct sales and forward contracts with factories",
      "Transparent pricing that rewards quality and traceability",
      "NIE facilitates both auction and direct buyer-seller connections",
    ],
    image: "https://images.unsplash.com/photo-1690983330800-23dcb36c7bed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29mZmVlJTIwQXVjdGlvbiUyMCUyNiUyMFNhbGV8ZW58MHx8MHx8fDA%3D",
    imageAlt: "Nairobi Coffee Exchange auction and tea trading floor",
    dot: "#d1a216",
    highlight: true,
  },
  {
    id: "06",
    phase: "Export Docs",
    title: "Documentation & Export Logistics",
    subtitle: "Mombasa Port · JKIA Cargo Terminal",
    description:
      "Once sold, NIE manages the complete export process for both coffee and tea — from permits and certificates to containerisation and real-time tracking.",
    details: [
      "Coffee Board of Kenya and Tea Board permits issued promptly",
      "Phytosanitary, ICO, and origin certificates",
      "Flexible Incoterms (FOB, CIF, DDP) for global buyers",
      "Real-time shipment tracking through the NIE portal",
    ],
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900&q=85",
    imageAlt: "Container loading at Mombasa Port for coffee and tea export",
    dot: "#67e8f9",
  },
  {
    id: "07",
    phase: "Delivery",
    title: "Global Delivery & Traceability",
    subtitle: "USA · EU · Asia · Middle East — 45+ Countries",
    description:
      "NIE delivers premium Kenyan coffee and tea to roasters, packers, and distributors worldwide with complete farm-to-cup traceability.",
    details: [
      "Average 18–25 days sea freight from Mombasa",
      "Cold-chain options for premium whole-leaf tea",
      "QR-coded traceability on every bag and chest",
      "Flexible payment terms including LC and trade finance",
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=85",
    imageAlt: "International shipment of Kenyan coffee and tea",
    dot: "#a3e635",
  },
];

export function ProcessPage() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const scrollToStep = (index: number) => {
    setActiveStep(index);
    const element = document.getElementById(`step-${steps[index].id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen bg-[#0e2e1a] text-white font-serif">
      {/* Hero */}
      <div className="bg-gradient-to-b from-[#0c3d28] via-[#162e21] to-[#0e2e1a] py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-[#d1a216]/35 rounded-full px-5 py-2 text-[#d1a216] text-xs tracking-widest uppercase font-sans mb-8">
             From Seed to Sale — The NIE Export Journey
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            How Kenya&apos;s Coffee & Tea<br />
            <span className="text-[#c89309]">Reach the World</span>
          </h1>

          <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto mb-12">
            Seven transparent steps — from smallholder farms to international buyers — 
            showcasing Kenya’s world-class coffee and tea with full traceability and quality excellence.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden bg-[#0c3d28]">
            {[
              { n: "7", label: "Process Stages" },
              { n: "48h", label: "Harvest to Processing" },
              { n: "NCE + Direct", label: "Market Access" },
              { n: "45+", label: "Export Destinations" },
            ].map((stat, i) => (
              <div key={i} className={`p-6 ${i < 3 ? "border-r border-white/10" : ""}`}>
                <div className="text-4xl font-bold text-[#d1a216]">{stat.n}</div>
                <div className="text-white/60 text-xs mt-2 tracking-widest uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step Navigation Pills */}
      <div className="sticky top-0 z-40 bg-[#081f15]/95 backdrop-blur-md border-b border-white/10 py-4 px-6">
        <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {steps.map((step, i) => (
            <button
              key={step.id}
              onClick={() => scrollToStep(i)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap
                ${activeStep === i 
                  ? "bg-[#d1a216] text-[#081f15] font-bold shadow-md" 
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"}`}
            >
              <span className="font-mono font-bold">{step.id}</span>
              <span>{step.phase}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Steps */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {steps.map((step, i) => {
          const isActive = activeStep === i;
          const isOdd = i % 2 !== 0;

          return (
            <div
              key={step.id}
              id={`step-${step.id}`}
              className="flex gap-8 mb-20 group"
              onMouseEnter={() => setActiveStep(i)}
              onMouseLeave={() => setActiveStep(null)}
            >
              {/* Timeline Spine */}
              <div className="w-16 flex-shrink-0 flex flex-col items-center pt-8">
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all duration-300
                    ${isActive 
                      ? "bg-[#d1a216] border-[#d1a216] text-[#081f15]" 
                      : "bg-[#0c3d28] border-white/20 text-white/40"}`}
                >
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 w-px mt-3 transition-all duration-300 ${isActive ? "bg-[#d1a216]" : "bg-white/10"}`}
                  />
                )}
              </div>

              {/* Content Card */}
              <div
                className={`flex-1 rounded-3xl overflow-hidden border transition-all duration-300
                  ${isActive ? "border-[#d1a216]/50 shadow-2xl shadow-black/60" : "border-white/10"}
                  ${step.highlight ? "border-[#d1a216]/30 bg-[#0e3020]" : "bg-[#0c3228]"}`}
              >
                {step.highlight && (
                  <div className="bg-[#d1a216] text-[#081f15] text-center py-3 text-xs font-bold tracking-widest uppercase">
                    ⭐ Premium Kenyan Coffee & Tea Market Access
                  </div>
                )}

                <div className={`flex flex-col lg:flex-row ${isOdd ? "lg:flex-row-reverse" : ""}`}>
                  {/* Image Side */}
                  <div className="lg:w-5/12 relative overflow-hidden min-h-[320px] lg:min-h-[420px]">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-700 ${isActive ? "scale-105 opacity-90" : "scale-100 opacity-75"}`}
                    />
                  </div>

                  {/* Text Content */}
                  <div className="lg:w-7/12 p-10 lg:p-14">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: step.dot }} />
                        {step.phase}
                      </span>
                      <span className="text-white/40 font-mono text-xs">STEP {step.id}</span>
                    </div>

                    <h2 className="text-3xl font-bold leading-tight mb-2">{step.title}</h2>
                    <p className="text-[#d1a216] mb-8 text-sm tracking-wide">{step.subtitle}</p>

                    <p className="text-white/70 leading-relaxed mb-8">{step.description}</p>

                    <ul className="space-y-4 mb-10">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-4 text-sm text-white/70">
                          <span className="text-[#d1a216] mt-1 text-lg leading-none">▸</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {step.highlight && (
                      <div className="flex flex-wrap gap-4">
                        <button className="bg-[#d1a216] hover:bg-[#c89309] text-[#081f15] px-8 py-3.5 rounded-2xl font-bold transition-all hover:scale-105">
                          Explore Auctions & Offers
                        </button>
                        <button className="border border-white/30 hover:border-white/60 px-8 py-3.5 rounded-2xl font-medium transition-all">
                          Become a Buyer
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Final CTA */}
      <div className="bg-[#0c3d28] border-t border-white/10 py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-[#d1a216]/35 rounded-full px-5 py-2 text-[#d1a216] text-xs tracking-widest uppercase mb-6">
            ⚡ Ready to source premium Kenyan coffee & tea?
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Join Kenya&apos;s Premier<br />
            <span className="text-[#c89309]">Coffee & Tea Export Platform</span>
          </h2>

          <p className="text-white/70 text-lg leading-relaxed mb-10">
            Whether you&apos;re a roaster in New York, a tea packer in London, or an importer in Dubai — 
            NIE connects you directly to Kenya’s finest coffee and tea producers with full traceability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#d1a216] hover:bg-[#c89309] text-[#081f15] px-10 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105">
              Start Sourcing Today
            </button>
            <button className="border border-white/30 hover:border-white/60 px-10 py-4 rounded-2xl font-medium text-lg transition-all">
              Download Export Guide
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#081f15] border-t border-white/10 py-6 px-8 text-xs text-white/40 font-sans flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>Where exceptional Kenyan coffee and tea meet global excellence.</span>
        <span>Licensed by Coffee Board of Kenya & Tea Board of Kenya</span>
      </footer>
    </div>
  );
}