"use client";

import { useState } from "react";
import { 
  Menu, 
  X, 
  ArrowUpRight, 
  ArrowRight, 
  ChevronDown, 
  Check, 
  Clock3, 
  Sparkles, 
  MapPin, 
  Users, 
  Trophy, 
  CalendarDays,
  ExternalLink
} from "lucide-react";


// Brand Mark Component
const BrandMark = ({ className = "" }) => (
  <div className={`grid grid-cols-2 gap-[3px] w-9 h-9 border-2 border-ink p-[3px] bg-ink rounded-[4px] -rotate-4 shadow-sm shrink-0 ${className}`}>
    <div className="bg-ivory rounded-[2px]"></div>
    <div className="bg-red rounded-[2px]"></div>
    <div className="bg-green-soft rounded-[2px]"></div>
    <div className="bg-ivory rounded-[2px]"></div>
  </div>
);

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


  return (
    <>


      {/* 1. Announcement Bar */}
      <div className="min-h-[34.4px] bg-red text-ivory font-mono-nav flex items-center justify-between px-4 py-1.5 border-b border-ink/20">
        <div className="flex items-center space-x-2">
          <span>18 AGUSTUS 2030</span>
          <span className="text-ivory/50">—</span>
          <span>BOGOR, INDONESIA</span>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-ivory/90 hover:text-white transition-colors cursor-pointer" onClick={() => handleLinkClick("Informasi pendaftaran dibuka umum.")}>
          <span>ENTRI TERBUKA UNTUK SEMUA LEVEL</span>
          <ExternalLink size={12} className="inline" />
        </div>
      </div>

      {/* 2. Header */}
      <header className="min-h-[88px] bg-green border-b border-ink flex items-center justify-between header-padding py-4 relative z-40">
        {/* Brand Wordmark & Mark */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <BrandMark />
          <div className="flex flex-col leading-none">
            <span className="font-bebas-style text-2xl md:text-3xl text-ivory tracking-wide">MAHJONG</span>
            <span className="font-mono text-xs md:text-sm text-red font-bold tracking-[0.25em] -mt-0.5">TOURNAI</span>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center space-x-8">
          <a href="#tentang" className="font-mono-nav text-ivory hover:text-red transition-colors">Tentang</a>
          <a href="#format" className="font-mono-nav text-ivory hover:text-red transition-colors">Format</a>
          <a href="#jadwal" className="font-mono-nav text-ivory hover:text-red transition-colors">Jadwal</a>
          <a href="#kompetisi" className="font-mono-nav text-ivory hover:text-red transition-colors">Kompetisi</a>
          <a href="#faq" className="font-mono-nav text-ivory hover:text-red transition-colors">FAQ</a>
        </nav>

        {/* Action Buttons - Desktop */}
        <div className="hidden lg:flex items-center space-x-4">
          <button 
            onClick={() => handleLinkClick("Login peserta akan tersedia di tahap berikutnya.")}
            className="font-mono-cta text-ivory hover:text-red transition-colors px-3 py-2"
          >
            Masuk
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-red text-tile font-mono-cta px-5 py-2.5 rounded-[4px] border border-ink shadow-[2.5px_2.5px_0px_var(--color-ink)] hover:bg-red-dark hover:shadow-[1px_1px_0px_var(--color-ink)] hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all"
          >
            Daftar Sekarang
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-ivory p-2 hover:bg-green-deep rounded-md transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-[88px] left-0 w-full bg-green border-b border-ink flex flex-col p-6 space-y-4 lg:hidden shadow-lg z-50">
            <a 
              href="#tentang" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
            >
              Tentang
            </a>
            <a 
              href="#format" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
            >
              Format
            </a>
            <a 
              href="#jadwal" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
            >
              Jadwal
            </a>
            <a 
              href="#kompetisi" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
            >
              Kompetisi
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
            >
              FAQ
            </a>
            <div className="flex flex-col space-y-3 pt-4">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLinkClick("Login peserta akan tersedia di tahap berikutnya.");
                }}
                className="font-mono-cta text-ivory text-left py-2 hover:text-red transition-colors"
              >
                Masuk
              </button>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="bg-red text-tile font-mono-cta text-center py-3 rounded-[4px] border border-ink shadow-[2.5px_2.5px_0px_var(--color-ink)] active:translate-y-0.5 active:shadow-[1px_1px_0px_var(--color-ink)]"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 3. Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] border-b border-ink min-h-[calc(100vh-122.4px)]">
        {/* Left Column - Headline & Content */}
        <div className="bg-green text-tile p-8 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-ink relative overflow-hidden">
          {/* Subtle green pattern background */}
          <div className="absolute inset-0 bg-radial-gradient from-green-soft/10 to-transparent pointer-events-none"></div>
          
          <div className="relative z-10 space-y-8">
            <span className="font-mono-label bg-green-deep border border-ink/30 px-3 py-1.5 rounded-[4px] text-red-dark bg-tile inline-block">
              MT / 01 — TURNAMEN TERBUKA
            </span>

            <h1 className="font-bebas-style hero-headline text-tile leading-[0.85] tracking-tight">
              Satu meja.<br />Empat arah.<br />Giliranmu.
            </h1>

            <p className="text-[16.8px] leading-[1.65] text-ivory/80 max-w-xl">
              Mahjong Tournai mempertemukan taktik, tradisi, dan kehangatan komunitas di meja hijau yang sama. Dirancang untuk pemain dari semua level untuk beradu kecerdasan dalam suasana akhir pekan yang membumi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-red text-tile font-mono-cta px-8 py-4 rounded-[4px] border border-ink shadow-custom-tile text-center hover:bg-red-dark hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
              >
                Amankan Kursimu
              </button>
              <button 
                onClick={() => handleLinkClick("Rulebook akan dibagikan setelah pendaftaran.")}
                className="bg-tile text-ink font-mono-cta px-8 py-4 rounded-[4px] border border-ink shadow-custom-tile text-center hover:bg-ivory hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
              >
                Lihat Cara Main
              </button>
            </div>
          </div>

          {/* Meta Details */}
          <div className="relative z-10 border-t border-tile/20 pt-8 mt-12 grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="font-mono-label text-red">LOKASI</span>
              <p className="font-medium text-ivory flex items-center gap-1.5">
                <MapPin size={16} className="text-red shrink-0" />
                Bogor, Indonesia
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono-label text-red">BIAYA MASUK</span>
              <p className="font-medium text-ivory flex items-center gap-1.5">
                <Trophy size={16} className="text-red shrink-0" />
                Gratis (Undangan)
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Hero Art Grid Fallback */}
        <div className="bg-green-deep p-6 lg:p-12 flex items-center justify-center min-h-[500px] lg:min-h-[712px] relative overflow-hidden">
          {/* Subtle alignment lines for tactile editor feeling */}
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-tile/5"></div>
            ))}
          </div>

          {/* Hero Art Frame */}
          <div className="w-full max-w-[550px] aspect-[4/5] lg:h-[608px] lg:w-auto bg-green border border-ink rounded-[8px] shadow-custom-hero p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Outer border rules */}
            <div className="absolute inset-2 border border-tile/20 rounded-[6px] pointer-events-none"></div>

            {/* Top Info Banner */}
            <div className="flex justify-between items-start z-10">
              <span className="font-mono-label text-tile/70">WEEKEND RITUAL</span>
              <span className="font-mono-label text-red bg-tile px-2 py-0.5 rounded-[2px]">01 // BGR</span>
            </div>

            {/* Central Graphic Composition */}
            <div className="flex-1 flex flex-col justify-center items-center relative py-6">
              {/* Radial Glow */}
              <div className="absolute w-[280px] h-[280px] rounded-full bg-green-soft/40 filter blur-xl"></div>

              {/* Big Red "18" Date Graphic */}
              <div className="font-bebas-style text-[150px] lg:text-[180px] text-red/90 leading-none select-none relative z-10 -mt-8 drop-shadow-md">
                18
              </div>

              {/* 3D Floating Tiles Mock */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                {/* Tile 1 - East Wind (東) */}
                <div className="absolute top-[25%] left-[20%] w-[70px] h-[95px] bg-tile border-[1.5px] border-ink rounded-[6px] shadow-[4px_6px_0px_rgba(23,25,20,1)] -rotate-12 flex flex-col justify-between p-2 select-none">
                  <div className="flex justify-between font-mono-label text-[8px] text-ink/40">
                    <span>E</span>
                    <span>東</span>
                  </div>
                  <div className="text-center font-bebas-style text-4xl text-ink">東</div>
                  <div className="h-1 bg-green-soft rounded-[2px]"></div>
                </div>

                {/* Tile 2 - Green Dragon (發) */}
                <div className="absolute bottom-[20%] right-[15%] w-[70px] h-[95px] bg-tile border-[1.5px] border-ink rounded-[6px] shadow-[5px_7px_0px_rgba(23,25,20,1)] rotate-6 flex flex-col justify-between p-2 select-none">
                  <div className="flex justify-between font-mono-label text-[8px] text-green-soft">
                    <span>G</span>
                    <span>發</span>
                  </div>
                  <div className="text-center font-bebas-style text-4xl text-green-soft">發</div>
                  <div className="h-1 bg-red rounded-[2px]"></div>
                </div>
              </div>
            </div>

            {/* Bottom Graphic Banner */}
            <div className="flex justify-between items-end z-10">
              <div className="flex flex-col">
                <span className="font-mono-label text-tile">MAHJONG TOURNAI</span>
                <span className="font-mono-label text-tile/50 text-[8px] mt-0.5">EST. 2030 / ALL LEVELS</span>
              </div>
              <span className="font-mono-cta text-[10px] text-red border border-red/40 px-2 py-0.5 rounded-[2px] tracking-widest bg-green-deep/80">
                FOUR PLAYERS / ONE TABLE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Discovery Rail */}
      <section className="relative z-30 flex justify-center px-4">
        <div className="w-full max-w-[1050px] bg-red border border-ink rounded-[8px] shadow-custom-rail -mt-[54.4px] grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-ink overflow-hidden">
          <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
            <span className="font-mono-label text-tile/70">WHEN</span>
            <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
              <CalendarDays size={18} className="shrink-0" />
              18 Agustus 2030
            </div>
          </div>
          <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
            <span className="font-mono-label text-tile/70">WHERE</span>
            <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
              <MapPin size={18} className="shrink-0" />
              Kota Bogor, Jabar
            </div>
          </div>
          <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
            <span className="font-mono-label text-tile/70">WHO</span>
            <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
              <Users size={18} className="shrink-0" />
              Pemula s/d Veteran
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="p-6 bg-ink text-tile font-mono-cta flex items-center justify-between group transition-colors hover:bg-green-deep text-left"
          >
            <span className="text-lg">TEMUKAN MEJAMU</span>
            <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform text-red" />
          </button>
        </div>
      </section>

      {/* 5. Statistics Section */}
      <section className="bg-ivory border-b border-ink py-16 md:py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Top Divider Rules */}
          <div className="h-[1.5px] bg-ink/20 w-full"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="space-y-2">
              <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">128</h3>
              <p className="font-mono-label text-red">kursi pemain</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">32</h3>
              <p className="font-mono-label text-red">meja pertandingan</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">08</h3>
              <p className="font-mono-label text-red">ronde cepat</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">01</h3>
              <p className="font-mono-label text-red">akhir pekan</p>
            </div>
          </div>

          {/* Bottom Divider Rules */}
          <div className="h-[1.5px] bg-ink/20 w-full"></div>
        </div>
      </section>

      {/* 6. Story Section ("Tentang") */}
      <section id="tentang" className="bg-tile border-b border-ink section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
          {/* Visual Still-Life Frame with rotasi */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[460px] aspect-[4/3] bg-green-deep border border-ink rounded-[6px] shadow-custom-hero p-6 rotate-[-2.5deg] overflow-hidden group hover:rotate-0 transition-transform duration-300">
              {/* Green felt table inner shadow */}
              <div className="absolute inset-0 bg-radial-gradient from-green-soft/30 to-green-deep pointer-events-none"></div>

              {/* Graphical representation of standard still-life layout */}
              <div className="absolute inset-4 border border-tile/10 rounded-[4px] flex flex-col justify-between p-4">
                <div className="flex justify-between font-mono-label text-tile/40 text-[8px]">
                  <span>BGR / STILL LIFE</span>
                  <span>MT // PROTOTYPE</span>
                </div>

                {/* Minimal SVG Graphic representing Mahjong Still Life */}
                <div className="flex-1 flex items-center justify-center gap-6">
                  {/* Stacked Tiles */}
                  <div className="w-[80px] h-[110px] bg-tile border border-ink rounded-[4px] shadow-[3px_4px_0px_var(--color-ink)] flex flex-col justify-between p-2 rotate-6">
                    <span className="font-mono-label text-[6px] text-ink/30">01</span>
                    <span className="text-center font-bebas-style text-4xl text-red">中</span>
                    <div className="h-1 bg-red rounded-sm"></div>
                  </div>

                  <div className="w-[80px] h-[110px] bg-tile border border-ink rounded-[4px] shadow-[3px_4px_0px_var(--color-ink)] flex flex-col justify-between p-2 -rotate-12 mt-8">
                    <span className="font-mono-label text-[6px] text-green-soft">02</span>
                    <span className="text-center font-bebas-style text-4xl text-green-soft">發</span>
                    <div className="h-1 bg-green-soft rounded-sm"></div>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <span className="font-mono-label text-tile/70">TABLE NO. 12</span>
                  <span className="font-mono-label text-red">STILL-LIFE STILLS</span>
                </div>
              </div>

              {/* Offset Red Label Tag */}
              <div className="absolute bottom-4 right-4 bg-red border border-ink px-3 py-1 rounded-[2px] font-mono-label text-tile text-xs rotate-12 shadow-sm">
                TACTILE MEETS TACTICAL
              </div>
            </div>
          </div>

          {/* Copy content */}
          <div className="space-y-6">
            <span className="font-mono-label text-red flex items-center gap-1.5">
              <Sparkles size={14} className="animate-pulse" />
              FILOSOFI TURNAMEN
            </span>
            
            <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-tight">
              Datang untuk bermain.<br />Pulang membawa cerita baru.
            </h2>

            <p className="text-ink-soft leading-relaxed">
              Mahjong lebih dari sekadar mengumpulkan set ubin. Ini adalah tari taktis tentang membaca momentum, mengukur risiko, dan menghormati giliran. Turnamen ini dirancang untuk menghadirkan kembali ritual kumpul meja yang klasik, di mana obrolan hangat bersanding dengan kalkulasi dingin.
            </p>

            <p className="text-ink-soft leading-relaxed">
              Di Mahjong Tournai, kami menyederhanakan hambatan masuk. Tidak ada tekanan kompetisi kelas profesional yang mengintimidasi. Setiap ronde adalah kesempatan baru untuk bertemu penantang ramah, mengasah logika, dan merayakan kemenangan kecil bersama.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="font-mono-cta text-ink border-b-2 border-red hover:text-red hover:border-ink transition-colors pb-0.5 text-sm"
              >
                Lihat kursi yang tersisa &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Format Dua Peran (Audience Tab) */}
      <section id="format" className="bg-green text-tile border-b border-ink section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-20 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono-label text-red">PILIHAN KONTRIBUSI</span>
              <h2 className="font-bebas-style format-title leading-[0.9] text-tile">
                Pilih peranmu di meja.
              </h2>
              <p className="text-ivory/80 max-w-lg">
                Ada dua cara untuk menjadi bagian dari Mahjong Tournai akhir pekan ini. Pilih peran yang paling cocok dengan energimu.
              </p>
            </div>

            {/* Tab switchers */}
            <div className="flex border border-tile/20 p-1 rounded-[6px] bg-green-deep/60">
              <button
                onClick={() => setActiveTab("peserta")}
                className={`flex-1 text-center py-3 font-mono-nav rounded-[4px] transition-colors ${
                  activeTab === "peserta" 
                    ? "bg-red text-tile border border-ink shadow-sm" 
                    : "text-ivory/60 hover:text-tile"
                }`}
              >
                01 Peserta Turnamen
              </button>
              <button
                onClick={() => setActiveTab("komunitas")}
                className={`flex-1 text-center py-3 font-mono-nav rounded-[4px] transition-colors ${
                  activeTab === "komunitas" 
                    ? "bg-tile text-ink border border-ink shadow-sm" 
                    : "text-ivory/60 hover:text-tile"
                }`}
              >
                02 Komunitas / Venue
              </button>
            </div>

            {/* Active Panel Details */}
            {activeTab === "peserta" ? (
              <div className="bg-red border border-ink p-6 rounded-[8px] shadow-custom-tile space-y-4">
                <span className="font-mono-label text-tile/70 bg-green-deep/50 px-2 py-0.5 rounded">ROLE: PLAYER</span>
                <h3 className="font-bebas-style text-3xl text-tile">Bertanding Secara Bersahabat</h3>
                <p className="text-tile/90 text-sm leading-relaxed">
                  Masuk ke turnamen open-bracket. Kamu akan dipasangkan ke meja yang berisi 4 orang. Mainkan 2 ronde penyisihan berdurasi 45 menit. Poin dihitung berdasarkan kalkulasi sederhana yang ramah pemula.
                </p>
                <ul className="grid grid-cols-2 gap-3 text-xs text-tile/80 pt-2 border-t border-tile/20">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                    Mendapatkan starter pack
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                    Sertifikat partisipasi
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                    Makan siang & kopi gratis
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                    Akses lounge komunitas
                  </li>
                </ul>
              </div>
            ) : (
              <div className="bg-tile border border-ink p-6 rounded-[8px] shadow-custom-tile space-y-4 text-ink">
                <span className="font-mono-label text-ink/50 bg-green-soft/10 px-2 py-0.5 rounded">ROLE: PARTNER</span>
                <h3 className="font-bebas-style text-3xl text-ink">Hubungkan Meja & Komunitas</h3>
                <p className="text-ink-soft text-sm leading-relaxed">
                  Apakah kamu pemilik cafe, pengelola ruang komunitas, atau kolektor meja mahjong? Daftarkan space kamu sebagai satellite venue turnamen berikutnya atau ajukan kemitraan logistik ubin kami.
                </p>
                <ul className="grid grid-cols-2 gap-3 text-xs text-ink/75 pt-2 border-t border-ink/10">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                    Eksposur media brand
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                    Lisensi host turnamen
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                    Bagi hasil pendaftaran
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                    Merchandise eksklusif
                  </li>
                </ul>
                <button 
                  onClick={() => handleLinkClick("Form partnership akan tersedia di tahap berikutnya.")}
                  className="mt-2 w-full text-center py-2.5 border border-ink rounded-[4px] font-mono-cta text-xs hover:bg-ink hover:text-tile transition-colors"
                >
                  Ajukan Partnership Kemitraan
                </button>
              </div>
            )}
          </div>

          {/* Visual Column / Fallback Community Artwork */}
          <div className="flex justify-center">
            <div className="w-full max-w-[460px] aspect-square bg-green-deep border border-ink rounded-[8px] shadow-custom-hero p-8 relative flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-green-soft/20 via-transparent to-transparent pointer-events-none"></div>
              
              {/* Outline design circle */}
              <div className="absolute top-[-30px] right-[-30px] w-48 h-48 rounded-full border border-tile/5 pointer-events-none"></div>
              <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 rounded-full border border-tile/5 pointer-events-none"></div>

              {/* Graphic Title */}
              <div className="flex justify-between items-start z-10 border-b border-tile/10 pb-4">
                <span className="font-mono-label text-tile">COMMUNITY ALIGNMENT</span>
                <span className="font-mono-label text-red">MT // GR-02</span>
              </div>

              {/* Interactive SVG mock for community board layout */}
              <div className="flex-1 flex items-center justify-center py-8 relative">
                {/* 4 players dots and connections */}
                <div className="relative w-48 h-48 border border-tile/15 rounded-full flex items-center justify-center">
                  <div className="absolute top-2 w-3 h-3 bg-red rounded-full"></div>
                  <div className="absolute bottom-2 w-3 h-3 bg-tile rounded-full"></div>
                  <div className="absolute left-2 w-3 h-3 bg-tile rounded-full"></div>
                  <div className="absolute right-2 w-3 h-3 bg-tile rounded-full"></div>
                  
                  {/* Lines representing play directions */}
                  <svg className="absolute inset-0 w-full h-full text-tile/15 pointer-events-none" viewBox="0 0 100 100">
                    <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3" />
                    <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3" />
                    <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </svg>
                  
                  {/* Central Active Wind */}
                  <span className="font-bebas-style text-4xl text-tile select-none">東</span>
                </div>
              </div>

              {/* Label Foot */}
              <div className="flex justify-between items-end z-10 border-t border-tile/10 pt-4">
                <span className="font-mono-label text-tile/50">MATCHMAKING STATIONS</span>
                <span className="font-mono-cta text-[10px] text-tile bg-red/20 px-2 py-0.5 rounded">4 PLAYERS GRID</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Jadwal Section */}
      <section id="jadwal" className="bg-ivory border-b border-ink section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-20">
          {/* Left info */}
          <div className="space-y-6">
            <span className="font-mono-label text-red">TIME & AGENDA</span>
            <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-none">
              Jadwal & Agenda Turnamen
            </h2>
            <p className="text-ink-soft leading-relaxed max-w-sm">
              Seluruh rangkaian acara diselenggarakan dalam satu hari penuh. Harap hadir 15 menit sebelum waktu registrasi ulang.
            </p>
            <div className="pt-2">
              <span className="font-mono-label border border-ink/20 px-3 py-1.5 rounded-[4px] bg-tile text-ink inline-block">
                MINGGU, 18 AGUSTUS 2030
              </span>
            </div>
          </div>

          {/* Right agenda list */}
          <div className="border border-ink rounded-[8px] bg-tile overflow-hidden shadow-custom-tile divide-y divide-ink">
            {/* Row 1 */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono-label text-red">01</span>
                <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                  <Clock3 size={14} />
                  08:30
                </div>
                <h4 className="font-bold text-ink text-base">Registrasi & Coffee Table</h4>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono-label text-[10px] bg-green/10 text-green px-2.5 py-1 rounded-[4px] font-bold">
                  CHECK-IN
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono-label text-red">02</span>
                <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                  <Clock3 size={14} />
                  09:30
                </div>
                <h4 className="font-bold text-ink text-base">Ronde Pembuka</h4>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono-label text-[10px] bg-red/10 text-red px-2.5 py-1 rounded-[4px] font-bold">
                  RONDE 01
                </span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono-label text-red">03</span>
                <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                  <Clock3 size={14} />
                  12:30
                </div>
                <h4 className="font-bold text-ink text-base">Makan Siang Bersama</h4>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono-label text-[10px] bg-ink/10 text-ink px-2.5 py-1 rounded-[4px] font-bold">
                  REHAT
                </span>
              </div>
            </div>

            {/* Row 4 */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono-label text-red">04</span>
                <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                  <Clock3 size={14} />
                  14:00
                </div>
                <h4 className="font-bold text-ink text-base">Meja Penentuan</h4>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono-label text-[10px] bg-red/10 text-red px-2.5 py-1 rounded-[4px] font-bold">
                  RONDE 02
                </span>
              </div>
            </div>

            {/* Row 5 */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="font-mono-label text-red">05</span>
                <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                  <Clock3 size={14} />
                  17:30
                </div>
                <h4 className="font-bold text-ink text-base">Final & Penutupan</h4>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono-label text-[10px] bg-green-soft/10 text-green-soft px-2.5 py-1 rounded-[4px] font-bold">
                  FINALE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Kompetisi Section */}
      <section id="kompetisi" className="bg-green text-tile border-b border-ink section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.03fr_0.97fr] gap-12 lg:gap-20 items-center">
          {/* Visual Column */}
          <div className="flex justify-center">
            <div className="w-full max-w-[460px] aspect-[4/5] bg-green-deep border border-ink rounded-[8px] shadow-custom-hero p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-green-soft/20 to-transparent pointer-events-none"></div>

              {/* Graphic Headers */}
              <div className="flex justify-between items-start z-10">
                <span className="font-mono-label text-red bg-tile px-2 py-0.5 rounded-[2px]">ROUND 02</span>
                <span className="font-mono-label text-tile/60">MATCHMAKING STATS</span>
              </div>

              {/* Grid of Scores Mockup */}
              <div className="flex-1 flex flex-col justify-center space-y-4 my-6 z-10">
                {/* Score Card Table */}
                <div className="bg-tile border border-ink rounded-[4px] p-4 text-ink shadow-[4px_4px_0px_var(--color-ink)] space-y-3">
                  <div className="flex justify-between items-center border-b border-ink/15 pb-2">
                    <span className="font-bebas-style text-lg text-ink">Score Card</span>
                    <span className="font-mono-label text-[8px] text-red border border-red/30 px-1.5 py-0.5 rounded">TABLE #04</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-data">
                      <span>1. Anandaxing (東)</span>
                      <span className="font-bold text-green-soft">+24,000</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono-data">
                      <span>2. Rian (南)</span>
                      <span className="font-bold text-ink-soft">-4,000</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono-data">
                      <span>3. Sari (西)</span>
                      <span className="font-bold text-ink-soft">-12,000</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono-data">
                      <span>4. Budi (北)</span>
                      <span className="font-bold text-red">-8,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer text */}
              <div className="flex justify-between items-end z-10">
                <span className="font-mono-label text-tile/50">LEADERBOARD SEEDING</span>
                <span className="font-mono-cta text-[10px] text-tile tracking-wider border-b border-tile/30 pb-0.5">
                  A WEEKEND FOR / THE TABLE PEOPLE
                </span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="font-mono-label text-red">KOMITMEN BERSAMA</span>
              <h2 className="font-bebas-style text-4xl md:text-6xl text-tile leading-none">
                Kompetisi boleh serius.<br />Suasananya tetap manusiawi.
              </h2>
              <p className="text-ivory/80 leading-relaxed">
                Kami percaya ketajaman taktik paling baik dirayakan dengan tawa. Inilah prinsip dasar turnamen akhir pekan kami:
              </p>
            </div>

            <div className="space-y-6">
              {/* Principle 1 */}
              <div className="flex gap-4 items-start">
                <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                  01
                </span>
                <div className="space-y-1">
                  <h4 className="font-mono-cta text-tile text-sm">ATURAN JELAS</h4>
                  <p className="text-xs text-ivory/70 leading-relaxed">
                    Setiap meja memiliki pemandu wasit yang memastikan alur main tetap tertib dan mengajarkan aturan sebelum giliran pertama dimulai.
                  </p>
                </div>
              </div>

              {/* Principle 2 */}
              <div className="flex gap-4 items-start">
                <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                  02
                </span>
                <div className="space-y-1">
                  <h4 className="font-mono-cta text-tile text-sm">RUANG TERBUKA</h4>
                  <p className="text-xs text-ivory/70 leading-relaxed">
                    Peserta dipersilakan membawa camilan ringan, bertukar obrolan taktis di rehat ronde, dan berjejaring dalam atmosfer yang cair.
                  </p>
                </div>
              </div>

              {/* Principle 3 */}
              <div className="flex gap-4 items-start">
                <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                  03
                </span>
                <div className="space-y-1">
                  <h4 className="font-mono-cta text-tile text-sm">RITME BERSAMA</h4>
                  <p className="text-xs text-ivory/70 leading-relaxed">
                    Waktu ronda terukur dengan timer visual raksasa, menjaga ritme pertandingan agar selesai tepat waktu tanpa tergesa-gesa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section id="faq" className="bg-tile border-b border-ink section-padding relative overflow-hidden">
        {/* Large Decorative Chinese East Character (東) in background */}
        <div className="absolute right-[-100px] bottom-[-50px] font-bebas-style text-[400px] text-ink/[0.015] pointer-events-none select-none hidden lg:block">
          東
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 relative z-10">
          {/* FAQ Intro */}
          <div className="space-y-4">
            <span className="font-mono-label text-red">QUICK READS — 05</span>
            <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-none">
              Yang Perlu Kamu Tahu
            </h2>
            <p className="text-ink-soft leading-relaxed max-w-sm">
              Pertanyaan umum seputar format turnamen Mahjong Tournai dan prosedur hari-H.
            </p>
          </div>

          {/* Accordion Questions */}
          <div className="space-y-4">
            {/* FAQ 1 */}
            <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
              <button 
                onClick={() => toggleFaq(0)}
                className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
              >
                <span>Apakah turnamen ini untuk pemain profesional saja?</span>
                <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[0] ? "rotate-180" : ""}`} />
              </button>
              {faqOpen[0] && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                  Tidak. Turnamen ini dirancang terbuka untuk semua tingkat pengalaman. Aturan main yang disederhanakan akan diajarkan secara singkat saat sesi registrasi ulang bagi mereka yang membutuhkan.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
              <button 
                onClick={() => toggleFaq(1)}
                className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
              >
                <span>Bagaimana sistem penilaian yang digunakan?</span>
                <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[1] ? "rotate-180" : ""}`} />
              </button>
              {faqOpen[1] && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                  Kami menggunakan standar permainan 4 pemain yang disederhanakan dengan perolehan poin instan. Lembar skor detail akan dibagikan bersamaan dengan rulebook resmi begitu pendaftaran dikonfirmasi.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
              <button 
                onClick={() => toggleFaq(2)}
                className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
              >
                <span>Apakah ada biaya tersembunyi atau deposit?</span>
                <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[2] ? "rotate-180" : ""}`} />
              </button>
              {faqOpen[2] && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                  Tidak ada biaya sama sekali. Acara ini sepenuhnya gratis berdasarkan undangan terbatas yang didapatkan melalui proses seleksi formulir registrasi.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
              <button 
                onClick={() => toggleFaq(3)}
                className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
              >
                <span>Dapatkah saya mendaftar sebagai komunitas atau venue?</span>
                <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[3] ? "rotate-180" : ""}`} />
              </button>
              {faqOpen[3] && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                  Ya. Silakan pilih tab &quot;Komunitas / Venue&quot; pada bagian format di atas, atau klik tombol partnership kemitraan di area footer untuk mengajukan kolaborasi logistik atau penyediaan tempat.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="bg-red text-tile py-20 px-6 md:px-16 border-b border-ink relative overflow-hidden flex flex-col justify-center items-center text-center min-h-[528px]">
        {/* Overlapping glassmorphic circles */}
        <div className="absolute top-[-100px] left-[-100px] w-96 h-96 rounded-full border border-tile/10 pointer-events-none"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full border border-tile/10 pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl space-y-8 flex flex-col items-center">
          <span className="font-mono-label text-tile/70 bg-green-deep/30 px-3 py-1.5 rounded-[4px]">
            AMANKAN KURSIMU SEBELUM HABIS
          </span>

          <h2 className="font-bebas-style final-cta-title leading-[0.85] tracking-tight">
            Satu tanggal. Satu meja.<br />Banyak cerita.
          </h2>

          <p className="text-ivory/80 text-sm sm:text-base max-w-lg">
            Slot terbatas untuk 128 pemain saja. Jadilah bagian dari akhir pekan neo-vernacular paling seru tahun ini.
          </p>

          <div className="pt-2">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-tile text-ink font-mono-cta px-10 py-5 rounded-[4px] border border-ink shadow-custom-hero hover:bg-ivory hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all text-base"
            >
              Amankan Kursimu Sekarang
            </button>
          </div>

          {/* Small Brand Mark representation footer */}
          <div className="pt-6 flex justify-center items-center gap-3">
            <span className="font-mono-label text-tile/50">OFFICIAL MARK</span>
            <div className="w-12 h-[1px] bg-tile/20"></div>
            <BrandMark className="opacity-90" />
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-green-deep text-tile border-t border-ink py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 lg:gap-8">
          {/* Logo & Description */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <BrandMark />
              <div className="flex flex-col leading-none">
                <span className="font-bebas-style text-2xl text-ivory tracking-wide">MAHJONG</span>
                <span className="font-mono text-xs text-red font-bold tracking-[0.25em] -mt-0.5">TOURNAI</span>
              </div>
            </div>
            <p className="text-xs text-ivory/60 leading-relaxed max-w-sm">
              Ritual akhir pekan taktis berbahasa Indonesia dengan estetika cetak neo-vernacular meja hijau poster merah. Menghubungkan tradisi ubin Mahjong dengan kehangatan komunitas modern.
            </p>
          </div>

          {/* Col 1 - Explore */}
          <div className="space-y-4">
            <h5 className="font-mono-cta text-xs text-red">EXPLORE</h5>
            <ul className="space-y-2.5 text-xs text-ivory/60">
              <li><a href="#tentang" className="hover:text-tile transition-colors">Tentang Kami</a></li>
              <li><a href="#format" className="hover:text-tile transition-colors">Format Kompetisi</a></li>
              <li><a href="#jadwal" className="hover:text-tile transition-colors">Jadwal Acara</a></li>
              <li><a href="#faq" className="hover:text-tile transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Col 2 - Find Us */}
          <div className="space-y-4">
            <h5 className="font-mono-cta text-xs text-red">FIND US</h5>
            <ul className="space-y-2.5 text-xs text-ivory/60">
              <li><button onClick={() => handleLinkClick("Instagram resmi @mahjongtournai akan segera dirilis.")} className="hover:text-tile transition-colors text-left">Instagram</button></li>
              <li><button onClick={() => handleLinkClick("Discord server komunitas sedang disiapkan.")} className="hover:text-tile transition-colors text-left">Discord Server</button></li>
              <li><button onClick={() => handleLinkClick("Lokasi detail venue akan diumumkan via email.")} className="hover:text-tile transition-colors text-left">Lokasi Bogor</button></li>
            </ul>
          </div>

          {/* Col 3 - Next Move */}
          <div className="space-y-4">
            <h5 className="font-mono-cta text-xs text-red">NEXT MOVE</h5>
            <ul className="space-y-2.5 text-xs text-ivory/60 text-left">
              <li>
                <button 
                  onClick={() => handleLinkClick("Rulebook akan dibagikan setelah pendaftaran.")}
                  className="hover:text-tile transition-colors"
                >
                  Unduh Rulebook
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("Form partnership akan tersedia di tahap berikutnya.")}
                  className="hover:text-tile transition-colors"
                >
                  Form Partnership
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("Panduan akan dikirimkan ke email pendaftar.")}
                  className="hover:text-tile transition-colors"
                >
                  Unduh Panduan Lengkap
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="max-w-7xl mx-auto border-t border-tile/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-ivory/40">
          <div className="flex items-center space-x-2">
            <span>© 2030 MAHJONG TOURNAI. ALL RIGHTS RESERVED.</span>
            <span>|</span>
            <span>KOTA BOGOR, INDONESIA</span>
          </div>
          <div className="flex space-x-4">
            <button onClick={() => handleLinkClick("Syarat ketentuan layanan turnamen.")} className="hover:underline">TERMS OF SERVICE</button>
            <span>•</span>
            <button onClick={() => handleLinkClick("Kebijakan privasi peserta.")} className="hover:underline">PRIVACY POLICY</button>
          </div>
        </div>
      </footer>

      {/* 13. Registration Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-ink/80 z-[80] flex items-center justify-center p-4 backdrop-blur-xs transition-opacity duration-300"
          role="dialog"
          aria-modal="true"
          onClick={resetForm}
        >
          <div 
            className="bg-tile border-[1.5px] border-ink w-full max-w-[480px] rounded-[8px] p-6 sm:p-8 shadow-custom-modal-ink relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={resetForm}
              className="absolute top-4 right-4 text-ink hover:text-red p-1 transition-colors"
              aria-label="Tutup Dialog"
            >
              <X size={20} />
            </button>

            {!formSubmitted ? (
              <>
                {/* Form state */}
                <div className="mb-6 space-y-1">
                  <span className="font-mono-label text-red">FORM REGISTRASI</span>
                  <h3 className="font-bebas-style text-3xl sm:text-4xl text-ink leading-none">
                    Daftar Sebagai Peserta
                  </h3>
                  <p className="text-xs text-ink-soft">
                    Silakan isi data diri untuk mengajukan slot undangan meja Mahjong Tournai.
                  </p>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="fullName" className="font-mono-label text-[10px] text-ink font-bold block">
                      NAMA LENGKAP
                    </label>
                    <input 
                      type="text" 
                      id="fullName" 
                      name="fullName"
                      placeholder="Contoh: Anandaxing" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink placeholder-ink/40 font-medium"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-mono-label text-[10px] text-ink font-bold block">
                      ALAMAT EMAIL
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      placeholder="name@domain.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink placeholder-ink/40 font-medium"
                    />
                  </div>

                  {/* Experience dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="experience" className="font-mono-label text-[10px] text-ink font-bold block">
                      PENGALAMAN BERMAIN
                    </label>
                    <div className="relative">
                      <select 
                        id="experience" 
                        name="experience"
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink appearance-none cursor-pointer font-medium"
                      >
                        <option value="Baru pertama kali">Baru pertama kali (Ingin belajar)</option>
                        <option value="Paham dasar">Paham dasar (Bisa menyusun set ubin)</option>
                        <option value="Sering bermain di tongkrongan">Sering bermain di tongkrongan</option>
                        <option value="Kompetitif">Kompetitif (Siap bertaruh taktik)</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/60 pointer-events-none" />
                    </div>
                  </div>

                  {/* CTA Submit */}
                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full bg-red text-tile font-mono-cta text-center py-4 rounded-[4px] border border-ink shadow-[3px_4px_0px_var(--color-ink)] hover:bg-red-dark hover:shadow-[1px_1.5px_0px_var(--color-ink)] hover:translate-x-[2px] hover:translate-y-[2.5px] transition-all"
                    >
                      KIRIM PERMOHONAN
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Success state */
              <div className="py-6 flex flex-col items-center text-center space-y-5">
                <div className="w-16 h-16 bg-green-soft border-[1.5px] border-ink rounded-full flex items-center justify-center text-tile shadow-[3px_3px_0px_rgba(23,25,20,1)]">
                  <Check size={32} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-bebas-style text-3xl text-ink leading-none">
                    Pendaftaran Diterima!
                  </h3>
                  <p className="text-xs text-ink-soft max-w-sm leading-relaxed">
                    Terima kasih, <strong className="text-ink">{formData.name}</strong>. Tim Mahjong Tournai akan menyaring permohonan Anda dan menghubungi melalui <strong className="text-ink">{formData.email}</strong> dalam waktu dekat jika terpilih.
                  </p>
                </div>

                <div className="w-full pt-2">
                  <button 
                    onClick={resetForm}
                    className="w-full bg-ink text-tile font-mono-cta text-center py-3.5 rounded-[4px] border border-ink hover:bg-green-deep transition-colors"
                  >
                    KEMBALI KE BERANDA
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 14. Custom Toast Notifications */}
      <div className="fixed top-6 right-6 z-[90] flex flex-col gap-3 max-w-[340px] w-full pointer-events-none">
        {toasts.map((t) => (
          <div 
            key={t.id}
            className={`pointer-events-auto bg-tile border border-ink p-4 rounded-[4px] text-ink font-mono-cta text-xs flex justify-between items-center gap-3 animate-slide-in ${
              t.type === "success" 
                ? "border-green shadow-[4px_4px_0px_var(--color-green-soft)]" 
                : t.type === "error" 
                  ? "border-red shadow-[4px_4px_0px_var(--color-red)]" 
                  : "shadow-[4px_4px_0px_var(--color-ink)]"
            }`}
          >
            <div className="flex-1 flex gap-2 items-center">
              {t.type === "success" && <span className="w-2 h-2 rounded-full bg-green shrink-0"></span>}
              {t.type === "error" && <span className="w-2 h-2 rounded-full bg-red shrink-0"></span>}
              {t.type === "info" && <span className="w-2 h-2 rounded-full bg-ink shrink-0"></span>}
              <span>{t.message}</span>
            </div>
            <button 
              onClick={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))} 
              className="text-ink/40 hover:text-red p-0.5 shrink-0 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
