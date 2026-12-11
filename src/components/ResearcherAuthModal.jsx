import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, UserPlus, Eye, EyeOff, X, ShieldCheck, KeyRound } from 'lucide-react';
import { useInterview } from '../context/InterviewContext';

export default function ResearcherAuthModal() {
  const {
    loginModalOpen,
    setLoginModalOpen,
    hasResearcherAccount,
    registerResearcher,
    loginResearcher,
  } = useInterview();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loginModalOpen) {
      setDisplayName('');
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
      setError('');
    }
  }, [loginModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!hasResearcherAccount) {
      if (!displayName.trim()) {
        setError('Nama admin / peneliti wajib diisi.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Konfirmasi password tidak sama.');
        return;
      }
      const res = registerResearcher({ username, password, displayName });
      if (!res.ok) setError(res.error);
    } else {
      const res = loginResearcher({ username, password });
      if (!res.ok) setError(res.error);
    }
  };

  return (
    <AnimatePresence>
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoginModalOpen(false)}
            className="absolute inset-0 bg-[#08172E]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            className="glass-card relative z-10 w-full max-w-md overflow-hidden rounded-[2rem] p-6 shadow-2xl sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4]" />

            <div className="flex items-start justify-between gap-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-md shadow-sky-500/30">
                  {hasResearcherAccount ? (
                    <Lock className="h-5 w-5" />
                  ) : (
                    <UserPlus className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                    {hasResearcherAccount
                      ? 'Login Admin (Pembuat Soal)'
                      : 'Buat Akun Admin (Pembuat Soal)'}
                  </h3>
                  <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                    {hasResearcherAccount
                      ? 'Masuk untuk membuka panel kelola soal & ekspor admin.'
                      : 'Tersimpan di browser ini untuk mengunci menu admin.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                aria-label="Tutup"
                className="rounded-xl p-1.5 text-[#475569] transition hover:bg-[#E0F2FE] dark:text-[#CBD5E1] dark:hover:bg-[#173257]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!hasResearcherAccount && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#7DD3FC] bg-[#F0F9FF] px-3.5 py-3 text-xs font-medium leading-relaxed text-[#0369A1] dark:border-[#1E4270] dark:bg-[#10284A] dark:text-[#BAE6FD]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Akun ini melindungi seluruh menu Admin (kelola pertanyaan, pengaturan, reset data)
                  agar narasumber tetap di tampilan khusus penjawab.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {!hasResearcherAccount && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#1E293B] dark:text-[#E2E8F0]">
                    Nama Admin / Peneliti
                  </label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Contoh: Aprilia"
                    className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#1E293B] dark:text-[#E2E8F0]">
                  Username
                </label>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: admin"
                  className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#1E293B] dark:text-[#E2E8F0]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={hasResearcherAccount ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 4 karakter"
                    className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white py-2.5 pl-4 pr-11 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#475569] hover:text-[#0284C7] dark:text-[#94A3B8]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {!hasResearcherAccount && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#1E293B] dark:text-[#E2E8F0]">
                    Ulangi Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ketik ulang password"
                    className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                  />
                </div>
              )}

              {error && (
                <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-sky-500/30 transition hover:brightness-105 active:scale-[0.99]"
              >
                <KeyRound className="h-4 w-4" />
                {hasResearcherAccount ? 'Masuk ke Panel Admin' : 'Buat Akun Admin & Masuk'}
              </button>
            </form>

            <p className="mt-4 text-center text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              Bukan Admin? Tutup jendela ini untuk langsung menjawab pertanyaan.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
