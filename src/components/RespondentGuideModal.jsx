import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  HelpCircle,
  X,
  MousePointerClick,
  MessageSquareText,
  GitBranch,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const TIPS = [
  {
    icon: MousePointerClick,
    title: '1. Klik Pilihan & Tambahin Detailnya Ya',
    desc: 'Kalau ada pilihan (Ya / Tidak / opsi lain), klik aja yang paling sesuai sama kondisi di Toko Malik — terus kalau ada cerita tambahan boleh banget ditulis di bawahnya biar makin jelas.',
    grad: 'from-[#0284C7] to-[#38BDF8]',
  },
  {
    icon: MessageSquareText,
    title: '2. Santai Aja, Makin Rinci Makin Bagus!',
    desc: 'Nggak perlu bahasa baku kok, tulis aja kayak lagi cerita biasa. Minta tolong banget dijawab serinci mungkin ya Mas/Mba (misal contoh barang, jumlah, atau kendala yang sering kejadian) soalnya ngebantu banget buat TA aku.',
    grad: 'from-[#0891B2] to-[#22D3EE]',
  },
  {
    icon: GitBranch,
    title: '3. Bantu Isi Pertanyaan Tambahannya Juga',
    desc: 'Habis klik pilihan, kadang muncul 1–3 pertanyaan lanjutan di bawahnya. Tolong bantu dijawab juga ya — tapi kalau beneran kurang tahu, tinggal klik "Tidak tahu" atau "Lewati".',
    grad: 'from-[#2563EB] to-[#60A5FA]',
  },
  {
    icon: Clock,
    title: '4. Boleh Dicicil & Lanjut Besok',
    desc: 'Kalau toko lagi ramai atau lagi capek, tutup aja dulu halamannya. Semua yang udah diketik langsung kesimpan otomatis kok, nanti tinggal lanjut lagi kapan aja.',
    grad: 'from-[#0D9488] to-[#2DD4BF]',
  },
];

export default function RespondentGuideModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#08172E]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22 }}
            className="glass-card relative z-10 max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[2rem] p-5 shadow-2xl sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#06B6D4]" />

            <div className="flex items-start justify-between gap-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-md">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0F172A] sm:text-lg dark:text-white">
                    Panduan Cara Menjawab
                  </h3>
                  <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                    Santai aja pakai bahasa sehari-hari, makin rinci makin ngebantu banget!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup panduan"
                className="rounded-xl p-1.5 text-[#475569] transition hover:bg-[#E0F2FE] dark:text-[#CBD5E1] dark:hover:bg-[#173257]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {TIPS.map((tip) => {
                const Icon = tip.icon;
                return (
                  <div
                    key={tip.title}
                    className="flex items-start gap-3 rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] p-3.5 dark:border-[#1E4270] dark:bg-[#0D1F38]"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-xs ${tip.grad}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#0F172A] sm:text-sm dark:text-white">
                        {tip.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {tip.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-xs font-semibold text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-200">
              <div className="flex items-center gap-2 font-extrabold">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Selesai mengisi?
              </div>
              <p className="mt-1 font-medium leading-relaxed">
                Tekan tombol <strong>Simpan &amp; Lanjut</strong> di bagian bawah setiap soal. Semua
                jawaban otomatis terkirim ke peneliti.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] py-3 text-sm font-extrabold text-white shadow-md transition hover:brightness-105"
            >
              Mengerti, Lanjut Menjawab
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
