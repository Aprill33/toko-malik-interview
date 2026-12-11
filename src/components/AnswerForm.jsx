import React, { useEffect, useState, useRef } from 'react';
import {
  Save,
  Bookmark,
  Flag,
  CheckCircle2,
  StickyNote,
  Sparkles,
  Check,
  Eraser,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import { getActiveFollowUpBranch } from '../data/followUps';
import DynamicFollowUpSection from './DynamicFollowUpSection';
import ConfirmModal from './ConfirmModal';

export default function AnswerForm({ question }) {
  const {
    updateAnswer,
    toggleBookmark,
    toggleFollowUp,
    toggleAnswered,
    clearAnswer,
    archiveBranchHistory,
  } = useInterview();

  const [selectedOption, setSelectedOption] = useState(question.selectedOption || '');
  const [answer, setAnswer] = useState(question.answer || '');
  const [notes, setNotes] = useState(question.notes || '');
  const [saveState, setSaveState] = useState('saved');
  const [pendingOptionSwitch, setPendingOptionSwitch] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    setSelectedOption(question.selectedOption || '');
    setAnswer(question.answer || '');
    setNotes(question.notes || '');
    setSaveState('saved');
    setPendingOptionSwitch(null);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [question.id]);

  const scheduleAutoSave = (nextOpt, nextAns, nextNotes) => {
    setSaveState('saving');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      updateAnswer(
        question.id,
        {
          selectedOption: nextOpt,
          answer: nextAns,
          notes: nextNotes,
        },
        { silent: true }
      );
      setSaveState('saved');
    }, 550);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Collect saved follow-up answers belonging to the currently active branch
  const getSavedCurrentBranchAnswers = () => {
    const activeBranch = getActiveFollowUpBranch(question);
    const saved = question.followUpAnswers || {};
    if (!activeBranch) return {};
    const result = {};
    activeBranch.items.forEach((it) => {
      if (saved[it.id] && saved[it.id].status && saved[it.id].status !== 'pending') {
        result[it.id] = saved[it.id];
      }
      (it.deeper || []).forEach((g) => {
        (g.items || []).forEach((d) => {
          if (saved[d.id] && saved[d.id].status && saved[d.id].status !== 'pending') {
            result[d.id] = saved[d.id];
          }
        });
      });
    });
    return result;
  };

  const applyOptionChange = (nextOpt) => {
    setSelectedOption(nextOpt);
    updateAnswer(
      question.id,
      {
        selectedOption: nextOpt,
        answer,
        notes,
      },
      { silent: true }
    );
    setSaveState('saved');
  };

  const handleOptionSelect = (opt) => {
    const nextOpt = selectedOption === opt ? '' : opt;
    // If changing from an existing option that already has answered follow-ups, ask confirmation & preserve history
    if (selectedOption && nextOpt !== selectedOption) {
      const existingBranchAnswers = getSavedCurrentBranchAnswers();
      if (Object.keys(existingBranchAnswers).length > 0) {
        setPendingOptionSwitch({
          fromOption: selectedOption,
          toOption: nextOpt,
          archivedAnswers: existingBranchAnswers,
        });
        return;
      }
    }
    applyOptionChange(nextOpt);
  };

  const handleConfirmOptionSwitch = () => {
    if (!pendingOptionSwitch) return;
    archiveBranchHistory(question.id, pendingOptionSwitch);
    applyOptionChange(pendingOptionSwitch.toOption);
    setPendingOptionSwitch(null);
  };

  const handleAnswerChange = (e) => {
    const val = e.target.value;
    setAnswer(val);
    scheduleAutoSave(selectedOption, val, notes);
  };

  const handleNotesChange = (e) => {
    const val = e.target.value;
    setNotes(val);
    scheduleAutoSave(selectedOption, answer, val);
  };

  const handleManualSave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const hasContent = Boolean(answer.trim() || selectedOption.trim());
    updateAnswer(
      question.id,
      {
        selectedOption,
        answer,
        notes,
        isAnswered: hasContent ? true : question.isAnswered,
      },
      { silent: false, toastMessage: 'Jawaban & catatan berhasil disimpan!' }
    );
    setSaveState('saved');
  };

  const handleClear = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSelectedOption('');
    setAnswer('');
    setNotes('');
    clearAnswer(question.id);
    setSaveState('saved');
  };

  const hasOptions = Array.isArray(question.options) && question.options.length > 0;

  return (
    <div className="space-y-5">
      {hasOptions && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold uppercase tracking-wider text-[#334155] dark:text-[#CBD5E1]">
              {question.inputType === 'yes_no'
                ? 'Jawaban Narasumber (Ya / Tidak)'
                : 'Jawaban Narasumber (Pilih untuk memunculkan pertanyaan lanjutan)'}
            </label>
            {selectedOption && (
              <button
                type="button"
                onClick={() => handleOptionSelect(selectedOption)}
                className="text-xs font-bold text-[#0284C7] hover:underline dark:text-[#38BDF8]"
              >
                Batal pilih
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleOptionSelect(opt)}
                  className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-bold transition-all active:scale-[0.98] ${
                    isSelected
                      ? 'border-transparent bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-md shadow-sky-500/25'
                      : 'border-[#BAE6FD] bg-white text-[#0F172A] hover:border-[#0284C7] hover:bg-[#F0F9FF] dark:border-[#1E4270] dark:bg-[#102647] dark:text-white dark:hover:border-[#38BDF8]'
                  }`}
                >
                  {isSelected && <Check className="h-4 w-4 stroke-[3]" />}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label
            htmlFor={`answer-${question.id}`}
            className="text-xs font-extrabold uppercase tracking-wider text-[#334155] dark:text-[#CBD5E1]"
          >
            Jawaban Narasumber (Uraian Lengkap)
          </label>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <span
              className={`h-2 w-2 rounded-full ${
                saveState === 'saving' ? 'animate-pulse bg-amber-500' : 'bg-emerald-500'
              }`}
            />
            {saveState === 'saving' ? 'Menyimpan otomatis...' : 'Tersimpan otomatis'}
          </span>
        </div>

        <textarea
          id={`answer-${question.id}`}
          rows={4}
          value={answer}
          onChange={handleAnswerChange}
          placeholder="Ketikkan penjelasan atau jawaban lengkap dari Mas Aris/Mba Novi di sini..."
          className="w-full resize-y rounded-2xl border-2 border-[#BAE6FD] bg-[#FAFDFF] p-4 text-[15px] font-medium leading-relaxed text-[#0F172A] placeholder-[#64748B] outline-none transition-all focus:border-[#0284C7] focus:bg-white focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white dark:placeholder-[#94A3B8] dark:focus:border-[#38BDF8]"
        />
      </div>

      {/* Dynamic Branching Follow-Up Questions (Level 1 + Level 2 + Manual + Branch History) */}
      <DynamicFollowUpSection question={{ ...question, selectedOption, answer }} simpleMode={false} />

      <div className="space-y-2 pt-2">
        <label
          htmlFor={`notes-${question.id}`}
          className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0369A1] dark:text-[#7DD3FC]"
        >
          <StickyNote className="h-3.5 w-3.5 text-[#0891B2]" />
          Catatan Peneliti / Temuan Analisis (Opsional)
        </label>
        <textarea
          id={`notes-${question.id}`}
          rows={2}
          value={notes}
          onChange={handleNotesChange}
          placeholder="Catat contoh kasus, istilah khusus, dokumen pendukung, atau poin analisis Tugas Akhir..."
          className="w-full resize-y rounded-2xl border-2 border-[#A5F3FC] bg-[#F0FDFA] p-3.5 text-sm font-medium leading-relaxed text-[#0F172A] placeholder-[#64748B] outline-none transition-all focus:border-[#0891B2] focus:bg-white focus:ring-4 focus:ring-[#22D3EE]/20 dark:border-[#1B4A5E] dark:bg-[#0C2634] dark:text-white dark:placeholder-[#94A3B8]"
        />
      </div>

      <div className="flex flex-col gap-3 border-t-2 border-[#E0F2FE] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-[#1B3A63]">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => toggleFollowUp(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-[11px] font-extrabold transition sm:px-3.5 sm:py-2 sm:text-xs ${
              question.needsFollowUp
                ? 'border-amber-500 bg-amber-100 text-amber-900 dark:border-amber-400 dark:bg-amber-500/25 dark:text-amber-200'
                : 'border-[#BAE6FD] bg-white text-[#0F172A] hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#E2E8F0]'
            }`}
          >
            <Flag className={`h-3.5 w-3.5 ${question.needsFollowUp ? 'fill-current' : ''}`} />
            {question.needsFollowUp ? 'Ditandai untuk Ditanyakan' : 'Tandai untuk Ditanyakan'}
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-[11px] font-extrabold transition sm:px-3.5 sm:py-2 sm:text-xs ${
              question.isBookmarked
                ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1] dark:border-[#38BDF8] dark:bg-[#0E355C] dark:text-[#7DD3FC]'
                : 'border-[#BAE6FD] bg-white text-[#0F172A] hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#E2E8F0]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${question.isBookmarked ? 'fill-current' : ''}`} />
            {question.isBookmarked ? 'Di-Bookmark' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() => toggleAnswered(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-[11px] font-extrabold transition sm:px-3.5 sm:py-2 sm:text-xs ${
              question.isAnswered
                ? 'border-emerald-600 bg-emerald-100 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-500/25 dark:text-emerald-200'
                : 'border-[#BAE6FD] bg-white text-[#0F172A] hover:border-emerald-600 dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#E2E8F0]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {question.isAnswered ? 'Sudah Dijawab' : 'Tandai Sudah Dijawab'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {(answer || selectedOption || notes) && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-rose-300 bg-rose-50 px-3 py-2.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100 sm:py-2 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200"
            >
              <Eraser className="h-3.5 w-3.5" />
              Kosongkan
            </button>
          )}

          <button
            type="button"
            onClick={handleManualSave}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-sky-500/25 transition hover:brightness-105 active:scale-[0.98] sm:flex-initial"
          >
            <Save className="h-4 w-4" />
            Simpan Jawaban
          </button>
        </div>
      </div>

      {question.updatedAt && (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
          <Sparkles className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
          Terakhir diperbarui: {new Date(question.updatedAt).toLocaleString('id-ID')}
        </div>
      )}

      {/* Safe Branch-Change Confirmation Modal */}
      <ConfirmModal
        open={Boolean(pendingOptionSwitch)}
        danger={false}
        title="Ubah Cabang Jawaban Utama?"
        description={
          pendingOptionSwitch
            ? `Anda sudah mengisi jawaban pertanyaan lanjutan pada cabang "${pendingOptionSwitch.fromOption}". Jika diubah ke "${pendingOptionSwitch.toOption || 'Kosong'}", jawaban lanjutan lama TIDAK akan hilang — sistem akan menyimpannya otomatis ke Riwayat Cabang.`
            : ''
        }
        confirmText="Ya, Simpan ke Riwayat & Ubah"
        onConfirm={handleConfirmOptionSwitch}
        onCancel={() => setPendingOptionSwitch(null)}
      />
    </div>
  );
}
