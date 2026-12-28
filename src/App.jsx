import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardPage from "./pages/DashboardPage";
import BiroJasaPage from "./pages/BiroJasaPage";
import KatalogProdukPage from "./pages/KatalogProdukPage";
import AgendaPage from "./pages/AgendaPage";
import ProfilPage from "./pages/ProfilPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import MusicPlayer from "./components/MusicPlayer";

const ADMIN_ROUTE_PATH = "/kj-admin-kj";

function checkIsAdminPath() {
  if (typeof window === "undefined") return false;
  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  return normalizedPath === ADMIN_ROUTE_PATH;
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminPath);
  const [activePage, setActivePage] = useState("dashboard");
  const [previousPage, setPreviousPage] = useState("dashboard");
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickSearchTerm, setQuickSearchTerm] = useState("");
  const [scrollTargetSection, setScrollTargetSection] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(checkIsAdminPath());
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleNavigate = (page, sectionId = null) => {
    setActivePage(page);
    setScrollTargetSection(sectionId);
    if (page !== "produk-detail") setSelectedProduct(null);
    if (page !== "jasa-detail") setSelectedService(null);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectProduct = (product) => {
    setPreviousPage(
      activePage === "produk-detail" || activePage === "jasa-detail"
        ? "produk"
        : activePage
    );
    setSelectedProduct(product);
    setScrollTargetSection(null);
    setActivePage("produk-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectService = (service) => {
    setPreviousPage(
      activePage === "produk-detail" || activePage === "jasa-detail"
        ? "biro-jasa"
        : activePage
    );
    setSelectedService(service);
    setScrollTargetSection(null);
    setActivePage("jasa-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToPublic = () => {
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
    }
    setIsAdminRoute(false);
    setScrollTargetSection(null);
    setActivePage("dashboard");
  };

  if (isAdminRoute) {
    return <AdminLoginPage onBackToPublic={handleBackToPublic} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#04202E]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onQuickSearch={setQuickSearchTerm}
        onSelectService={handleSelectService}
        onSelectProduct={handleSelectProduct}
      />

      <div className="flex-1">
        {activePage === "dashboard" && (
          <DashboardPage
            onNavigate={handleNavigate}
            onSelectService={handleSelectService}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === "biro-jasa" && (
          <BiroJasaPage onSelectService={handleSelectService} />
        )}

        {activePage === "jasa-detail" && (
          <ServiceDetailPage
            service={selectedService}
            onBack={() => handleNavigate(previousPage || "biro-jasa")}
          />
        )}

        {activePage === "produk" && (
          <KatalogProdukPage
            onSelectProduct={handleSelectProduct}
            initialSearch={quickSearchTerm}
          />
        )}

        {activePage === "produk-detail" && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => handleNavigate(previousPage || "produk")}
          />
        )}

        {activePage === "agenda" && <AgendaPage />}

        {activePage === "profil" && (
          <ProfilPage
            targetSection={scrollTargetSection}
            onSectionScrolled={() => setScrollTargetSection(null)}
          />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
      <MusicPlayer />
    </div>
  );
}