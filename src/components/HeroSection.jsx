import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  ListChecks,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ClipboardList,
  MessageCircleHeart,
  ShieldCheck,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';
import Magnet from './reactbits/Magnet';
import FloatingParticles from './reactbits/FloatingParticles';

export default function HeroSection() {
  const navigate = useNavigate();
  const { stats, lastQuestionId, researcherSession } = useInterview();

  const continueId = stats.answered > 0 ? stats.firstUnanswered : lastQuestionId || 1;

  return (
    <section className="animate-aurora relative overflow-hidden rounded-3xl border-2 border-[#BAE6FD] bg-gradient-to-br from-[#E0F2FE] via-[#FFFFFF] to-[#CFFAFE] p-5 shadow-xl shadow-sky-500/12 sm:rounded-[2.25rem] sm:p-10 lg:p-12 dark:border-[#1E4270] dark:from-[#0C2242] dark:via-[#0D1E38] dark:to-[#0C334D]">
      <FloatingParticles />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC] bg-white px-3.5 py-1.5 text-xs font-extrabold shadow-2xs dark:border-[#1E4270] dark:bg-[#10284A]">
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
              <ShinyText text="Panel Admin — Penelitian Tugas Akhir" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] px-3 py-1.5 text-xs font-extrabold text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin: {researcherSession?.displayName || 'Peneliti'}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl dark:text-white">
              <BlurText text="Toko Malik Interview Guide" delay={60} />
            </h1>
            <p className="max-w-2xl text-sm font-medium leading-relaxed text-[#334155] sm:text-base dark:text-[#CBD5E1]">
              Panduan wawancara untuk menggali informasi mengenai proses pengadaan, pengelolaan stok,
              dan penjualan Toko Malik.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Magnet magnetStrength={7} padding={24} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate('/interview?q=1')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-sky-500/35 transition-all hover:brightness-105 active:scale-[0.98] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <Play className="h-4 w-4 fill-current" />
                Mulai Wawancara
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => navigate(`/interview?q=${continueId}`)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0284C7] bg-white px-5 py-3 text-xs font-extrabold text-[#0369A1] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#F0F9FF] sm:w-auto sm:py-3.5 sm:text-sm dark:border-[#38BDF8] dark:bg-[#0D213D] dark:text-[#7DD3FC]"
            >
              Lanjutkan Wawancara
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0891B2] bg-[#ECFEFF] px-5 py-3 text-xs font-extrabold text-[#0E7490] transition-all hover:-translate-y-0.5 hover:bg-[#CFFAFE] sm:w-auto sm:py-3.5 sm:text-sm dark:border-[#22D3EE] dark:bg-[#0E3142] dark:text-[#67E8F9]"
            >
              <ListChecks className="h-4 w-4" />
              Kelola Semua Pertanyaan
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card relative mx-auto max-w-md rounded-[1.75rem] p-5 shadow-xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-sm">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                    Instrumen Wawancara
                  </div>
                  <div className="text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                    8 Kategori • {stats.total} Pertanyaan
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-[#0284C7] px-3 py-1 text-xs font-extrabold text-white">
                {stats.percentage}%
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { label: 'A. Pengadaan & Pembelian Barang', count: '14 soal', color: 'bg-[#0284C7]' },
                { label: 'B. Pengelolaan & Pengendalian Stok', count: '10 soal', color: 'bg-[#0891B2]' },
                { label: 'F. Penjualan Grosir & Eceran', count: '10 soal', color: 'bg-[#2563EB]' },
                { label: 'H. Kebutuhan Sistem Informasi', count: '9 soal', color: 'bg-[#0D9488]' },
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] px-3.5 py-2.5 dark:border-[#1E4270] dark:bg-[#102647]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${row.color}`} />
                    <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                      {row.label}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-[#0369A1] dark:text-[#7DD3FC]">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-3 dark:border-[#174C4D] dark:bg-[#0D2E30]">
              <div className="flex items-center gap-2.5">
                <MessageCircleHeart className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                <span className="text-xs font-extrabold text-[#0F766E] dark:text-[#5EEAD4]">
                  {stats.answered} dari {stats.total} pertanyaan terjawab
                </span>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
