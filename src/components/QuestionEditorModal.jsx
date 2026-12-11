import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Trash2, X, Sparkles, Save } from 'lucide-react';
import { useInterview } from '../context/InterviewContext';

export default function QuestionEditorModal({
  open,
  initialQuestion = null,
  defaultCategoryId = 'pengadaan',
  onClose,
}) {
  const { categories, addQuestion, editQuestion } = useInterview();
  const isEditing = Boolean(initialQuestion);

  const [categoryId, setCategoryId] = useState(defaultCategoryId);
  const [questionText, setQuestionText] = useState('');
  const [inputType, setInputType] = useState('text');
  const [options, setOptions] = useState(['', '']);
  const [targetRespondent, setTargetRespondent] = useState('Mas Aris/Mba Novi');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      if (initialQuestion) {
        setCategoryId(initialQuestion.categoryId);
        setQuestionText(initialQuestion.question);
        setInputType(initialQuestion.inputType || 'text');
        setOptions(
          initialQuestion.options && initialQuestion.options.length > 0
            ? initialQuestion.options
            : ['', '']
        );
        setTargetRespondent(initialQuestion.targetRespondent || 'Mas Aris/Mba Novi');
      } else {
        setCategoryId(defaultCategoryId || categories[0]?.id || 'pengadaan');
        setQuestionText('');
        setInputType('text');
        setOptions(['', '']);
        setTargetRespondent('Mas Aris/Mba Novi');
      }
      setError('');
    }
  }, [open, initialQuestion, defaultCategoryId, categories]);

  const handleOptionChange = (idx, value) => {
    setOptions((prev) => prev.map((opt, i) => (i === idx ? value : opt)));
  };

  const handleAddOption = () => {
    setOptions((prev) => [...prev, '']);
  };

  const handleRemoveOption = (idx) => {
    setOptions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!questionText.trim()) {
      setError('Teks pertanyaan tidak boleh kosong.');
      return;
    }
    if (inputType === 'choice') {
      const validOpts = options.filter((o) => o.trim().length > 0);
      if (validOpts.length < 2) {
        setError('Masukkan minimal 2 pilihan jawaban untuk tipe Pilihan Opsi.');
        return;
      }
    }

    const payload = {
      categoryId,
      question: questionText.trim(),
      inputType,
      options: inputType === 'choice' ? options.map((o) => o.trim()).filter(Boolean) : [],
      targetRespondent,
    };

    if (isEditing) {
      editQuestion(initialQuestion.id, payload);
    } else {
      addQuestion(payload);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1B1228]/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.24 }}
            className="glass-card relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#EDE9FE] pb-4 dark:border-[#34274E]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#30243D] dark:text-[#F4EEFF]">
                    {isEditing ? 'Edit Pertanyaan Wawancara' : 'Tambah Pertanyaan Baru'}
                  </h3>
                  <p className="text-xs text-[#8B8198] dark:text-[#B8AEC9]">
                    Mode Pembuat Pertanyaan (Peneliti) • Tersimpan otomatis
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-1.5 text-[#8B8198] transition hover:bg-[#EDE9FE] dark:hover:bg-[#31254A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#8B8198] dark:text-[#B8AEC9]">
                  Kategori Wawancara
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full rounded-2xl border border-[#C4B5FD]/60 bg-white/90 px-4 py-2.5 text-sm text-[#30243D] outline-none focus:border-[#A78BFA] focus:ring-4 focus:ring-[#A78BFA]/15 dark:border-[#6D4FC2]/40 dark:bg-[#231A35] dark:text-[#F4EEFF]"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.code}. {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#8B8198] dark:text-[#B8AEC9]">
                  Teks Pertanyaan
                </label>
                <textarea
                  rows={3}
                  value={questionText}
                  onChange={(e) => {
                    setQuestionText(e.target.value);
                    setError('');
                  }}
                  placeholder="Tuliskan pertanyaan wawancara yang jelas dan tidak ambigu..."
                  className="w-full rounded-2xl border border-[#C4B5FD]/60 bg-white/90 px-4 py-3 text-sm text-[#30243D] outline-none focus:border-[#A78BFA] focus:ring-4 focus:ring-[#A78BFA]/15 dark:border-[#6D4FC2]/40 dark:bg-[#231A35] dark:text-[#F4EEFF]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#8B8198] dark:text-[#B8AEC9]">
                    Tipe Input Jawaban
                  </label>
                  <select
                    value={inputType}
                    onChange={(e) => setInputType(e.target.value)}
                    className="w-full rounded-2xl border border-[#C4B5FD]/60 bg-white/90 px-4 py-2.5 text-sm text-[#30243D] outline-none focus:border-[#A78BFA] dark:border-[#6D4FC2]/40 dark:bg-[#231A35] dark:text-[#F4EEFF]"
                  >
                    <option value="text">Uraian Bebas (Textarea)</option>
                    <option value="yes_no">Pilihan Ya / Tidak + Uraian</option>
                    <option value="choice">Pilihan Opsi Khusus + Uraian</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#8B8198] dark:text-[#B8AEC9]">
                    Target Narasumber
                  </label>
                  <input
                    type="text"
                    value={targetRespondent}
                    onChange={(e) => setTargetRespondent(e.target.value)}
                    placeholder="Contoh: Mas Aris/Mba Novi"
                    className="w-full rounded-2xl border border-[#C4B5FD]/60 bg-white/90 px-4 py-2.5 text-sm text-[#30243D] outline-none focus:border-[#A78BFA] dark:border-[#6D4FC2]/40 dark:bg-[#231A35] dark:text-[#F4EEFF]"
                  />
                </div>
              </div>

              {inputType === 'choice' && (
                <div className="rounded-2xl border border-[#EDE9FE] bg-[#FAF7FF]/80 p-4 dark:border-[#34274E] dark:bg-[#1B142B]/80">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#6D28D9] dark:text-[#DDD6FE]">
                      Daftar Pilihan Jawaban
                    </span>
                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#EDE9FE] px-2.5 py-1 text-xs font-semibold text-[#6D28D9] transition hover:bg-[#DDD6FE] dark:bg-[#31254A] dark:text-[#DDD6FE]"
                    >
                      <Plus className="h-3.5 w-3.5" /> Tambah Opsi
                    </button>
                  </div>
                  <div className="space-y-2">
                    {options.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                          placeholder={`Pilihan ${idx + 1}`}
                          className="flex-1 rounded-xl border border-[#C4B5FD]/50 bg-white px-3.5 py-2 text-sm text-[#30243D] outline-none focus:border-[#A78BFA] dark:border-[#5D449B]/40 dark:bg-[#241B36] dark:text-[#F4EEFF]"
                        />
                        {options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveOption(idx)}
                            className="rounded-xl p-2 text-rose-500 transition hover:bg-rose-50 dark:hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#C4B5FD]/50 px-4 py-2.5 text-sm font-semibold text-[#6E647D] transition hover:bg-[#EDE9FE]/60 dark:border-[#6D4FC2]/40 dark:text-[#D5CCE6] dark:hover:bg-[#31254A]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-sky-500/25 transition hover:brightness-105 active:scale-[0.98]"
                >
                  <Save className="h-4 w-4" />
                  {isEditing ? 'Simpan Perubahan' : 'Tambahkan Pertanyaan'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
