# Nationwide International Exports

> A full-stack digital trade platform connecting coffee & tea farmers, buyers, and exporters across 45+ countries.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v4 |
| Routing | React Router v7 (Data Mode) |
| Backend | Supabase Edge Functions (Hono server) |
| Database | Supabase Postgres (KV store) |
| Auth | Supabase Auth (email/password) |
| UI | Radix UI primitives, Lucide React icons, Recharts |
| Animation | Motion (formerly Framer Motion) |

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx                    # Root – wraps RouterProvider in AuthProvider
│   │   ├── routes.ts                  # All client-side routes (React Router)
│   │   └── components/
│   │       ├── Layout.tsx             # Navbar + Footer shell
│   │       ├── AuthContext.tsx        # Global auth state (session, user, signIn/Out)
│   │       ├── AuthPage.tsx           # Sign in / Register page
│   │       ├── HomePage.tsx
│   │       ├── AboutPage.tsx
│   │       ├── ProductsPage.tsx
│   │       ├── ExportServicesPage.tsx
│   │       ├── Marketplace.tsx
│   │       ├── ProductDetails.tsx
│   │       ├── AuctionPage.tsx
│   │       ├── MarketIntelligence.tsx
│   │       ├── ExporterHub.tsx
│   │       ├── ResourcesPage.tsx
│   │       ├── ContactPage.tsx
│   │       ├── dashboard/
│   │       │   ├── FarmerDashboard.tsx
│   │       │   ├── BuyerDashboard.tsx
│   │       │   ├── ExporterDashboard.tsx
│   │       │   └── AdminDashboard.tsx
│   │       └── ui/                    # Radix-based shadcn components
│   ├── config/
│   │   ├── supabase.ts                # ← Singleton Supabase client + env config
│   │   └── env.example.ts             # Environment variable documentation
│   ├── services/
│   │   └── api.ts                     # All fetch() calls to the edge-function server
│   ├── types/
│   │   └── index.ts                   # Shared TypeScript types (User, Product, Order…)
│   └── styles/
│       ├── theme.css                  # Design tokens (colors, fonts)
│       ├── fonts.css                  # Google Fonts imports
│       └── index.css / tailwind.css
│
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx              # Hono HTTP server (all API routes)
│           └── kv_store.tsx           # KV helper (protected – do not edit)
│
└── utils/
    └── supabase/
        └── info.tsx                   # Platform-injected project ID & anon key (auto-generated)
```

---

## Pages & Routes

| Route | Component | Description |
|---|---|---|
| `/` | `HomePage` | Hero, features, stats |
| `/about` | `AboutPage` | Company story, team, values |
| `/products` | `ProductsPage` | Coffee & tea catalogue with filters |
| `/marketplace` | `Marketplace` | Searchable live listings |
| `/marketplace/:id` | `ProductDetails` | Single product detail |
| `/auctions` | `AuctionPage` | Live auction bidding with countdown |
| `/intelligence` | `MarketIntelligence` | Price charts, trends, analytics |
| `/export-services` | `ExportServicesPage` | Logistics, docs, cost estimator |
| `/resources` | `ResourcesPage` | Blog, guides, compliance docs |
| `/contact` | `ContactPage` | Contact form (backed by Supabase KV) |
| `/auth` | `AuthPage` | Sign In + Register (role-based) |
| `/dashboard/farmer` | `FarmerDashboard` | Farmer portal |
| `/dashboard/buyer` | `BuyerDashboard` | Buyer portal |
| `/dashboard/exporter` | `ExporterDashboard` | Exporter portal |
| `/dashboard/admin` | `AdminDashboard` | Admin portal |

---

## User Roles

| Role | Dashboard | Description |
|---|---|---|
| 🌱 Farmer | `/dashboard/farmer` | List produce, track orders, view bids |
| 🛒 Buyer | `/dashboard/buyer` | Browse, bid, manage purchases |
| 📦 Exporter | `/dashboard/exporter` | Manage shipments, documents, logistics |
| ⚙️ Admin | `/dashboard/admin` | Platform-wide oversight & analytics |

---

## Connecting to Your Own Supabase Project

### Option 1 — Direct (quickest)

Open `src/config/supabase.ts` and fill in your credentials at the top:

```ts
const CUSTOM_SUPABASE_URL = "https://your-project-ref.supabase.co";
const CUSTOM_SUPABASE_KEY = "your-anon-public-key";
```

Find these in **Supabase Dashboard → Project Settings → API**.

### Option 2 — Environment Variables (recommended for teams)

Create environment files at the project root:

**.env.development**
```env
VITE_APP_ENV=development
VITE_SUPABASE_URL=https://<dev-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<dev-anon-key>
VITE_SERVER_URL=https://<dev-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
```

**.env.staging**
```env
VITE_APP_ENV=staging
VITE_SUPABASE_URL=https://<staging-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<staging-anon-key>
VITE_SERVER_URL=https://<staging-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
```

**.env.production**
```env
VITE_APP_ENV=production
VITE_SUPABASE_URL=https://<prod-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<prod-anon-key>
VITE_SERVER_URL=https://<prod-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
```

Then build for the target environment:

```bash
# Development
vite --mode development

# Staging
vite build --mode staging

# Production
vite build --mode production
```

### Environment Priority Order

```
CUSTOM_SUPABASE_URL (hardcoded in supabase.ts)
  → VITE_SUPABASE_URL (env file)
    → Platform default (utils/supabase/info.tsx)
```

---

## Backend API (Edge Functions)

The server runs as a Hono app on Supabase Edge Functions.  
Base URL: `https://<project-ref>.supabase.co/functions/v1/make-server-7a3e7b1a`

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/health` | Public | Health check |
| `POST` | `/auth/register` | Anon key | Create new user account |
| `GET` | `/auth/me` | Bearer token | Fetch current user profile |
| `POST` | `/contact` | Anon key | Submit contact form (saved to KV) |

All API calls from the frontend go through **`src/services/api.ts`** — never call `fetch()` directly in components.

---

## Design System

| Token | Value | Usage |
|---|---|---|
| Deep Forest Green | `#0B3D28` | Primary background, nav |
| Warm Gold | `#C8920A` | Accents, CTAs, highlights |
| Coffee Brown | `#8B5523` | Secondary text, icons |
| Parchment Cream | `#F8F4EE` | Light backgrounds, cards |
| Dark Base | `#081F16` | Footer, top bar |

**Typography**  
- Headings: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (serif)  
- Body: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (sans-serif)

---

## Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build
```

---

## Next Priorities

- [ ] Protected route guards for `/dashboard/*` (redirect unauthenticated users to `/auth`)
- [ ] Connect dashboard data to Supabase (real listings, orders, shipments)
- [ ] Currency switcher in navbar (KES / USD / EUR)
- [ ] Password reset flow via Supabase `resetPasswordForEmail`
- [ ] Farmer product listing form (connected to server)
- [ ] Real-time auction bid updates via Supabase Realtime channels

---

## License

Private — © 2026 Nationwide International Exports Ltd. All rights reserved.
