"use client";

import { useState } from "react";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { DiscoveryRail } from "./components/DiscoveryRail";
import { StatsSection } from "./components/StatsSection";
import { StorySection } from "./components/StorySection";
import { FormatSection } from "./components/FormatSection";
import { ScheduleSection } from "./components/ScheduleSection";
import { CompetitionSection } from "./components/CompetitionSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { RegistrationModal } from "./components/RegistrationModal";
import { ToastContainer } from "./components/ToastContainer";

export default function Home() {
  // Navigation & Interactive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("peserta"); // "peserta" or "komunitas"
  const [faqOpen, setFaqOpen] = useState([true, false, false, false]); // First question open by default

  // Form Fields
  const [formData, setFormData] = useState({ name: "", email: "", experience: "Baru pertama kali" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Custom Toast State
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "info") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 7000);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast("Nama lengkap wajib diisi!", "error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      showToast("Alamat email tidak valid!", "error");
      return;
    }
    
    // Simulate successful submission
    setFormSubmitted(true);
    showToast("Pendaftaran berhasil terkirim!", "success");
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", experience: "Baru pertama kali" });
    setFormSubmitted(false);
    setIsModalOpen(false);
  };

  const handleLinkClick = (message) => {
    showToast(message, "info");
  };

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen.map((item, i) => (i === index ? !item : item)));
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <>
      <AnnouncementBar onLinkClick={handleLinkClick} />
      <Header 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenModal={() => setIsModalOpen(true)}
        onLinkClick={handleLinkClick}
      />
      <HeroSection 
        onOpenModal={() => setIsModalOpen(true)}
        onLinkClick={handleLinkClick}
      />
      <DiscoveryRail onOpenModal={() => setIsModalOpen(true)} />
      <StatsSection />
      <StorySection onOpenModal={() => setIsModalOpen(true)} />
      <FormatSection 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLinkClick={handleLinkClick}
      />
      <ScheduleSection />
      <CompetitionSection />
      <FaqSection 
        faqOpen={faqOpen}
        toggleFaq={toggleFaq}
      />
      <FinalCtaSection onOpenModal={() => setIsModalOpen(true)} />
      <Footer onLinkClick={handleLinkClick} />

      <RegistrationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        setFormData={setFormData}
        formSubmitted={formSubmitted}
        onSubmit={handleRegisterSubmit}
        onReset={resetForm}
      />

      <ToastContainer 
        toasts={toasts}
        onDismiss={dismissToast}
      />
    </>
  );
}
