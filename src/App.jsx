import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";
import ServiceDetailModal from "./components/ServiceDetailModal";
import ProductDetailModal from "./components/ProductDetailModal";
import ShareItemModal from "./components/ShareItemModal";
import DashboardPage from "./pages/DashboardPage";
import BiroJasaPage from "./pages/BiroJasaPage";
import KatalogProdukPage from "./pages/KatalogProdukPage";
import AgendaPage from "./pages/AgendaPage";
import ProfilPage from "./pages/ProfilPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import {
  AGENDA_ITEMS,
  KOPERASI_PRODUCTS,
  VEHICLE_SERVICES,
} from "./data/kjwjaData";
import { parseSharedTargetFromLocation } from "./utils/shareLink";

function isAdminRoute() {
  if (typeof window === "undefined") return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, "");
  return cleanPath === "/kj-admin-kj";
}

function resolveInitialRouteState() {
  if (typeof window === "undefined") {
    return {
      page: "dashboard",
      service: null,
      product: null,
      publicationId: null,
    };
  }

  if (isAdminRoute()) {
    return {
      page: "admin-login",
      service: null,
      product: null,
      publicationId: null,
    };
  }

  const target = parseSharedTargetFromLocation(window.location);
  if (!target) {
    return {
      page: "dashboard",
      service: null,
      product: null,
      publicationId: null,
    };
  }

  if (target.type === "produk") {
    const foundProduct =
      KOPERASI_PRODUCTS.find((item) => item.id === target.id) || null;
    return {
      page: "produk",
      service: null,
      product: foundProduct,
      publicationId: null,
    };
  }

  if (target.type === "jasa") {
    const foundService =
      VEHICLE_SERVICES.find((item) => item.id === target.id) || null;
    return {
      page: "biro-jasa",
      service: foundService,
      product: null,
      publicationId: null,
    };
  }

  if (target.type === "berita") {
    const foundPublication =
      AGENDA_ITEMS.find((item) => item.id === target.id) || null;
    return {
      page: "agenda",
      service: null,
      product: null,
      publicationId: foundPublication ? foundPublication.id : null,
    };
  }

  return {
    page: "dashboard",
    service: null,
    product: null,
    publicationId: null,
  };
}

export default function App() {
  const [initialState] = useState(() => resolveInitialRouteState());
  const [activePage, setActivePage] = useState(initialState.page);
  const [selectedService, setSelectedService] = useState(initialState.service);
  const [selectedProduct, setSelectedProduct] = useState(initialState.product);
  const [selectedPublicationId, setSelectedPublicationId] = useState(
    initialState.publicationId
  );
  const [shareItem, setShareItem] = useState(null);
  const [quickSearchTerm, setQuickSearchTerm] = useState("");

  useEffect(() => {
    const handlePopState = () => {
      const next = resolveInitialRouteState();
      setActivePage(next.page);
      setSelectedService(next.service);
      setSelectedProduct(next.product);
      setSelectedPublicationId(next.publicationId);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const clearShareUrlIfNeeded = () => {
    if (typeof window === "undefined") return;
    if (parseSharedTargetFromLocation(window.location) || isAdminRoute()) {
      window.history.replaceState(null, "", "/");
    }
  };

  const handleNavigate = (page) => {
    clearShareUrlIfNeeded();
    setSelectedPublicationId(null);
    setActivePage(page);
  };

  const handleCloseService = () => {
    clearShareUrlIfNeeded();
    setSelectedService(null);
  };

  const handleCloseProduct = () => {
    clearShareUrlIfNeeded();
    setSelectedProduct(null);
  };

  const handleClosePublication = () => {
    clearShareUrlIfNeeded();
    setSelectedPublicationId(null);
  };

  if (activePage === "admin-login") {
    return (
      <AdminLoginPage onBackToPublic={() => handleNavigate("dashboard")} />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#04202E]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onQuickSearch={setQuickSearchTerm}
        onSelectService={setSelectedService}
        onSelectProduct={setSelectedProduct}
      />

      <div key={activePage} className="page-stage-enter flex-1">
        {activePage === "dashboard" && (
          <DashboardPage
            onNavigate={handleNavigate}
            onSelectService={setSelectedService}
            onSelectProduct={setSelectedProduct}
            onShareItem={setShareItem}
          />
        )}

        {activePage === "biro-jasa" && (
          <BiroJasaPage
            onSelectService={setSelectedService}
            onShareItem={setShareItem}
          />
        )}

        {activePage === "produk" && (
          <KatalogProdukPage
            onSelectProduct={setSelectedProduct}
            initialSearch={quickSearchTerm}
            onShareItem={setShareItem}
          />
        )}

        {activePage === "agenda" && (
          <AgendaPage
            initialPublicationId={selectedPublicationId}
            onClearInitialPublication={handleClosePublication}
            onShareItem={setShareItem}
          />
        )}

        {activePage === "profil" && <ProfilPage />}
      </div>

      <Footer onNavigate={handleNavigate} />

      {/* Ruang penyangga bawah agar Footer tetap terbaca penuh di atas MobileBottomNav */}
      <div aria-hidden="true" className="h-24 bg-[#04202E] lg:hidden" />

      <MobileBottomNav
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={handleCloseService}
        onShareItem={setShareItem}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={handleCloseProduct}
        onShareItem={setShareItem}
      />

      <ShareItemModal
        item={shareItem}
        onClose={() => setShareItem(null)}
      />
    </div>
  );
}