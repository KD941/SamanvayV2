import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./components/Dashboard";
import MachineCatalog from "./components/MachineCatalog";
import Tenders from "./components/Tenders";
import Vendors from "./components/vendors/VendorDiscovery";

/**
 * App — Root router
 *
 * Routes:
 *   /            → LandingPage  (Samanvay — Industrial Intelligence Hub)
 *   /dashboard   → Dashboard    (Predictive Maintenance Dashboard)
 *   /catalog     → MachineCatalog (Machine Catalog & Pricing)
 *   /tenders     → Tenders (Digital Tenders & AI Evaluation)
 *   /vendors     → Vendors (Vendor Discovery (AI-Ranked))
 *   *            → redirect to /
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/catalog" element={<MachineCatalog />} />
      <Route path="/tenders" element={<Tenders />} />
      <Route path="/vendors" element={<Vendors />} />
      {/* Catch-all: redirect unknown paths to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}