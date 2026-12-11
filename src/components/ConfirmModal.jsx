import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  open,
  title = 'Konfirmasi Tindakan',
  description = 'Apakah Anda yakin ingin melanjutkan?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  danger = true,
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-[#1B1228]/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            className="glass-card relative z-10 w-full max-w-md rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                    danger
                      ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300'
                      : 'bg-[#EDE9FE] text-[#7C3AED] dark:bg-[#A78BFA]/20 dark:text-[#DDD6FE]'
                  }`}
                >
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-[#30243D] dark:text-[#F4EEFF]">{title}</h3>
              </div>
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl p-1.5 text-[#8B8198] transition hover:bg-[#EDE9FE] dark:hover:bg-[#2F2445]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#6E647D] dark:text-[#BFB5D0]">
              {description}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-[#C4B5FD]/50 bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#30243D] transition hover:bg-[#EDE9FE]/60 dark:border-[#6D4FC2]/40 dark:bg-[#241B36] dark:text-[#E9E2F8] dark:hover:bg-[#31254A]"
              >
                {cancelText}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] ${
                  danger
                    ? 'bg-rose-600 hover:bg-rose-500'
                    : 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] hover:brightness-105'
                }`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
