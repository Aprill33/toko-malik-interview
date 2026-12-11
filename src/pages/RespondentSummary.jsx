import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  PenLine,
  ArrowRight,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import { AnimatedList, AnimatedListItem } from '../components/reactbits/AnimatedList';
import CircularProgress from '../components/CircularProgress';

export default function RespondentSummary() {
  const navigate = useNavigate();
  const { questions, metadata, stats, syncStatus } = useInterview();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (filter === 'answered') return q.isAnswered;
      if (filter === 'unanswered') return !q.isAnswered;
      return true;
    });
  }, [questions, filter]);

  return (
    <FadeContent className="mx-auto max-w-5xl space-y-6 pb-12">
      {/* Interactive Sky-Blue Summary Hero Card (No download buttons — Admin only) */}
      <section className="glass-card overflow-hidden rounded-[2rem]">
        <div className="bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-6 py-6 text-white sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5" />
                Ringkasan Wawancara
              </div>
              <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">Jawaban Saya</h1>
              <p className="mt-1 text-sm font-medium text-[#E0F2FE]">
                Narasumber:{' '}
                <strong className="text-white">{metadata?.respondentName || 'Mas Aris/Mba Novi'}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/interview?q=${stats.firstUnanswered || 1}`)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[#0369A1] shadow-md transition hover:-translate-y-0.5 hover:bg-[#F0F9FF]"
            >
              {stats.unanswered > 0 ? 'Lanjutkan Menjawab' : 'Tinjau Pertanyaan'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            {/* Circular Progress */}
            <div className="flex justify-center md:col-span-3">
              <CircularProgress
                percentage={stats.percentage}
                size={132}
                strokeWidth={12}
                label="Lengkap"
              />
            </div>

            {/* 2 Clear Counters + Reassuring Auto-Sync Status */}
            <div className="space-y-4 md:col-span-9">
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border-2 border-[#A7F3D0] bg-[#ECFDF5] p-4 dark:border-emerald-500/40 dark:bg-emerald-500/15">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                    Sudah Dijawab
                  </div>
                  <div className="mt-1 text-3xl font-extrabold text-emerald-700 dark:text-emerald-200">
                    {stats.answered}
                  </div>
                </div>
                <div className="rounded-2xl border-2 border-[#BAE6FD] bg-[#F0F9FF] p-4 dark:border-[#1E4270] dark:bg-[#10284A]">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-[#0369A1] dark:text-[#7DD3FC]">
                    Belum Dijawab
                  </div>
                  <div className="mt-1 text-3xl font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    {stats.unanswered}
                  </div>
                </div>
              </div>

              {/* Clean Reassurance Card (Replaces Download Buttons) */}
              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#BAE6FD] bg-[#F8FCFF] p-4 dark:border-[#1E4270] dark:bg-[#0D1F38]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-xs">
                  <Wifi className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                    {syncStatus === 'live'
                      ? 'Jawaban Otomatis Terkirim ke Peneliti'
                      : 'Jawaban Tersimpan Otomatis'}
                  </div>
                  <p className="mt-0.5 text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    Anda tidak perlu mengunduh atau mengirim file apa pun. Setiap jawaban yang Anda
                    isi langsung tercatat rapi dan dapat dilihat langsung oleh peneliti.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: `Semua (${stats.total})` },
          { id: 'answered', label: `Sudah Dijawab (${stats.answered})` },
          { id: 'unanswered', label: `Belum Dijawab (${stats.unanswered})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
              filter === item.id
                ? 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-md shadow-sky-500/20'
                : 'border-2 border-[#BAE6FD] bg-white text-[#0369A1] hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0E1F3A] dark:text-[#BAE6FD]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Animated Question & Answer Cards */}
      <AnimatedList key={filter} className="space-y-3">
        {filtered.map((q) => {
          const num = questions.findIndex((item) => item.id === q.id) + 1;
          return (
            <AnimatedListItem key={q.id}>
              <div className="glass-card rounded-3xl p-5 transition hover:border-[#0284C7]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
                        No. {num}
                      </span>
                      {q.isAnswered ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Sudah dijawab
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:bg-[#182E4F] dark:text-[#94A3B8]">
                          <Circle className="h-3.5 w-3.5" /> Belum dijawab
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-extrabold leading-snug text-[#0F172A] dark:text-white">
                      {q.question}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(`/interview?q=${q.id}`)}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                      q.isAnswered
                        ? 'border-2 border-[#0284C7] bg-white text-[#0369A1] hover:bg-[#F0F9FF] dark:border-[#38BDF8] dark:bg-[#102647] dark:text-[#7DD3FC]'
                        : 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-xs hover:brightness-105'
                    }`}
                  >
                    <PenLine className="h-3.5 w-3.5" />
                    {q.isAnswered ? 'Ubah Jawaban' : 'Jawab'}
                  </button>
                </div>

                {(q.selectedOption || q.answer) && (
                  <div className="mt-3 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 text-sm font-medium text-[#0F172A] dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-[#F1F5F9]">
                    {q.selectedOption && (
                      <span className="mb-1.5 mr-2 inline-block rounded-lg bg-[#0284C7] px-2.5 py-0.5 text-xs font-extrabold text-white">
                        {q.selectedOption}
                      </span>
                    )}
                    {q.answer && <p className="whitespace-pre-line">{q.answer}</p>}
                  </div>
                )}
              </div>
            </AnimatedListItem>
          );
        })}
      </AnimatedList>
    </FadeContent>
  );
}
