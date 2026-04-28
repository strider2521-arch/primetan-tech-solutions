import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ServicePage from "./components/ServicePage";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import NotFoundPage from "./components/NotFoundPage";
import Footer from "./components/Footer";
import SEO from "./components/SEO";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <SEO />
        <div className="min-h-screen bg-dark-bg text-white font-sans antialiased selection:bg-neon-cyan/30 selection:text-white">
          <Navbar />
          <main id="main-content" role="main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services/:serviceId" element={<ServicePage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}
