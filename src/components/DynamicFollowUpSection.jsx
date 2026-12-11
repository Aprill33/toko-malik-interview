import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GitBranch,
  CornerDownRight,
  Check,
  SkipForward,
  HelpCircle,
  Ban,
  Plus,
  Trash2,
  History,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Clock,
  Hash,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import { getActiveFollowUpBranch, getFollowUpDefinitionMap } from '../data/followUps';

function FollowUpInputItem({
  item,
  parentId,
  savedEntry,
  allSavedAnswers,
  onSave,
  depth = 1,
  simpleMode = false,
}) {
  const value = savedEntry?.value || '';
  const otherText = savedEntry?.otherText || '';
  const status = savedEntry?.status || 'pending'; // 'pending' | 'answered' | 'skipped' | 'not_relevant' | 'unknown'

  const isSkipped = status === 'skipped';
  const isSpecialStatus = status === 'not_relevant' || status === 'unknown';
  const isAnswered =
    status === 'answered' &&
    Boolean((value && String(value).trim()) || (value === 'Lainnya' && otherText.trim()));

  const handleSelectChoice = (opt) => {
    const nextVal = value === opt ? '' : opt;
    onSave(parentId, item.id, {
      value: nextVal,
      otherText: nextVal === 'Lainnya' ? otherText : '',
      status: nextVal ? 'answered' : 'pending',
    });
  };

  const handleTextChange = (val) => {
    onSave(parentId, item.id, {
      value: val,
      status: val.trim() ? 'answered' : 'pending',
    });
  };

  const handleOtherTextChange = (val) => {
    onSave(parentId, item.id, {
      value: 'Lainnya',
      otherText: val,
      status: val.trim() ? 'answered' : 'answered',
    });
  };

  const handleSpecialStatus = (nextStatus, label) => {
    if (status === nextStatus) {
      onSave(parentId, item.id, { value: '', otherText: '', status: 'pending' });
    } else {
      onSave(parentId, item.id, { value: label, otherText: '', status: nextStatus });
    }
  };

  // Resolve Level-2 deeper questions triggered by this item's answer
  const activeDeeperItems = useMemo(() => {
    if (!item.deeper || !value || isSkipped || isSpecialStatus) return [];
    const matched = [];
    item.deeper.forEach((group) => {
      if (Array.isArray(group.when) && group.when.includes(value)) {
        matched.push(...group.items);
      }
    });
    return matched;
  }, [item.deeper, value, isSkipped, isSpecialStatus]);

  const isDeep = depth >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25 }}
      className={`rounded-2xl border-2 p-3 sm:p-4 transition-all ${
        isDeep
          ? 'border-[#C7D2FE] bg-[#F5F7FF] dark:border-[#2F3B78] dark:bg-[#131C3A]'
          : isSkipped
          ? 'border-dashed border-[#CBD5E1] bg-slate-50/75 opacity-75 dark:border-[#334155] dark:bg-[#0C192C]/60'
          : isAnswered
          ? 'border-[#7DD3FC] bg-white shadow-xs dark:border-[#1E5385] dark:bg-[#0F2340]'
          : 'border-[#BAE6FD] bg-white/95 dark:border-[#1E4270] dark:bg-[#0D1E36]'
      }`}
    >
      {/* Header Row: Level Tag + Skip / N/A actions */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide ${
              isDeep
                ? 'bg-[#E0E7FF] text-[#3730A3] dark:bg-[#232D66] dark:text-[#A5B4FC]'
                : 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#103259] dark:text-[#7DD3FC]'
            }`}
          >
            <CornerDownRight className="h-3 w-3" />
            {isDeep ? 'Pertanyaan Pendalaman' : 'Pertanyaan Lanjutan'}
          </span>

          {isAnswered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10.5px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <Check className="h-3 w-3 stroke-[3]" /> Terjawab
            </span>
          )}
          {status === 'skipped' && (
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10.5px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
              Dilewati
            </span>
          )}
          {status === 'not_relevant' && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10.5px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              Tidak relevan
            </span>
          )}
          {status === 'unknown' && (
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10.5px] font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-300">
              Tidak tahu
            </span>
          )}
        </div>

        {/* Quick Skip / Tidak Relevan / Tidak Tahu controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {item.allowNA && !isSkipped && (
            <>
              <button
                type="button"
                onClick={() => handleSpecialStatus('unknown', 'Tidak tahu')}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  status === 'unknown'
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-[#F0F9FF] text-[#475569] hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:bg-[#142B4D] dark:text-[#CBD5E1]'
                }`}
              >
                <HelpCircle className="h-3 w-3" />
                Tidak tahu
              </button>
              {!simpleMode && (
                <button
                  type="button"
                  onClick={() => handleSpecialStatus('not_relevant', 'Tidak relevan')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    status === 'not_relevant'
                      ? 'bg-amber-600 text-white'
                      : 'bg-[#F0F9FF] text-[#475569] hover:bg-amber-50 hover:text-amber-800 dark:bg-[#142B4D] dark:text-[#CBD5E1]'
                  }`}
                >
                  <Ban className="h-3 w-3" />
                  Tidak relevan
                </button>
              )}
            </>
          )}
          <button
            type="button"
            onClick={() => handleSpecialStatus('skipped', '')}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-[#475569] transition hover:bg-slate-200 dark:bg-[#172D4F] dark:text-[#CBD5E1]"
          >
            <SkipForward className="h-3 w-3" />
            {isSkipped ? 'Buka lagi' : 'Lewati'}
          </button>
        </div>
      </div>

      {/* Follow-up Question Text */}
      <p className="text-sm font-extrabold leading-relaxed text-[#0F172A] sm:text-[15px] dark:text-white">
        {item.question}
      </p>

      {/* Input Control Area (hidden when skipped or marked N/A) */}
      {!isSkipped && !isSpecialStatus && (
        <div className="mt-3">
          {/* Type: yes_no / choice / choice_other */}
          {(item.inputType === 'yes_no' ||
            item.inputType === 'choice' ||
            item.inputType === 'choice_other') && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-2">
                {[...(item.options || []), ...(item.inputType === 'choice_other' ? ['Lainnya'] : [])].map(
                  (opt) => {
                    const selected = value === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectChoice(opt)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition active:scale-[0.98] ${
                          selected
                            ? 'border-transparent bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-sm'
                            : 'border-[#BAE6FD] bg-[#F8FCFF] text-[#0F172A] hover:border-[#0284C7] hover:bg-white dark:border-[#1E4270] dark:bg-[#102647] dark:text-white'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        {opt}
                      </button>
                    );
                  }
                )}
              </div>

              {item.inputType === 'choice_other' && value === 'Lainnya' && (
                <input
                  type="text"
                  value={otherText}
                  onChange={(e) => handleOtherTextChange(e.target.value)}
                  placeholder="Sebutkan pilihan lainnya di sini..."
                  className="w-full rounded-xl border-2 border-[#7DD3FC] bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white"
                />
              )}
            </div>
          )}

          {/* Type: number (nominal / quantity) */}
          {item.inputType === 'number' && (
            <div className="flex w-full items-center overflow-hidden rounded-xl border-2 border-[#BAE6FD] bg-white focus-within:border-[#0284C7] sm:max-w-sm dark:border-[#1E4270] dark:bg-[#0B1B33]">
              <span className="flex items-center gap-1 bg-[#F0F9FF] px-3 py-2.5 text-xs font-extrabold text-[#0369A1] dark:bg-[#132B4F] dark:text-[#7DD3FC]">
                {item.prefix ? item.prefix : <Hash className="h-3.5 w-3.5" />}
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={value}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={item.placeholder || 'Masukkan angka...'}
                className="w-full bg-transparent px-3 py-2 text-sm font-bold text-[#0F172A] outline-none dark:text-white"
              />
              {item.suffix && (
                <span className="bg-[#F0F9FF] px-3 py-2.5 text-xs font-bold text-[#475569] dark:bg-[#132B4F] dark:text-[#94A3B8]">
                  {item.suffix}
                </span>
              )}
            </div>
          )}

          {/* Type: duration / date */}
          {item.inputType === 'duration' && (
            <div className="flex w-full items-center overflow-hidden rounded-xl border-2 border-[#BAE6FD] bg-white focus-within:border-[#0284C7] sm:max-w-md dark:border-[#1E4270] dark:bg-[#0B1B33]">
              <span className="flex items-center bg-[#F0F9FF] px-3 py-2.5 text-[#0284C7] dark:bg-[#132B4F] dark:text-[#38BDF8]">
                <Clock className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={value}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={item.placeholder || 'Contoh: 2 jam / 3 hari...'}
                className="w-full bg-transparent px-3 py-2 text-sm font-medium text-[#0F172A] outline-none dark:text-white"
              />
            </div>
          )}

          {/* Type: text (free explanation textarea) */}
          {item.inputType === 'text' && (
            <textarea
              rows={2}
              value={value}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={item.placeholder || 'Catat jawaban lanjutan narasumber...'}
              className="w-full resize-y rounded-xl border-2 border-[#BAE6FD] bg-[#FAFDFF] p-3 text-sm font-medium leading-relaxed text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#0284C7] focus:bg-white dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white dark:placeholder-[#94A3B8]"
            />
          )}
        </div>
      )}

      {/* Nested Level-2 Pertanyaan Pendalaman */}
      <AnimatePresence>
        {activeDeeperItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 space-y-2.5 border-l-2 border-[#818CF8] pl-2.5 sm:mt-4 sm:space-y-3 sm:pl-4"
          >
            {activeDeeperItems.map((deepItem) => (
              <FollowUpInputItem
                key={deepItem.id}
                item={deepItem}
                parentId={parentId}
                savedEntry={allSavedAnswers?.[deepItem.id]}
                allSavedAnswers={allSavedAnswers}
                onSave={onSave}
                depth={2}
                simpleMode={simpleMode}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function DynamicFollowUpSection({
  question,
  simpleMode = false, // true for Narasumber (clean, no admin manual-add / history clutter)
}) {
  const {
    updateFollowUpAnswer,
    addManualFollowUp,
    updateManualFollowUp,
    deleteManualFollowUp,
  } = useInterview();

  const [showManualForm, setShowManualForm] = useState(false);
  const [manualQ, setManualQ] = useState('');
  const [manualA, setManualA] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const activeBranch = useMemo(() => getActiveFollowUpBranch(question), [question]);
  const followUpAnswers = question?.followUpAnswers || {};
  const manualFollowUps = Array.isArray(question?.manualFollowUps) ? question.manualFollowUps : [];
  const branchHistory = Array.isArray(question?.branchHistory) ? question.branchHistory : [];
  const defMap = useMemo(() => getFollowUpDefinitionMap(question?.id), [question?.id]);

  // Count how many active follow-ups are answered
  const activeStats = useMemo(() => {
    if (!activeBranch) return { total: 0, done: 0 };
    let total = activeBranch.items.length;
    let done = 0;
    activeBranch.items.forEach((it) => {
      const entry = followUpAnswers[it.id];
      if (entry && entry.status && entry.status !== 'pending') done += 1;
    });
    return { total, done };
  }, [activeBranch, followUpAnswers]);

  const handleAddManual = (e) => {
    e.preventDefault();
    if (!manualQ.trim()) return;
    addManualFollowUp(question.id, { question: manualQ, answer: manualA });
    setManualQ('');
    setManualA('');
    setShowManualForm(false);
  };

  if (!activeBranch && simpleMode) {
    return null;
  }

  return (
    <div className="mt-6 space-y-4">
      {/* Dynamic Branching Follow-Up Panel */}
      <AnimatePresence mode="wait">
        {activeBranch && (
          <motion.section
            key={`${question.id}-${activeBranch.branchKey}`}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border-2 border-[#7DD3FC] bg-gradient-to-b from-[#F0F9FF] via-[#F7FCFF] to-[#FFFFFF] p-3.5 shadow-sm sm:rounded-[1.75rem] sm:p-6 dark:border-[#1E4A7A] dark:from-[#0C213D] dark:via-[#0D1F38] dark:to-[#0C1B31]"
          >
            {/* Interview Flow Breadcrumb Indicator */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#BAE6FD] pb-3.5 dark:border-[#1B3A63]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-xs">
                  <GitBranch className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-[#0369A1] dark:text-[#7DD3FC]">
                    <span>Pertanyaan Utama</span>
                    <span>→</span>
                    <span className="rounded-md bg-[#E0F2FE] px-1.5 py-0.5 font-extrabold dark:bg-[#12345E]">
                      {question.selectedOption || 'Jawaban Diisi'}
                    </span>
                    <span>→</span>
                    <span className="text-[#0891B2] dark:text-[#22D3EE]">Pertanyaan Lanjutan</span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-extrabold text-[#0F172A] dark:text-white">
                    {activeBranch.label}
                  </h3>
                </div>
              </div>

              <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#103259] dark:text-[#7DD3FC]">
                {activeStats.done} / {activeStats.total} lanjutan terisi
              </span>
            </div>

            {/* Follow-up Items with Visual Branch Connector */}
            <div className="space-y-3 border-l-2 border-[#7DD3FC] pl-2.5 sm:space-y-3.5 sm:pl-4 dark:border-[#1E4A7A]">
              {activeBranch.items.map((item) => (
                <FollowUpInputItem
                  key={item.id}
                  item={item}
                  parentId={question.id}
                  savedEntry={followUpAnswers[item.id]}
                  allSavedAnswers={followUpAnswers}
                  onSave={updateFollowUpAnswer}
                  depth={1}
                  simpleMode={simpleMode}
                />
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Admin / Interviewer Only: Spontaneous Manual Follow-Up Questions */}
      {!simpleMode && (
        <div className="rounded-2xl border-2 border-dashed border-[#BAE6FD] bg-[#F8FCFF]/90 p-4 dark:border-[#1E4270] dark:bg-[#0C1D34]/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
              <span className="text-xs font-extrabold text-[#0F172A] dark:text-white">
                Pertanyaan Lanjutan Manual (Di Luar Daftar)
              </span>
              {manualFollowUps.length > 0 && (
                <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[10.5px] font-extrabold text-[#0369A1] dark:bg-[#103259] dark:text-[#7DD3FC]">
                  {manualFollowUps.length}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowManualForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#0369A1]"
            >
              <Plus className="h-3.5 w-3.5" />
              {showManualForm ? 'Tutup Form' : 'Tambah Lanjutan Manual'}
            </button>
          </div>

          <AnimatePresence>
            {showManualForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddManual}
                className="mt-3.5 space-y-2.5 overflow-hidden border-t border-[#BAE6FD] pt-3.5 dark:border-[#1B3A63]"
              >
                <input
                  type="text"
                  required
                  value={manualQ}
                  onChange={(e) => setManualQ(e.target.value)}
                  placeholder="Tulis pertanyaan spontan yang Anda tanyakan ke Mas Aris/Mba Novi..."
                  className="w-full rounded-xl border-2 border-[#BAE6FD] bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white"
                />
                <textarea
                  rows={2}
                  value={manualA}
                  onChange={(e) => setManualA(e.target.value)}
                  placeholder="Catat jawaban narasumber untuk pertanyaan spontan ini..."
                  className="w-full rounded-xl border-2 border-[#BAE6FD] bg-white p-3 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowManualForm(false)}
                    className="rounded-xl border border-[#BAE6FD] px-3 py-1.5 text-xs font-bold text-[#475569] dark:border-[#1E4270] dark:text-[#CBD5E1]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-4 py-1.5 text-xs font-extrabold text-white"
                  >
                    Simpan Pertanyaan Manual
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {manualFollowUps.length > 0 && (
            <div className="mt-3 space-y-2.5">
              {manualFollowUps.map((mfu) => (
                <div
                  key={mfu.id}
                  className="rounded-xl border border-[#BAE6FD] bg-white p-3.5 dark:border-[#1E4270] dark:bg-[#0E203A]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-extrabold text-[#0369A1] dark:text-[#7DD3FC]">
                      + {mfu.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => deleteManualFollowUp(question.id, mfu.id)}
                      className="rounded-lg p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                      title="Hapus pertanyaan manual"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={mfu.answer || ''}
                    onChange={(e) =>
                      updateManualFollowUp(question.id, mfu.id, { answer: e.target.value })
                    }
                    placeholder="Jawaban narasumber..."
                    className="mt-2 w-full rounded-lg border border-[#E0F2FE] bg-[#F8FCFF] p-2 text-xs font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1B3A63] dark:bg-[#0B1B33] dark:text-white"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Branch Change History Drawer (Preserved old answers when main choice changed) */}
      {!simpleMode && branchHistory.length > 0 && (
        <div className="rounded-2xl border border-amber-300/80 bg-amber-50/75 p-3.5 dark:border-amber-500/35 dark:bg-amber-950/25">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="flex w-full items-center justify-between text-left text-xs font-extrabold text-amber-900 dark:text-amber-200"
          >
            <span className="inline-flex items-center gap-2">
              <History className="h-4 w-4" />
              Riwayat Jawaban Cabang Sebelumnya ({branchHistory.length})
            </span>
            {showHistory ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showHistory && (
            <div className="mt-3 space-y-2.5 border-t border-amber-200 pt-3 dark:border-amber-500/30">
              {branchHistory.map((hist) => (
                <div
                  key={hist.id}
                  className="rounded-xl bg-white/90 p-3 text-xs dark:bg-[#1B1810]/80"
                >
                  <div className="mb-1.5 font-extrabold text-amber-800 dark:text-amber-300">
                    Cabang "{hist.fromOption}" → diganti ke "{hist.toOption}" (
                    {new Date(hist.archivedAt).toLocaleString('id-ID')})
                  </div>
                  <ul className="space-y-1 text-[#334155] dark:text-[#E2E8F0]">
                    {Object.entries(hist.answers || {}).map(([fuId, entry]) => {
                      const def = defMap[fuId];
                      const displayVal =
                        entry.value === 'Lainnya' && entry.otherText
                          ? `Lainnya: ${entry.otherText}`
                          : entry.value || entry.status;
                      return (
                        <li key={fuId}>
                          <strong>{def?.question || fuId}:</strong> {displayVal}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
