import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Flag,
  MessageSquarePlus,
  Pencil,
  Trash2,
  ArrowRight,
  User,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';

export default function QuestionCard({
  question,
  displayNumber,
  categoryCode,
  onOpenInterview,
  onEdit,
  onDelete,
}) {
  const { isResearcher, toggleBookmark, toggleFollowUp } = useInterview();

  return (
    <div
      className={`glass-card group rounded-3xl p-5 transition-all duration-200 hover:border-[#0284C7] hover:shadow-md ${
        question.isAnswered ? 'border-emerald-400/80 dark:border-emerald-500/45' : ''
      }`}
    >
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-1 items-start gap-3.5">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold shadow-xs ${
              question.isAnswered
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white'
            }`}
          >
            {String(displayNumber).padStart(2, '0')}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {categoryCode && (
                <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0369A1] dark:bg-[#102E54] dark:text-[#7DD3FC]">
                  {categoryCode} • {question.category}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-bold text-[#334155] dark:bg-[#122847] dark:text-[#CBD5E1]">
                <User className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" />
                {question.targetRespondent || 'Mas Aris/Mba Novi'}
              </span>
              {question.isCustom && (
                <span className="rounded-full bg-[#CFFAFE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0E7490] dark:bg-[#0F3545] dark:text-[#67E8F9]">
                  Pertanyaan Tambahan
                </span>
              )}
              {question.isAnswered ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Sudah Dijawab
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-[#182E4F] dark:text-[#94A3B8]">
                  <Circle className="h-3 w-3" /> Belum Dijawab
                </span>
              )}
              {question.needsFollowUp && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                  <Flag className="h-3 w-3" /> Perlu Ditanyakan
                </span>
              )}
            </div>

            <h4 className="text-[15px] font-extrabold leading-relaxed text-[#0F172A] dark:text-white">
              {question.question}
            </h4>

            {(question.selectedOption || question.answer) && (
              <div className="rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#0F172A] dark:border-[#1E4270] dark:bg-[#0B1B33] dark:text-[#E2E8F0]">
                {question.selectedOption && (
                  <span className="mr-2 inline-block rounded-lg bg-[#0284C7] px-2 py-0.5 text-[11px] font-extrabold text-white">
                    {question.selectedOption}
                  </span>
                )}
                <span className="line-clamp-2">{question.answer}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 border-t border-[#E0F2FE] pt-3 sm:w-auto sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 dark:border-[#1B3A63]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleBookmark(question.id)}
              title={question.isBookmarked ? 'Hapus bookmark' : 'Bookmark pertanyaan penting'}
              className={`rounded-xl border p-2 transition ${
                question.isBookmarked
                  ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0284C7] dark:bg-[#0E355C] dark:text-[#38BDF8]'
                  : 'border-[#BAE6FD] bg-white text-[#475569] hover:border-[#0284C7] hover:text-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${question.isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => toggleFollowUp(question.id)}
              title="Tandai untuk ditanyakan saat wawancara"
              className={`rounded-xl border p-2 transition ${
                question.needsFollowUp
                  ? 'border-amber-500 bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                  : 'border-[#BAE6FD] bg-white text-[#475569] hover:border-[#0284C7] hover:text-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]'
              }`}
            >
              <Flag className={`h-4 w-4 ${question.needsFollowUp ? 'fill-current' : ''}`} />
            </button>

            {isResearcher && onEdit && (
              <button
                type="button"
                onClick={() => onEdit(question)}
                title="Edit pertanyaan"
                className="rounded-xl border border-[#BAE6FD] bg-white p-2 text-[#475569] transition hover:border-[#0284C7] hover:text-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}

            {isResearcher && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(question)}
                title="Hapus pertanyaan"
                className="rounded-xl border border-[#BAE6FD] bg-white p-2 text-[#475569] transition hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#CBD5E1]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenInterview(question.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
          >
            {question.isAnswered ? (
              <>
                Lihat / Ubah <ArrowRight className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <MessageSquarePlus className="h-3.5 w-3.5" /> Jawab
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
