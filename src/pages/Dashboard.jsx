import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HelpCircle,
  Layers,
  CheckCircle2,
  TrendingUp,
  PenTool,
  FileDown,
  ArrowRight,
  LogOut,
  Plus,
  Settings,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import HeroSection from '../components/HeroSection';
import CategoryCard from '../components/CategoryCard';
import ProgressBar from '../components/ProgressBar';
import ExportPanel from '../components/ExportPanel';

export default function Dashboard() {
  const navigate = useNavigate();
  const { stats, researcherSession, logoutResearcher } = useInterview();

  const statCards = [
    {
      label: 'Total Pertanyaan',
      value: stats.total,
      sub: stats.customCount > 0 ? `78 bawaan + ${stats.customCount} tambahan` : 'Seluruh instrumen TA',
      icon: HelpCircle,
      iconBg: 'from-[#0284C7] to-[#38BDF8]',
    },
    {
      label: 'Kategori Wawancara',
      value: stats.byCategory.length,
      sub: 'Pengadaan hingga sistem',
      icon: Layers,
      iconBg: 'from-[#0891B2] to-[#22D3EE]',
    },
    {
      label: 'Sudah Dijawab',
      value: stats.answered,
      sub: `${stats.unanswered} pertanyaan tersisa`,
      icon: CheckCircle2,
      iconBg: 'from-[#0D9488] to-[#2DD4BF]',
    },
    {
      label: 'Progres Wawancara',
      value: `${stats.percentage}%`,
      sub: `${stats.bookmarked} bookmark • ${stats.followUp} tandai`,
      icon: TrendingUp,
      iconBg: 'from-[#2563EB] to-[#06B6D4]',
      showBar: true,
    },
  ];

  return (
    <FadeContent className="space-y-8 pb-6">
      <HeroSection />

      {/* 4 Statistics — compact 2x2 grid on phones */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="glass-card rounded-2xl p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:shadow-md sm:rounded-3xl sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#475569] sm:text-xs dark:text-[#94A3B8]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:mt-1.5 sm:text-3xl dark:text-white">
                    {item.value}
                  </p>
                </div>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm sm:h-11 sm:w-11 sm:rounded-2xl ${item.iconBg}`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
              <p className="mt-1.5 truncate text-[11px] font-semibold text-[#475569] sm:mt-2 sm:text-xs dark:text-[#CBD5E1]">
                {item.sub}
              </p>
              {item.showBar && (
                <div className="mt-3">
                  <ProgressBar
                    value={stats.answered}
                    max={stats.total}
                    showPercentage={false}
                    size="sm"
                  />
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Admin Ocean Navy Control Strip */}
      <section className="rounded-3xl border-2 border-[#0284C7] bg-[#0B1E3D] p-6 text-white shadow-xl shadow-sky-950/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white shadow-md">
              <PenTool className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold text-white">
                  Kontrol Cepat Admin ({researcherSession?.displayName})
                </h2>
                <span className="rounded-md bg-[#38BDF8] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#082F49]">
                  Akses Penuh
                </span>
              </div>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#BAE6FD]">
                Jika ingin menyerahkan perangkat kepada Mas Aris/Mba Novi untuk menjawab sendiri,
                klik <strong>Keluar ke Mode Narasumber</strong> agar tampilan berubah menjadi mode
                narasumber yang sederhana tanpa menu admin.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#0369A1] shadow-xs transition hover:bg-[#F0F9FF]"
            >
              <Plus className="h-4 w-4" />
              Kelola Soal
            </button>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#1E4270] bg-[#102A52] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#193B6E]"
            >
              <Settings className="h-4 w-4" />
              Pengaturan
            </button>
            <button
              type="button"
              onClick={logoutResearcher}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-rose-500"
            >
              <LogOut className="h-4 w-4" />
              Keluar ke Mode Narasumber
            </button>
          </div>
        </div>
      </section>

      {/* 8 Category Cards Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              8 Kategori Wawancara Toko Malik
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#475569] dark:text-[#CBD5E1]">
              Klik kategori untuk mengelola daftar pertanyaan atau melihat progres per bagian.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/questions')}
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0284C7] transition hover:underline dark:text-[#38BDF8]"
          >
            Kelola Semua {stats.total} Pertanyaan
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.byCategory.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onClick={() => navigate(`/questions?category=${cat.id}`)}
            />
          ))}
        </div>
      </section>

      {/* Export Strip */}
      <section className="glass-card rounded-3xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white">
              <FileDown className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#0F172A] dark:text-white">
                Ekspor Otomatis Hasil Wawancara
              </h3>
              <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                Generate seluruh pertanyaan & jawaban siap olah ke PDF, Word (.docx), Excel (.xlsx),
                atau JSON.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/summary')}
            className="text-xs font-extrabold text-[#0284C7] hover:underline dark:text-[#38BDF8]"
          >
            Buka Ringkasan & Ekspor →
          </button>
        </div>
        <ExportPanel compact />
      </section>
    </FadeContent>
  );
}
