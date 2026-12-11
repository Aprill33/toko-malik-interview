import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  User,
  CheckCircle2,
  FileBarChart2,
  Pencil,
  Bookmark,
  Flag,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import ProgressBar from '../components/ProgressBar';
import AnswerForm from '../components/AnswerForm';
import QuestionEditorModal from '../components/QuestionEditorModal';

export default function Interview() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    categories,
    questions,
    stats,
    lastQuestionId,
    setLastQuestionId,
    isResearcher,
    metadata,
  } = useInterview();

  const [showNavigator, setShowNavigator] = useState(false);
  const [direction, setDirection] = useState(1);
  const [editorOpen, setEditorOpen] = useState(false);

  const queryId = Number(searchParams.get('q'));
  const currentIndex = useMemo(() => {
    if (queryId) {
      const found = questions.findIndex((q) => q.id === queryId);
      if (found >= 0) return found;
    }
    const lastFound = questions.findIndex((q) => q.id === lastQuestionId);
    return lastFound >= 0 ? lastFound : 0;
  }, [questions, queryId, lastQuestionId]);

  const currentQuestion = questions[currentIndex] || questions[0];

  useEffect(() => {
    if (currentQuestion) {
      setLastQuestionId(currentQuestion.id);
    }
  }, [currentQuestion?.id, setLastQuestionId]);

  const currentCategory = useMemo(
    () => categories.find((c) => c.id === currentQuestion?.categoryId) || categories[0],
    [categories, currentQuestion]
  );

  const categoryQuestions = useMemo(
    () => questions.filter((q) => q.categoryId === currentQuestion?.categoryId),
    [questions, currentQuestion]
  );

  const indexInCategory = useMemo(
    () => categoryQuestions.findIndex((q) => q.id === currentQuestion?.id),
    [categoryQuestions, currentQuestion]
  );

  const goToQuestion = (targetId, dir = 1) => {
    setDirection(dir);
    setSearchParams({ q: String(targetId) });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToQuestion(questions[currentIndex - 1].id, -1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      goToQuestion(questions[currentIndex + 1].id, 1);
    }
  };

  const handleCategoryJump = (catId) => {
    const firstInCat = questions.find((q) => q.categoryId === catId);
    if (firstInCat) {
      goToQuestion(firstInCat.id, 1);
    }
  };

  if (!currentQuestion) return null;

  return (
    <FadeContent className="mx-auto max-w-5xl space-y-4 pb-8 sm:space-y-5 sm:pb-12">
      <div className="glass-card rounded-2xl p-3.5 sm:rounded-3xl sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <select
              value={currentQuestion.categoryId}
              onChange={(e) => handleCategoryJump(e.target.value)}
              aria-label="Pilih kategori wawancara"
              className="w-full max-w-full truncate rounded-xl border-2 border-[#BAE6FD] bg-white px-3 py-2 text-xs font-extrabold text-[#0369A1] outline-none focus:border-[#0284C7] sm:w-auto sm:rounded-2xl sm:px-3.5 dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#BAE6FD]"
            >
              {stats.byCategory.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.code}. {cat.name} ({cat.answered}/{cat.total})
                </option>
              ))}
            </select>

            <span className="rounded-xl bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-extrabold text-[#0369A1] sm:px-3 sm:py-1.5 sm:text-xs dark:bg-[#102E54] dark:text-[#7DD3FC]">
              #{currentIndex + 1} / {questions.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <button
              type="button"
              onClick={() => setShowNavigator((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition ${
                showNavigator
                  ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1] dark:bg-[#12345E] dark:text-[#7DD3FC]'
                  : 'border-[#BAE6FD] bg-white text-[#334155] hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Peta ({stats.answered}/{stats.total})</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/summary')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#0891B2] bg-[#ECFEFF] px-3 py-2 text-xs font-extrabold text-[#0E7490] transition hover:bg-[#CFFAFE] dark:border-[#22D3EE] dark:bg-[#0E3142] dark:text-[#67E8F9]"
            >
              <FileBarChart2 className="h-3.5 w-3.5 shrink-0" />
              Ringkasan
            </button>
          </div>
        </div>

        <div className="mt-3.5">
          <ProgressBar
            value={stats.answered}
            max={stats.total}
            label={`Progres Keseluruhan Wawancara (${metadata?.respondentName || 'Toko Malik'})`}
            size="md"
          />
        </div>

        <AnimatePresence>
          {showNavigator && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 border-t border-[#E0F2FE] pt-4 dark:border-[#1B3A63]">
                <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12 md:grid-cols-16">
                  {questions.map((q, idx) => {
                    const isCurrent = q.id === currentQuestion.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          goToQuestion(q.id, idx >= currentIndex ? 1 : -1);
                          setShowNavigator(false);
                        }}
                        title={`No. ${idx + 1}: ${q.question}`}
                        className={`relative flex h-8 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                          isCurrent
                            ? 'bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-sm ring-2 ring-[#7DD3FC]'
                            : q.isAnswered
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-[#F0F9FF] text-[#334155] hover:bg-[#E0F2FE] dark:bg-[#102647] dark:text-[#CBD5E1]'
                        }`}
                      >
                        {idx + 1}
                        {q.isBookmarked && (
                          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#0284C7]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: direction * 26 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -26 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card overflow-hidden rounded-3xl shadow-xl sm:rounded-[2rem]"
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#06B6D4]" />
          <div className="p-4 sm:p-8 lg:p-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5 sm:gap-3">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-3 py-1 text-xs font-extrabold tracking-wide text-white shadow-sm sm:rounded-2xl sm:px-3.5 sm:py-1.5 sm:text-sm">
                  {String(indexInCategory + 1).padStart(2, '0')} /{' '}
                  {String(categoryQuestions.length).padStart(2, '0')}
                </span>

                <span className="rounded-full bg-[#0F172A] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white sm:px-3 sm:text-[11px] dark:bg-[#38BDF8] dark:text-[#082F49]">
                  Pertanyaan Utama
                </span>

                <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold sm:px-3 sm:text-xs ${currentCategory.accent.badge}`}>
                  {currentCategory.code}. {currentCategory.shortName}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FF] px-2.5 py-1 text-[11px] font-bold text-[#334155] sm:px-3 sm:text-xs dark:bg-[#102647] dark:text-[#CBD5E1]">
                  <User className="h-3 w-3 text-[#0284C7] sm:h-3.5 sm:w-3.5 dark:text-[#38BDF8]" />
                  {currentQuestion.targetRespondent || 'Mas Aris/Mba Novi'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {currentQuestion.isAnswered && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Terjawab
                  </span>
                )}
                {currentQuestion.isBookmarked && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-1 text-xs font-bold text-[#0369A1]">
                    <Bookmark className="h-3 w-3 fill-current" />
                  </span>
                )}
                {currentQuestion.needsFollowUp && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
                    <Flag className="h-3 w-3 fill-current" />
                  </span>
                )}
                {isResearcher && (
                  <button
                    type="button"
                    onClick={() => setEditorOpen(true)}
                    className="inline-flex items-center gap-1 rounded-xl border-2 border-[#BAE6FD] bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#0369A1] transition hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#7DD3FC]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Soal
                  </button>
                )}
              </div>
            </div>

            <h2 className="mb-5 text-lg font-extrabold leading-relaxed tracking-tight text-[#0F172A] sm:mb-7 sm:text-2xl lg:text-[1.65rem] dark:text-white">
              {currentQuestion.question}
            </h2>

            <AnswerForm question={currentQuestion} />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-2 items-center gap-2.5 sm:flex sm:flex-wrap sm:justify-between">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={handlePrev}
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-3 text-xs font-extrabold text-[#0369A1] shadow-xs transition hover:-translate-x-0.5 hover:border-[#0284C7] disabled:opacity-40 sm:px-5 sm:text-sm dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#BAE6FD]"
        >
          <ChevronLeft className="h-4 w-4 shrink-0" />
          Sebelumnya
        </button>

        <div className="hidden text-center text-xs font-bold text-[#475569] sm:block dark:text-[#94A3B8]">
          Kategori {currentCategory.code} • Soal {indexInCategory + 1} dari {categoryQuestions.length}
        </div>

        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-sky-500/30 transition hover:translate-x-0.5 hover:brightness-105 sm:px-6 sm:text-sm"
          >
            Selanjutnya
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/summary')}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-xs font-extrabold text-white shadow-md sm:px-6 sm:text-sm"
          >
            Selesai
            <FileBarChart2 className="h-4 w-4 shrink-0" />
          </button>
        )}
      </div>

      <QuestionEditorModal
        open={editorOpen}
        initialQuestion={currentQuestion}
        defaultCategoryId={currentQuestion.categoryId}
        onClose={() => setEditorOpen(false)}
      />
    </FadeContent>
  );
}
