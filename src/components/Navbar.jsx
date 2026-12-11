import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Moon,
  Sun,
  Lock,
  LogOut,
  Search,
  Home,
  PenLine,
  ClipboardCheck,
  Database,
  Wifi,
  WifiOff,
  Loader2,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import SearchBar from './SearchBar';

const ADMIN_PAGE_TITLES = {
  '/': { title: 'Dashboard Admin', sub: 'Ringkasan progres & kontrol wawancara Toko Malik' },
  '/questions': { title: 'Kelola Pertanyaan', sub: 'Tambah, edit, atau hapus daftar pertanyaan wawancara' },
  '/interview': { title: 'Mode Wawancara', sub: 'Pandu wawancara langsung & pertanyaan lanjutan bercabang' },
  '/bookmarks': { title: 'Bookmark & Tindak Lanjut', sub: 'Daftar pertanyaan penting yang ditandai' },
  '/summary': { title: 'Ringkasan & Ekspor', sub: 'Tinjau jawaban & unduh PDF, Word, Excel, JSON' },
  '/settings': { title: 'Pengaturan Admin', sub: 'Database Supabase, akun admin, profil laporan & reset data' },
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    stats,
    isResearcher,
    hasResearcherAccount,
    setLoginModalOpen,
    logoutResearcher,
    darkMode,
    toggleDarkMode,
    globalSearch,
    setGlobalSearch,
    syncStatus,
  } = useInterview();

  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchChange = (val) => {
    setGlobalSearch(val);
    if (val.trim().length > 0 && location.pathname !== '/questions') {
      navigate('/questions');
    }
  };

  const handleLogout = () => {
    logoutResearcher();
    navigate('/');
  };

  // =========================================================================
  // 1. ADMIN TOP HEADER (Ultra-spacious! Navigation menus live in Left Mini Icon-Rail
  //    on Desktop & React Bits Bottom Dock on Mobile, so Keluar Admin never clips!)
  // =========================================================================
  if (isResearcher) {
    const pageMeta = ADMIN_PAGE_TITLES[location.pathname] || ADMIN_PAGE_TITLES['/'];

    return (
      <header className="no-print sticky top-0 z-30 border-b-2 border-[#0284C7]/60 bg-[#0B1E3D]/95 text-white shadow-md shadow-sky-950/25 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-15 items-center justify-between gap-3 sm:h-17">
            {/* Left: Mobile Brand (hidden on lg since AdminSidebar has the TM logo) + Desktop Page Title */}
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex min-w-0 items-center gap-2 text-left lg:hidden"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#2563EB] text-xs font-extrabold text-white shadow-md">
                  TM
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-extrabold text-white sm:text-sm">
                      Toko Malik
                    </span>
                    <span className="shrink-0 rounded-md bg-[#38BDF8] px-1.5 py-0.5 text-[9px] font-extrabold text-[#082F49]">
                      ADMIN
                    </span>
                  </div>
                </div>
              </button>

              <div className="hidden min-w-0 lg:block">
                <div className="flex items-center gap-2">
                  <h2 className="truncate text-base font-extrabold tracking-tight text-white">
                    {pageMeta.title}
                  </h2>
                  <span className="rounded-md bg-[#38BDF8]/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#7DD3FC]">
                    Admin
                  </span>
                </div>
                <p className="truncate text-xs font-medium text-[#BAE6FD]/85">{pageMeta.sub}</p>
              </div>
            </div>

            {/* Right: Spacious Status & Controls — Zero Clipping! */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/settings')}
                title="Status koneksi database real-time Supabase"
                className={`inline-flex h-8.5 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-xs font-extrabold transition sm:h-9.5 sm:px-3.5 ${
                  syncStatus === 'live'
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                    : syncStatus === 'syncing' || syncStatus === 'connecting'
                    ? 'border-sky-400/50 bg-sky-500/20 text-sky-200'
                    : syncStatus === 'error'
                    ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                    : 'border-[#1E3F6B] bg-[#102A52] text-[#BAE6FD] hover:bg-[#193B6E]'
                }`}
              >
                {syncStatus === 'live' ? (
                  <>
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <Wifi className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Live DB</span>
                  </>
                ) : syncStatus === 'syncing' || syncStatus === 'connecting' ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                    <span className="hidden sm:inline">Sinkron...</span>
                  </>
                ) : syncStatus === 'error' ? (
                  <>
                    <WifiOff className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">DB Error</span>
                  </>
                ) : (
                  <>
                    <Database className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">Mode Lokal</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Cari pertanyaan"
                title="Cari pertanyaan"
                className={`flex h-8.5 w-8.5 items-center justify-center rounded-xl border transition sm:h-9.5 sm:w-9.5 ${
                  searchOpen || globalSearch
                    ? 'border-[#38BDF8] bg-[#193B6E] text-white'
                    : 'border-[#1E3F6B] bg-[#102A52] text-[#BAE6FD] hover:bg-[#193B6E]'
                }`}
              >
                <Search className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label="Ganti tema"
                title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
                className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[#1E3F6B] bg-[#102A52] text-[#7DD3FC] transition hover:bg-[#193B6E] sm:h-9.5 sm:w-9.5"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                title="Keluar dari Admin ke tampilan Narasumber"
                className="inline-flex h-8.5 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-rose-600 px-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-500 sm:h-9.5 sm:px-4"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Keluar Admin</span>
                <span className="sm:hidden">Keluar</span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-3.5 pt-1">
                  <SearchBar
                    value={globalSearch}
                    onChange={handleSearchChange}
                    placeholder="Cari pertanyaan, jawaban, atau catatan..."
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    );
  }

  // =========================================================================
  // 2. NARASUMBER TOP NAVBAR (Desktop top pill nav; Mobile menu lives in Bottom Dock!)
  // =========================================================================
  const respondentNav = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/interview', label: 'Jawab Pertanyaan', icon: PenLine },
    {
      to: '/summary',
      label: 'Jawaban Saya',
      icon: ClipboardCheck,
      badge: `${stats.answered}/${stats.total}`,
    },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#BAE6FD] bg-white/88 shadow-sm shadow-sky-500/8 backdrop-blur-xl dark:border-[#1E3F6B] dark:bg-[#0A1930]/88">
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div className="flex h-15 items-center justify-between gap-2 sm:h-18 sm:gap-3">
          {/* Luminous Sky Brand */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-w-0 shrink items-center gap-2 text-left transition hover:opacity-90 sm:shrink-0 sm:gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] text-xs font-extrabold text-white shadow-md shadow-sky-500/30 sm:h-10 sm:w-10 sm:rounded-2xl sm:text-sm">
              TM
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-extrabold leading-tight text-[#0F172A] sm:text-sm dark:text-white">
                Wawancara Toko Malik
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#0284C7] sm:text-[11px] dark:text-[#38BDF8]">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    syncStatus === 'live' ? 'animate-pulse bg-emerald-500' : 'bg-[#06B6D4]'
                  }`}
                />
                <span className="truncate">
                  {syncStatus === 'live' ? 'Terhubung Online' : 'Halaman Narasumber'}
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Interactive Sky Pill Navigation */}
          <nav
            aria-label="Navigasi Narasumber"
            className="hidden items-center gap-1 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-1 md:flex dark:border-[#1E3F6B] dark:bg-[#0F2444]"
          >
            {respondentNav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] text-white shadow-md shadow-sky-500/25'
                        : 'text-[#0F172A] hover:bg-white hover:text-[#0284C7] dark:text-[#E2E8F0] dark:hover:bg-[#173257] dark:hover:text-[#7DD3FC]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-[#0284C7] dark:text-[#38BDF8]'
                        }`}
                      />
                      <span>{item.label}</span>
                      {item.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                            isActive
                              ? 'bg-white/25 text-white'
                              : 'bg-white text-[#0369A1] shadow-2xs dark:bg-[#173257] dark:text-[#7DD3FC]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Theme + Discreet Admin Login */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Mode Terang' : 'Mode Gelap'}
              title={darkMode ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
              className="flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] text-[#0284C7] transition hover:scale-105 hover:bg-[#E0F2FE] dark:border-[#1E3F6B] dark:bg-[#102647] dark:text-[#38BDF8]"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              title="Khusus Admin / Pembuat Pertanyaan"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#BAE6FD] bg-white px-3 py-2 text-xs font-bold text-[#0369A1] shadow-2xs transition hover:border-[#0284C7] hover:bg-[#F0F9FF] dark:border-[#1E3F6B] dark:bg-[#102647] dark:text-[#7DD3FC] dark:hover:border-[#38BDF8]"
            >
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>{hasResearcherAccount ? 'Admin' : 'Setup Admin'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
