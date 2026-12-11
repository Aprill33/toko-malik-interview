import React from 'react';
import {
  ShoppingBag,
  Boxes,
  Wallet,
  ClipboardCheck,
  Tag,
  Store,
  Receipt,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import ProgressBar from './ProgressBar';

const ICON_MAP = {
  ShoppingBag,
  Boxes,
  Wallet,
  ClipboardCheck,
  Tag,
  Store,
  Receipt,
  Sparkles,
};

export default function CategoryCard({ category, onClick }) {
  const Icon = ICON_MAP[category.icon] || Sparkles;

  return (
    <SpotlightCard
      onClick={onClick}
      spotlightColor={category.accent.spotlight}
      className={`group cursor-pointer rounded-3xl border-2 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0284C7] hover:shadow-xl hover:shadow-sky-500/15 dark:hover:border-[#38BDF8] ${category.accent.bg} ${category.accent.border}`}
    >
      <div className="flex h-full flex-col justify-between gap-4">
        <div>
          <div className="mb-3.5 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${category.accent.gradient}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${category.accent.badge}`}
              >
                Topik {category.code}
              </span>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F9FF] text-[#0284C7] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0284C7] group-hover:text-white dark:bg-[#142D52] dark:text-[#7DD3FC]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <h3 className="text-base font-extrabold leading-snug text-[#0F172A] dark:text-white">
            {category.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {category.description}
          </p>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#334155] dark:text-[#CBD5E1]">
              {category.answered} / {category.total} terjawab
            </span>
            <span className="font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
              {category.percentage}%
            </span>
          </div>
          <ProgressBar
            value={category.answered}
            max={category.total}
            showPercentage={false}
            size="sm"
          />
        </div>
      </div>
    </SpotlightCard>
  );
}
