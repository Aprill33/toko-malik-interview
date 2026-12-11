import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { useInterview } from '../context/InterviewContext';

const ICONS = {
  success: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
  info: <Info className="h-4 w-4 text-[#0284C7]" />,
  warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
  error: <XCircle className="h-4 w-4 text-rose-500" />,
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useInterview();

  return (
    <div className="no-print pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2.5">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="glass-card pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[#30243D] shadow-lg dark:text-[#F4EEFF]"
          >
            <span className="shrink-0">{ICONS[toast.type] || ICONS.info}</span>
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-[#8B8198] transition hover:bg-[#EDE9FE] hover:text-[#30243D] dark:hover:bg-[#31254A]"
              aria-label="Tutup notifikasi"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
