import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { InterviewProvider, useInterview } from './context/InterviewContext';
import Navbar from './components/Navbar';
import AdminSidebar from './components/AdminSidebar';
import MobileDock from './components/reactbits/MobileDock';
import ResearcherAuthModal from './components/ResearcherAuthModal';
import ToastContainer from './components/ToastContainer';

// Admin (Peneliti / Pembuat Pertanyaan) Pages
import Dashboard from './pages/Dashboard';
import Questions from './pages/Questions';
import Interview from './pages/Interview';
import Bookmarks from './pages/Bookmarks';
import Summary from './pages/Summary';
import Settings from './pages/Settings';

// Narasumber (Yang Diwawancarai) Interactive Pages
import RespondentHome from './pages/RespondentHome';
import RespondentInterview from './pages/RespondentInterview';
import RespondentSummary from './pages/RespondentSummary';

function AdminProtectedRoute({ children }) {
  const { isResearcher, setLoginModalOpen, hasResearcherAccount } = useInterview();
  const navigate = useNavigate();

  if (isResearcher) {
    return children;
  }

  return (
    <div className="mx-auto my-12 max-w-lg">
      <div className="glass-card rounded-[2rem] p-8 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-lg shadow-sky-500/30">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="mt-5 text-xl font-extrabold text-[#0F172A] dark:text-white">
          Menu Khusus Admin (Pembuat Pertanyaan)
        </h2>
        <p className="mt-2 text-sm font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
          Halaman ini hanya dapat diakses oleh Admin/Peneliti. Silakan login terlebih dahulu, atau
          kembali ke beranda narasumber untuk mengisi jawaban wawancara.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setLoginModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
          >
            <Lock className="h-4 w-4" />
            {hasResearcherAccount ? 'Login Admin' : 'Buat Akun Admin'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#0284C7] bg-white px-5 py-3 text-sm font-extrabold text-[#0369A1] transition hover:bg-[#F0F9FF] dark:border-[#38BDF8] dark:bg-[#102647] dark:text-[#7DD3FC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}

function AppShell() {
  const { isResearcher } = useInterview();

  return (
    <div className="bg-sky-grid relative flex min-h-screen overflow-x-hidden bg-[#F0F8FF] text-[#0F172A] transition-colors duration-250 dark:bg-[#071324] dark:text-[#F8FAFC]">
      {/* Luminous Ambient Sky-Blue Decorative Glows */}
      <div
        className="no-print pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#7DD3FC]/30 blur-3xl dark:bg-[#0284C7]/15" />
        <div className="absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#67E8F9]/25 blur-3xl dark:bg-[#06B6D4]/12" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#BAE6FD]/40 blur-3xl dark:bg-[#2563EB]/12" />
      </div>

      {/* Admin-Only Collapsible Mini Icon-Rail Sidebar (Desktop lg+) */}
      {isResearcher && <AdminSidebar />}

      {/* Right Column: Top Navbar + Content + Footer */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main
          className={`mx-auto w-full flex-1 px-3 pt-4 sm:px-6 sm:pt-7 ${
            isResearcher ? 'max-w-7xl lg:px-8' : 'max-w-6xl'
          }`}
        >
          <Routes>
            <Route path="/" element={isResearcher ? <Dashboard /> : <RespondentHome />} />
            <Route
              path="/interview"
              element={isResearcher ? <Interview /> : <RespondentInterview />}
            />
            <Route
              path="/summary"
              element={isResearcher ? <Summary /> : <RespondentSummary />}
            />

            <Route
              path="/questions"
              element={
                <AdminProtectedRoute>
                  <Questions />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/bookmarks"
              element={
                <AdminProtectedRoute>
                  <Bookmarks />
                </AdminProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <AdminProtectedRoute>
                  <Settings />
                </AdminProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Crisp Footer */}
        <footer
          className={`no-print mt-10 border-t border-[#BAE6FD] bg-white/80 py-5 backdrop-blur-md dark:border-[#1B3A63] dark:bg-[#09182E]/85 ${
            isResearcher ? 'pb-28 lg:pb-5' : 'pb-28 md:pb-5'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs font-semibold text-[#475569] sm:flex-row sm:px-6 lg:px-8 dark:text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-[10px] font-extrabold text-white">
                TM
              </span>
              <span>
                {isResearcher
                  ? 'Toko Malik Interview Guide — Panel Admin Peneliti'
                  : 'Wawancara Toko Malik — Jawaban tersimpan otomatis'}
              </span>
            </div>
            <span>
              {isResearcher
                ? 'Ekspor PDF, Word (.docx), Excel (.xlsx) & JSON'
                : 'Terima kasih atas waktu dan bantuannya'}
            </span>
          </div>
        </footer>
      </div>

      <MobileDock />
      <ResearcherAuthModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <InterviewProvider>
        <AppShell />
      </InterviewProvider>
    </BrowserRouter>
  );
}
