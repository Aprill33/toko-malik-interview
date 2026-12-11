import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  SlidersHorizontal,
  Sparkles,
  Play,
  PenTool,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import { AnimatedList, AnimatedListItem } from '../components/reactbits/AnimatedList';
import SearchBar from '../components/SearchBar';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import QuestionEditorModal from '../components/QuestionEditorModal';
import ConfirmModal from '../components/ConfirmModal';

export default function Questions() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    categories,
    questions,
    stats,
    isResearcher,
    globalSearch,
    setGlobalSearch,
    deleteQuestion,
  } = useInterview();

  const activeCategoryParam = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(activeCategoryParam);
  const [statusFilter, setStatusFilter] = useState('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [deletingQuestion, setDeletingQuestion] = useState(null);

  useEffect(() => {
    setSelectedCategory(activeCategoryParam);
  }, [activeCategoryParam]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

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

  const filteredQuestions = useMemo(() => {
    const keyword = globalSearch.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedCategory !== 'all' && q.categoryId !== selectedCategory) return false;
      if (statusFilter === 'answered' && !q.isAnswered) return false;
      if (statusFilter === 'unanswered' && q.isAnswered) return false;
      if (statusFilter === 'bookmarked' && !q.isBookmarked) return false;
      if (statusFilter === 'followup' && !q.needsFollowUp) return false;
      if (keyword) {
        const hay = `${q.question} ${q.category} ${q.answer} ${q.notes} ${q.targetRespondent}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });
  }, [questions, selectedCategory, statusFilter, globalSearch]);

  const currentCategoryObj =
    selectedCategory === 'all'
      ? null
      : stats.byCategory.find((c) => c.id === selectedCategory) || null;

  const currentCatIdx = categories.findIndex((c) => c.id === selectedCategory);
  const prevCategory = currentCatIdx > 0 ? categories[currentCatIdx - 1] : null;
  const nextCategory =
    currentCatIdx >= 0 && currentCatIdx < categories.length - 1
      ? categories[currentCatIdx + 1]
      : null;

  const handleOpenAdd = () => {
    setEditingQuestion(null);
    setEditorOpen(true);
  };

  const handleOpenEdit = (q) => {
    setEditingQuestion(q);
    setEditorOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingQuestion) {
      deleteQuestion(deletingQuestion.id);
      setDeletingQuestion(null);
    }
  };

  return (
    <FadeContent className="space-y-6 pb-10">
      <div className="glass-card rounded-3xl p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
                Kelola Daftar Pertanyaan
              </h1>
              <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
                {filteredQuestions.length} tampil
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              Tambah, edit, atau hapus pertanyaan serta atur jenis pilihan jawaban untuk narasumber.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isResearcher && (
              <button
                type="button"
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-sky-500/25 transition hover:brightness-105 active:scale-95"
              >
                <Plus className="h-4 w-4" />
                Tambah Pertanyaan
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                navigate(`/interview?q=${filteredQuestions[0]?.id || stats.firstUnanswered || 1}`)
              }
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#0284C7] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0369A1] transition hover:bg-[#F0F9FF] dark:border-[#38BDF8] dark:bg-[#102647] dark:text-[#7DD3FC]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Mulai Wawancara
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SearchBar
              value={globalSearch}
              onChange={setGlobalSearch}
              placeholder="Cari kata kunci pertanyaan, jawaban, atau narasumber (Mas Aris/Mba Novi)..."
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:items-center lg:col-span-6 lg:justify-end">
            <SlidersHorizontal className="hidden h-4 w-4 text-[#0284C7] sm:block" />
            {[
              { id: 'all', label: 'Semua' },
              { id: 'answered', label: `Sudah (${stats.answered})` },
              { id: 'unanswered', label: `Belum (${stats.unanswered})` },
              { id: 'bookmarked', label: `Bookmark (${stats.bookmarked})` },
              { id: 'followup', label: `Ditanyakan (${stats.followUp})` },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setStatusFilter(pill.id)}
                className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  statusFilter === pill.id
                    ? 'bg-[#0284C7] text-white shadow-xs'
                    : 'bg-[#F0F9FF] text-[#334155] hover:bg-[#E0F2FE] dark:bg-[#102647] dark:text-[#CBD5E1]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto border-t border-[#E0F2FE] pb-1 pt-4 sm:flex-wrap dark:border-[#1B3A63]">
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-extrabold transition ${
              selectedCategory === 'all'
                ? 'border-transparent bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-sm'
                : 'border-[#BAE6FD] bg-white text-[#334155] hover:bg-[#F0F9FF] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            Semua Kategori
            <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
              {stats.answered}/{stats.total}
            </span>
          </button>

          {stats.byCategory.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-extrabold transition ${
                  active
                    ? 'border-transparent bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-sm'
                    : 'border-[#BAE6FD] bg-white text-[#334155] hover:border-[#0284C7] hover:bg-[#F0F9FF] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]'
                }`}
              >
                <span>
                  {cat.code}. {cat.shortName}
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? 'bg-white/25 text-white'
                      : 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#163661] dark:text-[#7DD3FC]'
                  }`}
                >
                  {cat.answered}/{cat.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {currentCategoryObj && (
        <div className="glass-card rounded-3xl p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${currentCategoryObj.accent.badge}`}>
                  Kategori {currentCategoryObj.code}
                </span>
                <span className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
                  {currentCategoryObj.answered} dari {currentCategoryObj.total} pertanyaan terjawab
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                {currentCategoryObj.name}
              </h2>
              <p className="text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {currentCategoryObj.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                disabled={!prevCategory}
                onClick={() => prevCategory && handleSelectCategory(prevCategory.id)}
                className="inline-flex items-center gap-1 rounded-xl border-2 border-[#BAE6FD] bg-white px-3 py-2 text-xs font-extrabold text-[#0369A1] transition hover:bg-[#F0F9FF] disabled:opacity-40 dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#BAE6FD]"
              >
                <ChevronLeft className="h-4 w-4" />
                {prevCategory ? `Kat. ${prevCategory.code}` : 'Awal'}
              </button>
              <button
                type="button"
                disabled={!nextCategory}
                onClick={() => nextCategory && handleSelectCategory(nextCategory.id)}
                className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-3 py-2 text-xs font-extrabold text-white transition hover:brightness-105 disabled:opacity-40"
              >
                {nextCategory ? `Kat. ${nextCategory.code}` : 'Akhir'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4">
            <ProgressBar
              value={currentCategoryObj.answered}
              max={currentCategoryObj.total}
              label={`Progres Kategori ${currentCategoryObj.code}`}
              size="sm"
            />
          </div>
        </div>
      )}

      {isResearcher && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#7DD3FC] bg-[#E0F2FE]/80 px-4 py-3 text-xs font-semibold text-[#0369A1] dark:border-[#1E4270] dark:bg-[#10284A] dark:text-[#BAE6FD]">
          <span className="inline-flex items-center gap-2">
            <PenTool className="h-4 w-4 shrink-0" />
            Mode Admin aktif: gunakan tombol Edit/Hapus di setiap kartu atau klik{' '}
            <strong>+ Tambah Pertanyaan</strong> untuk menyesuaikan instrumen wawancara.
          </span>
        </div>
      )}

      {filteredQuestions.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7] dark:bg-[#102E54] dark:text-[#38BDF8]">
            <Sparkles className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base font-extrabold text-[#0F172A] dark:text-white">
            Tidak ada pertanyaan yang cocok
          </h3>
          <p className="mt-1 max-w-md text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
            Ubah kata kunci pencarian atau reset filter untuk menampilkan seluruh pertanyaan.
          </p>
          <button
            type="button"
            onClick={() => {
              setGlobalSearch('');
              setStatusFilter('all');
              handleSelectCategory('all');
            }}
            className="mt-4 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-4 py-2 text-xs font-extrabold text-white shadow-sm"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <AnimatedList
          key={`${selectedCategory}-${statusFilter}-${globalSearch}`}
          className="space-y-3.5"
        >
          {filteredQuestions.map((q) => (
            <AnimatedListItem key={q.id}>
              <QuestionCard
                question={q}
                displayNumber={globalIndexMap[q.id] || q.id}
                categoryCode={categoryMap[q.categoryId]?.code}
                onOpenInterview={(id) => navigate(`/interview?q=${id}`)}
                onEdit={isResearcher ? handleOpenEdit : null}
                onDelete={isResearcher ? (item) => setDeletingQuestion(item) : null}
              />
            </AnimatedListItem>
          ))}
        </AnimatedList>
      )}

      <QuestionEditorModal
        open={editorOpen}
        initialQuestion={editingQuestion}
        defaultCategoryId={selectedCategory !== 'all' ? selectedCategory : 'pengadaan'}
        onClose={() => setEditorOpen(false)}
      />

      <ConfirmModal
        open={Boolean(deletingQuestion)}
        title="Hapus Pertanyaan?"
        description={
          deletingQuestion
            ? `Pertanyaan "${deletingQuestion.question}" beserta jawabannya akan dihapus dari daftar.`
            : ''
        }
        confirmText="Ya, Hapus"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingQuestion(null)}
      />
    </FadeContent>
  );
}
