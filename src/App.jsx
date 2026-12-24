import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ServiceDetailModal from "./components/ServiceDetailModal";
import ProductDetailModal from "./components/ProductDetailModal";
import DashboardPage from "./pages/DashboardPage";
import BiroJasaPage from "./pages/BiroJasaPage";
import KatalogProdukPage from "./pages/KatalogProdukPage";
import AgendaPage from "./pages/AgendaPage";
import BeritaPage from "./pages/BeritaPage";
import ProfilPage from "./pages/ProfilPage";
import AdminLoginPage from "./pages/AdminLoginPage";

const ADMIN_ROUTE_PATH = "/kj-admin-kj";

function checkIsAdminPath() {
  if (typeof window === "undefined") return false;
  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  return normalizedPath === ADMIN_ROUTE_PATH;
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminPath);
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickSearchTerm, setQuickSearchTerm] = useState("");

  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(checkIsAdminPath());
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleBackToPublic = () => {
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
    }
    setIsAdminRoute(false);
    setActivePage("dashboard");
  };

  if (isAdminRoute) {
    return <AdminLoginPage onBackToPublic={handleBackToPublic} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#04202E]">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        onQuickSearch={setQuickSearchTerm}
      />

      <div className="flex-1">
        {activePage === "dashboard" && (
          <DashboardPage
            onNavigate={setActivePage}
            onSelectService={setSelectedService}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activePage === "biro-jasa" && (
          <BiroJasaPage onSelectService={setSelectedService} />
        )}

        {activePage === "produk" && (
          <KatalogProdukPage
            onSelectProduct={setSelectedProduct}
            initialSearch={quickSearchTerm}
          />
        )}

        {activePage === "agenda" && <AgendaPage />}

        {activePage === "berita" && <BeritaPage />}

        {activePage === "profil" && <ProfilPage />}
      </div>

      <Footer onNavigate={setActivePage} />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}