import React from "react";
import { Routes, Route, Navigate } from "react-router";
import { CloudProvider, useCloud } from "./context/CloudContext.jsx";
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

function ProtectedRoute({ children }) {
  const { user, isLoading } = useCloud();

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 space-y-4 min-h-screen">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-3 border-purple/20 border-t-purple animate-spin" />
          <div className="w-2.5 h-2.5 rounded-full bg-purple" />
        </div>
        <p className="text-xs font-semibold text-muted font-heading tracking-wide uppercase">
          Loading workspace data...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <CloudProvider>
      {/* Reset scroll on route change */}
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans w-full overflow-x-hidden">
        {/* Navigation Header */}
        <Header />

        {/* Page Routes */}
        <main className="flex-1 flex flex-col w-full min-w-0 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/api-docs" element={<IntegrationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/keys"
              element={
                <ProtectedRoute>
                  <ApiKeysPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/files"
              element={
                <ProtectedRoute>
                  <FilesPage />
                </ProtectedRoute>
              }
            />
            <Route path="/integration" element={<IntegrationPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </CloudProvider>
  );
}
