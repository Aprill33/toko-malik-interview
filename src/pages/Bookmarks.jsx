import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Flag, Sparkles, ArrowRight } from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import { AnimatedList, AnimatedListItem } from '../components/reactbits/AnimatedList';
import QuestionCard from '../components/QuestionCard';

export default function Bookmarks() {
  const navigate = useNavigate();
  const { questions, categories, stats } = useInterview();
  const [tab, setTab] = useState('all');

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

  const items = useMemo(() => {
    return questions.filter((q) => {
      if (tab === 'bookmarked') return q.isBookmarked;
      if (tab === 'followup') return q.needsFollowUp;
      return q.isBookmarked || q.needsFollowUp;
    });
  }, [questions, tab]);

  return (
    <FadeContent className="space-y-6 pb-10">
      <div className="glass-card rounded-3xl p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
              Bookmark & Pertanyaan Ditandai
            </h1>
            <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              Kumpulan pertanyaan penting dan pertanyaan yang ditandai untuk digali lebih dalam saat
              wawancara berlangsung.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `Semua (${items.length})`, icon: Sparkles },
              { id: 'bookmarked', label: `Bookmark (${stats.bookmarked})`, icon: Bookmark },
              { id: 'followup', label: `Perlu Ditanyakan (${stats.followUp})`, icon: Flag },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition ${
                    tab === t.id
                      ? 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-sm'
                      : 'bg-[#F0F9FF] text-[#334155] hover:bg-[#E0F2FE] dark:bg-[#102647] dark:text-[#CBD5E1]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E0F2FE] text-[#0284C7] dark:bg-[#102E54] dark:text-[#38BDF8]">
            <Bookmark className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base font-extrabold text-[#0F172A] dark:text-white">
            Belum ada pertanyaan yang ditandai
          </h3>
          <p className="mt-1.5 max-w-md text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            Tekan ikon <strong>Bookmark</strong> atau <strong>Tandai untuk Ditanyakan</strong> pada
            pertanyaan penting di halaman Kelola Soal atau Mode Wawancara.
          </p>
          <button
            type="button"
            onClick={() => navigate('/questions')}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:brightness-105"
          >
            Jelajahi Semua Pertanyaan
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <AnimatedList key={tab} className="space-y-3.5">
          {items.map((q) => (
            <AnimatedListItem key={q.id}>
              <QuestionCard
                question={q}
                displayNumber={globalIndexMap[q.id] || q.id}
                categoryCode={categoryMap[q.categoryId]?.code}
                onOpenInterview={(id) => navigate(`/interview?q=${id}`)}
              />
            </AnimatedListItem>
          ))}
        </AnimatedList>
      )}
    </FadeContent>
  );
}
