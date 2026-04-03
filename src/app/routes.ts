import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { Marketplace } from "./components/Marketplace";
import { ProductDetails } from "./components/ProductDetails";
import { AuctionPage } from "./components/AuctionPage";
import { MarketIntelligence } from "./components/MarketIntelligence";
import { ExporterHub } from "./components/ExporterHub";
import { AuthPage } from "./components/AuthPage";
import { FarmerDashboard } from "./components/dashboard/FarmerDashboard";
import { BuyerDashboard } from "./components/dashboard/BuyerDashboard";
import { ExporterDashboard } from "./components/dashboard/ExporterDashboard";
import { AdminDashboard } from "./components/dashboard/AdminDashboard";
import { AboutPage } from "./components/AboutPage";
import { ProductsPage } from "./components/ProductsPage";
import { ExportServicesPage } from "./components/ExportServicesPage";
import { ResourcesPage } from "./components/ResourcesPage";
import { ContactPage } from "./components/ContactPage";
import { ProcessPage } from "./components/ProcessPage";   // ← Added this

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "products", Component: ProductsPage },
      { path: "marketplace", Component: Marketplace },
      { path: "marketplace/:id", Component: ProductDetails },
      { path: "auctions", Component: AuctionPage },
      { path: "intelligence", Component: MarketIntelligence },
      { path: "export-services", Component: ExportServicesPage },
      { path: "exporter-hub", Component: ExporterHub },
      { path: "resources", Component: ResourcesPage },
      { path: "contact", Component: ContactPage },
      { path: "auth", Component: AuthPage },
      
      // New Process Page Route
      { path: "process", Component: ProcessPage },

      { path: "dashboard/farmer", Component: FarmerDashboard },
      { path: "dashboard/buyer", Component: BuyerDashboard },
      { path: "dashboard/exporter", Component: ExporterDashboard },
      { path: "dashboard/admin", Component: AdminDashboard },
    ],
  },
]);