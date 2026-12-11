import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showPercentage = true,
  size = 'md',
  className = '',
}) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const heightClass = size === 'sm' ? 'h-2.5' : size === 'lg' ? 'h-4' : 'h-3';

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercentage) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
          {label && <span className="text-[#334155] dark:text-[#CBD5E1]">{label}</span>}
          {showPercentage && (
            <span className="font-extrabold text-[#0284C7] dark:text-[#38BDF8]">{pct}%</span>
          )}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-[#E0F2FE] dark:bg-[#163254] ${heightClass}`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4]"
        />
      </div>
    </div>
  );
}
