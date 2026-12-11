import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import ProgressBar from '../components/ProgressBar';
import DynamicFollowUpSection from '../components/DynamicFollowUpSection';
import RespondentGuideModal from '../components/RespondentGuideModal';
import { getActiveFollowUpBranch } from '../data/followUps';

export default function RespondentInterview() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    categories,
    questions,
    stats,
    lastQuestionId,
    setLastQuestionId,
    updateAnswer,
    archiveBranchHistory,
    syncStatus,
  } = useInterview();

  const [direction, setDirection] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);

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

  const [selectedOption, setSelectedOption] = useState(currentQuestion?.selectedOption || '');
  const [answer, setAnswer] = useState(currentQuestion?.answer || '');
  const [saveState, setSaveState] = useState('saved');
  const timerRef = useRef(null);

  useEffect(() => {
    if (currentQuestion) {
      setLastQuestionId(currentQuestion.id);
      setSelectedOption(currentQuestion.selectedOption || '');
      setAnswer(currentQuestion.answer || '');
      setSaveState('saved');
      if (timerRef.current) clearTimeout(timerRef.current);
    }
  }, [currentQuestion?.id, setLastQuestionId]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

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

  const scheduleAutoSave = (nextOpt, nextAns) => {
    setSaveState('saving');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      updateAnswer(
        currentQuestion.id,
        {
          selectedOption: nextOpt,
          answer: nextAns,
        },
        { silent: true }
      );
      setSaveState('saved');
    }, 450);
  };

  const commitNow = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    updateAnswer(
      currentQuestion.id,
      {
        selectedOption,
        answer,
      },
      { silent: true }
    );
    setSaveState('saved');
  };

  const handleOptionClick = (opt) => {
    const nextOpt = selectedOption === opt ? '' : opt;
    // Preserve previous branch's follow-up answers in history if narasumber switches choice
    if (selectedOption && nextOpt !== selectedOption) {
      const prevBranch = getActiveFollowUpBranch({ ...currentQuestion, selectedOption });
      const saved = currentQuestion.followUpAnswers || {};
      if (prevBranch) {
        const archived = {};
        prevBranch.items.forEach((it) => {
          if (saved[it.id] && saved[it.id].status && saved[it.id].status !== 'pending') {
            archived[it.id] = saved[it.id];
          }
        });
        if (Object.keys(archived).length > 0) {
          archiveBranchHistory(currentQuestion.id, {
            fromOption: selectedOption,
            toOption: nextOpt,
            archivedAnswers: archived,
          });
        }
      }
    }
    setSelectedOption(nextOpt);
    updateAnswer(
      currentQuestion.id,
      {
        selectedOption: nextOpt,
        answer,
      },
      { silent: true }
    );
    setSaveState('saved');
  };

  const handleAnswerChange = (e) => {
    const val = e.target.value;
    setAnswer(val);
    scheduleAutoSave(selectedOption, val);
  };

  const goToIndex = (nextIdx, dir) => {
    commitNow();
    setDirection(dir);
    const nextQ = questions[nextIdx];
    if (nextQ) {
      setSearchParams({ q: String(nextQ.id) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleJumpCategory = (catId) => {
    commitNow();
    const first = questions.find((q) => q.categoryId === catId);
    if (first) {
      setDirection(1);
      setSearchParams({ q: String(first.id) });
    }
  };

  if (!currentQuestion) return null;

  const hasOptions = Array.isArray(currentQuestion.options) && currentQuestion.options.length > 0;
  const isLast = currentIndex === questions.length - 1;

  return (
    <FadeContent className="mx-auto max-w-4xl space-y-4 pb-8 sm:space-y-5 sm:pb-14">
      {/* Top Progress & Interactive Horizontal Topic Stepper */}
      <div className="glass-card rounded-2xl p-3.5 sm:rounded-3xl sm:p-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                commitNow();
                navigate('/');
              }}
              className="inline-flex items-center gap-1 rounded-xl px-1.5 py-1 text-xs font-extrabold text-[#0284C7] transition hover:bg-[#E0F2FE] sm:gap-1.5 sm:px-2 sm:text-sm dark:text-[#38BDF8] dark:hover:bg-[#142D52]"
            >
              <ArrowLeft className="h-4 w-4" />
              Beranda
            </button>

            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-[11px] font-extrabold text-[#0369A1] transition hover:border-[#0284C7] hover:bg-[#E0F2FE] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#7DD3FC]"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Cara Jawab
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-extrabold text-[#0369A1] sm:px-3 sm:text-xs dark:bg-[#102E54] dark:text-[#7DD3FC]">
              Topik {currentCategory.code}: {indexInCategory + 1}/{categoryQuestions.length}
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs sm:px-3.5 sm:text-xs">
              No. {currentIndex + 1} / {questions.length}
            </span>
          </div>
        </div>

        <ProgressBar
          value={stats.answered}
          max={stats.total}
          label={`Progres Anda: ${stats.answered} dari ${stats.total} terjawab`}
          size="md"
        />

        {/* Interactive 8-Topic Pill Stepper */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {stats.byCategory.map((cat) => {
            const isCurrent = cat.id === currentQuestion.categoryId;
            const isDone = cat.total > 0 && cat.answered === cat.total;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleJumpCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-all ${
                  isCurrent
                    ? 'border-transparent bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-sm'
                    : isDone
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1] hover:border-[#0284C7] hover:bg-white dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#BAE6FD]'
                }`}
              >
                {isDone && !isCurrent && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                <span>
                  {cat.code}. {cat.shortName}
                </span>
                <span className={`text-[10px] ${isCurrent ? 'text-white/90' : 'opacity-75'}`}>
                  ({cat.answered}/{cat.total})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Luminous Question & Answer Spotlight Card */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: direction * 24, scale: 0.99 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: direction * -24, scale: 0.99 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            spotlightColor="rgba(56, 189, 248, 0.16)"
            className="glass-card overflow-hidden rounded-3xl shadow-xl shadow-sky-500/12 sm:rounded-[2rem]"
          >
            {/* Top Sky Accent Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#06B6D4]" />

            <div className="p-4 sm:p-9">
              {/* Topic Pill & Auto-Save Status */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold sm:px-3.5 sm:py-1.5 sm:text-xs ${currentCategory.accent.badge}`}
                >
                  <Sparkles className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span className="truncate">
                    {currentCategory.code}. {currentCategory.shortName}
                  </span>
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700 sm:gap-1.5 sm:px-3 sm:text-xs dark:bg-emerald-500/15 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {saveState === 'saving' || syncStatus === 'syncing'
                    ? 'Menyimpan...'
                    : syncStatus === 'live'
                    ? 'Online (Live)'
                    : 'Tersimpan'}
                </span>
              </div>

              {/* Big Crystal-Clear Question */}
              <h1 className="text-lg font-extrabold leading-relaxed text-[#0F172A] sm:text-2xl lg:text-[1.65rem] dark:text-white">
                {currentQuestion.question}
              </h1>

              <div className="mt-5 space-y-5 sm:mt-7 sm:space-y-6">
                {/* Interactive Tactile Choice Cards */}
                {hasOptions && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-extrabold text-[#1E293B] dark:text-[#E2E8F0]">
                      Pilih jawaban yang paling sesuai:
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {currentQuestion.options.map((opt) => {
                        const active = selectedOption === opt;
                        return (
                          <motion.button
                            key={opt}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleOptionClick(opt)}
                            className={`flex items-center gap-3.5 rounded-2xl border-2 px-4.5 py-4 text-left text-sm font-bold transition-all ${
                              active
                                ? 'border-transparent bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] text-white shadow-lg shadow-sky-500/30'
                                : 'border-[#BAE6FD] bg-white text-[#0F172A] hover:border-[#0284C7] hover:bg-[#F0F9FF] dark:border-[#1E4270] dark:bg-[#102647] dark:text-white dark:hover:border-[#38BDF8]'
                            }`}
                          >
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-transform ${
                                active
                                  ? 'scale-110 border-white bg-white text-[#0284C7]'
                                  : 'border-[#7DD3FC] bg-[#F0F9FF] dark:border-[#38BDF8]/50 dark:bg-transparent'
                              }`}
                            >
                              {active && <Check className="h-4 w-4 stroke-[3]" />}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Spacious Interactive Textarea */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="simple-answer"
                      className="text-sm font-extrabold text-[#1E293B] dark:text-[#E2E8F0]"
                    >
                      {hasOptions
                        ? 'Boleh tambahin penjelasan rincinya di sini ya Mas/Mba:'
                        : 'Tolong ceritain jawaban rincinya di sini ya Mas/Mba:'}
                    </label>
                    {answer.trim().length > 0 && (
                      <span className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                        {answer.trim().split(/\s+/).length} kata
                      </span>
                    )}
                  </div>

                  <textarea
                    id="simple-answer"
                    rows={4}
                    value={answer}
                    onChange={handleAnswerChange}
                    placeholder="Tulis santai aja pakai bahasa sehari-hari — makin rinci ceritanya makin ngebantu banget buat bahan TA aku..."
                    className="w-full resize-y rounded-2xl border-2 border-[#BAE6FD] bg-[#FAFDFF] p-4 text-base font-medium leading-relaxed text-[#0F172A] placeholder-[#64748B] outline-none transition-all focus:border-[#0284C7] focus:bg-white focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white dark:placeholder-[#94A3B8] dark:focus:border-[#38BDF8]"
                  />
                </div>

                {/* Dynamic Follow-Up Questions for Narasumber (clean, gentle expand) */}
                <DynamicFollowUpSection
                  question={{ ...currentQuestion, selectedOption, answer }}
                  simpleMode={true}
                />
              </div>

              {/* Clean 2-Button Navigation Footer */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 border-t-2 border-[#E0F2FE] pt-5 sm:mt-8 sm:flex sm:items-center sm:justify-between sm:pt-6 dark:border-[#1B3A63]">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  disabled={currentIndex === 0}
                  onClick={() => goToIndex(currentIndex - 1, -1)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border-2 border-[#BAE6FD] bg-white px-3.5 py-3 text-xs font-extrabold text-[#0369A1] transition hover:border-[#0284C7] hover:bg-[#F0F9FF] disabled:cursor-not-allowed disabled:opacity-40 sm:gap-2 sm:px-5 sm:py-3.5 sm:text-sm dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#BAE6FD]"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                  Sebelumnya
                </motion.button>

                {isLast ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      commitNow();
                      navigate('/summary');
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-105 sm:gap-2 sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <ClipboardCheck className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                    Selesai
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => goToIndex(currentIndex + 1, 1)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-sky-500/30 transition hover:brightness-105 sm:gap-2 sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <span>Simpan & Lanjut</span>
                    <ChevronRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                  </motion.button>
                )}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </AnimatePresence>

      <RespondentGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </FadeContent>
  );
}
