import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  CircleDashed,
  HelpCircle,
  TrendingUp,
  Pencil,
  Trash2,
  FileDown,
  MessageSquarePlus,
  StickyNote,
  Bookmark,
  Flag,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import ProgressBar from '../components/ProgressBar';
import ExportPanel from '../components/ExportPanel';
import SearchBar from '../components/SearchBar';
import ConfirmModal from '../components/ConfirmModal';
import { getStructuredFollowUpEntries } from '../data/followUps';

export default function Summary() {
  const navigate = useNavigate();
  const { questions, categories, stats, metadata, clearAnswer } = useInterview();

  const [filterCat, setFilterCat] = useState('all');
  const [filterStatus, setFilterStatus] = useState('answered');
  const [search, setSearch] = useState('');
  const [confirmClearTarget, setConfirmClearTarget] = useState(null);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const globalIndexMap = useMemo(() => {
    const map = {};
    questions.forEach((q, idx) => {
      map[q.id] = idx + 1;
    });
    return map;
  }, [questions]);

  const displayedQuestions = useMemo(() => {
    const kw = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (filterCat !== 'all' && q.categoryId !== filterCat) return false;
      if (filterStatus === 'answered' && !q.isAnswered) return false;
      if (filterStatus === 'unanswered' && q.isAnswered) return false;
      if (kw) {
        const hay = `${q.question} ${q.answer} ${q.selectedOption} ${q.notes} ${q.category}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [questions, filterCat, filterStatus, search]);

  const handleConfirmClear = () => {
    if (confirmClearTarget) {
      clearAnswer(confirmClearTarget.id);
      setConfirmClearTarget(null);
    }
  };

  return (
    <FadeContent className="space-y-6 pb-12">
      {/* Print-only Header */}
      <div className="hidden print:block print:mb-6 print:border-b print:pb-4">
        <h1 className="text-2xl font-bold text-[#0F172A]">
          Laporan Hasil Wawancara Tugas Akhir — Toko Malik
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Narasumber: {metadata?.respondentName || 'Mas Aris/Mba Novi'} • Peneliti:{' '}
          {metadata?.interviewerName || '-'} • Tanggal: {metadata?.interviewDate || '-'}
        </p>
        <p className="text-sm text-[#475569]">
          Kelengkapan: {stats.answered} / {stats.total} pertanyaan ({stats.percentage}%)
        </p>
      </div>

      {/* 4 Stat Cards — compact 2x2 grid on phones */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[
          { label: 'Total Soal', val: stats.total, icon: HelpCircle, grad: 'from-[#0284C7] to-[#38BDF8]' },
          { label: 'Sudah Dijawab', val: stats.answered, icon: CheckCircle2, grad: 'from-[#0D9488] to-[#2DD4BF]' },
          { label: 'Belum Dijawab', val: stats.unanswered, icon: CircleDashed, grad: 'from-[#2563EB] to-[#60A5FA]' },
          { label: 'Penyelesaian', val: `${stats.percentage}%`, icon: TrendingUp, grad: 'from-[#0284C7] to-[#06B6D4]' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="glass-card print-card rounded-2xl p-3.5 sm:rounded-3xl sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#475569] sm:text-xs dark:text-[#94A3B8]">
                    {card.label}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-[#0F172A] sm:mt-1.5 sm:text-3xl dark:text-white">
                    {card.val}
                  </p>
                </div>
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm sm:h-11 sm:w-11 sm:rounded-2xl ${card.grad}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Export Center */}
      <section className="no-print glass-card rounded-3xl p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-sm">
            <FileDown className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
              Ekspor Hasil Wawancara untuk Tugas Akhir
            </h2>
            <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              Unduh seluruh pertanyaan, jawaban, pilihan cepat, dan catatan ke format PDF, Word
              (.docx), Excel (.xlsx), atau JSON.
            </p>
          </div>
        </div>

        <ExportPanel />
      </section>

      {/* Progress per Category */}
      <section className="glass-card print-card rounded-3xl p-6">
        <h2 className="mb-4 text-lg font-extrabold text-[#0F172A] dark:text-white">
          Ringkasan Progres per Kategori
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {stats.byCategory.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/questions?category=${cat.id}`)}
              className="cursor-pointer rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] p-4 transition hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36]"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${cat.accent.badge}`}>
                    {cat.code}
                  </span>
                  <span className="truncate text-sm font-extrabold text-[#0F172A] dark:text-white">
                    {cat.name}
                  </span>
                </div>
                <span className="shrink-0 text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                  {cat.answered}/{cat.total}
                </span>
              </div>
              <ProgressBar value={cat.answered} max={cat.total} showPercentage={false} size="sm" />
            </div>
          ))}
        </div>
      </section>

      {/* Review & Manage Answers */}
      <section className="space-y-4">
        <div className="no-print glass-card rounded-3xl p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                Tinjau & Kelola Jawaban Wawancara
              </h2>
              <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                Lihat kembali, edit, atau hapus jawaban tertentu sebagai bahan analisis Tugas Akhir.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'answered', label: `Sudah Dijawab (${stats.answered})` },
                { id: 'all', label: `Semua (${stats.total})` },
                { id: 'unanswered', label: `Belum Dijawab (${stats.unanswered})` },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setFilterStatus(s.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                    filterStatus === s.id
                      ? 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-xs'
                      : 'bg-[#F0F9FF] text-[#334155] hover:bg-[#E0F2FE] dark:bg-[#102647] dark:text-[#CBD5E1]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="md:col-span-7">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Cari dalam pertanyaan, jawaban, atau catatan..."
              />
            </div>
            <div className="md:col-span-5">
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              >
                <option value="all">Semua Kategori (8 Kategori)</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}. {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {stats.answered === 0 && filterStatus === 'answered' ? (
          <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E0F2FE] text-[#0284C7] dark:bg-[#102E54] dark:text-[#38BDF8]">
              <MessageSquarePlus className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[#0F172A] dark:text-white">
              Belum ada jawaban wawancara yang tersimpan
            </h3>
            <p className="mt-1.5 max-w-md text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              Mulai sesi wawancara bersama Mas Aris/Mba Novi untuk mengisi jawaban.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/interview?q=1')}
                className="rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-md"
              >
                Mulai Wawancara Sekarang
              </button>
              <button
                type="button"
                onClick={() => setFilterStatus('all')}
                className="rounded-2xl border-2 border-[#0284C7] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0369A1] dark:border-[#38BDF8] dark:bg-[#102647] dark:text-[#7DD3FC]"
              >
                Tampilkan Semua {stats.total} Pertanyaan
              </button>
            </div>
          </div>
        ) : displayedQuestions.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center">
            <p className="text-sm font-semibold text-[#475569] dark:text-[#CBD5E1]">
              Tidak ada data yang cocok dengan filter atau kata kunci pencarian.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {displayedQuestions.map((q) => {
              const cat = categoryMap[q.categoryId];
              return (
                <div key={q.id} className="glass-card print-card rounded-3xl p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-xl bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
                          #{String(globalIndexMap[q.id] || q.id).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-bold text-[#475569] dark:text-[#94A3B8]">
                          {cat?.code}. {q.category}
                        </span>
                        {q.isBookmarked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[11px] font-bold text-[#0369A1]">
                            <Bookmark className="h-3 w-3 fill-current" /> Bookmark
                          </span>
                        )}
                        {q.needsFollowUp && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                            <Flag className="h-3 w-3 fill-current" /> Ditanyakan
                          </span>
                        )}
                      </div>

                      <h3 className="text-[15px] font-extrabold leading-relaxed text-[#0F172A] dark:text-white">
                        {q.question}
                      </h3>
                    </div>

                    <div className="no-print flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/interview?q=${q.id}`)}
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#BAE6FD] bg-white px-3 py-1.5 text-xs font-extrabold text-[#0369A1] transition hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#7DD3FC]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        {q.isAnswered ? 'Edit' : 'Jawab'}
                      </button>

                      {q.isAnswered && (
                        <button
                          type="button"
                          onClick={() => setConfirmClearTarget(q)}
                          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-200"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 dark:border-[#1E4270] dark:bg-[#0B1B33]">
                    {q.selectedOption && (
                      <div className="mb-2">
                        <span className="inline-block rounded-lg bg-[#0284C7] px-2.5 py-1 text-xs font-extrabold text-white">
                          Pilihan: {q.selectedOption}
                        </span>
                      </div>
                    )}
                    {q.answer ? (
                      <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
                        {q.answer}
                      </p>
                    ) : !q.selectedOption ? (
                      <p className="text-xs italic text-[#64748B] dark:text-[#94A3B8]">
                        Belum ada jawaban untuk pertanyaan ini.
                      </p>
                    ) : null}

                    {q.notes && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#A5F3FC] bg-[#ECFEFF] px-3 py-2 text-xs text-[#0E7490] dark:border-[#1B4A5E] dark:bg-[#0D2B38] dark:text-[#67E8F9]">
                        <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <div>
                          <span className="font-extrabold">Catatan Tambahan: </span>
                          <span className="whitespace-pre-line">{q.notes}</span>
                        </div>
                      </div>
                    )}

                    {/* Follow-up & Manual Follow-up Answers */}
                    {(() => {
                      const followUps = getStructuredFollowUpEntries(q);
                      if (followUps.length === 0) return null;
                      return (
                        <div className="mt-3 space-y-2 border-t border-[#BAE6FD] pt-3 dark:border-[#1B3A63]">
                          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] dark:text-[#7DD3FC]">
                            Jawaban Pertanyaan Lanjutan ({followUps.length})
                          </div>
                          <div className="space-y-1.5 border-l-2 border-[#38BDF8] pl-3">
                            {followUps.map((fu) => (
                              <div key={fu.id} className="text-xs leading-relaxed">
                                <span className="font-bold text-[#0369A1] dark:text-[#7DD3FC]">
                                  {fu.level >= 2 ? '↳ [Pendalaman] ' : fu.isManual ? '↳ [Manual] ' : '↳ '}
                                  {fu.question}
                                </span>
                                <div className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                                  {fu.answer}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <ConfirmModal
        open={Boolean(confirmClearTarget)}
        title="Hapus Jawaban Ini?"
        description="Jawaban, pilihan cepat, dan catatan tambahan pada pertanyaan ini akan dikosongkan."
        confirmText="Ya, Hapus Jawaban"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmClearTarget(null)}
      />
    </FadeContent>
  );
}
