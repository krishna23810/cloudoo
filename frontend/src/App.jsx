import React from "react";
import { Routes, Route } from "react-router";
import { CloudProvider } from "./context/CloudContext.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import ScrollToTop from "./components/common/ScrollToTop.jsx";
import HomePage from "./pages/HomePage.jsx";
import ApiKeysPage from "./pages/ApiKeysPage.jsx";
import FilesPage from "./pages/FilesPage.jsx";
import IntegrationPage from "./pages/IntegrationPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";

export default function App() {
  return (
    <CloudProvider>
      {/* Reset scroll on route change */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans">
        {/* Navigation Header */}
        <Header />

        {/* Page Routes */}
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/api-docs" element={<IntegrationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/keys" element={<ApiKeysPage />} />
            <Route path="/files" element={<FilesPage />} />
            <Route path="/integration" element={<IntegrationPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </CloudProvider>
  );
}
