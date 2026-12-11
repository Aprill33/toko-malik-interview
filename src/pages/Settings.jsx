import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Moon,
  Sun,
  RotateCcw,
  Trash2,
  Upload,
  Download,
  Save,
  ShieldAlert,
  UserCircle2,
  KeyRound,
  LogOut,
  ShieldCheck,
  Database,
  RefreshCw,
  CloudUpload,
  Wifi,
  WifiOff,
  Loader2,
  Unplug,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import FadeContent from '../components/reactbits/FadeContent';
import ConfirmModal from '../components/ConfirmModal';
import { exportToJSON } from '../utils/exportJSON';

export default function Settings() {
  const navigate = useNavigate();
  const {
    researcherAccount,
    researcherSession,
    logoutResearcher,
    updateResearcherCredentials,
    supabaseConfig,
    syncStatus,
    syncError,
    lastSyncedAt,
    updateSupabaseConfig,
    pullFromCloud,
    pushLocalToCloud,
    metadata,
    setMetadata,
    darkMode,
    toggleDarkMode,
    questions,
    stats,
    resetAllAnswers,
    resetDefaultQuestions,
    importInterviewData,
    addToast,
  } = useInterview();

  const [formMeta, setFormMeta] = useState(metadata);
  const [dbForm, setDbForm] = useState({
    url: supabaseConfig?.url || '',
    anonKey: supabaseConfig?.anonKey || '',
  });
  const [credForm, setCredForm] = useState({
    displayName: researcherAccount?.displayName || '',
    username: researcherAccount?.username || '',
    currentPassword: '',
    newPassword: '',
  });
  const [credError, setCredError] = useState('');
  const [syncingManual, setSyncingManual] = useState(false);
  const [confirmResetAnswers, setConfirmResetAnswers] = useState(false);
  const [confirmResetQuestions, setConfirmResetQuestions] = useState(false);
  const fileInputRef = useRef(null);

  const isFromEnv = supabaseConfig?.source === 'env';

  const handleSaveSupabase = (e) => {
    e.preventDefault();
    if (!dbForm.url.trim() || !dbForm.anonKey.trim()) {
      addToast('Masukkan Supabase Project URL dan Anon Public Key.', 'error');
      return;
    }
    updateSupabaseConfig({ url: dbForm.url, anonKey: dbForm.anonKey });
  };

  const handleDisconnectSupabase = () => {
    setDbForm({ url: '', anonKey: '' });
    updateSupabaseConfig({ url: '', anonKey: '' });
  };

  const handleManualPull = async () => {
    setSyncingManual(true);
    await pullFromCloud({ silent: false });
    setSyncingManual(false);
  };

  const handleManualPush = async () => {
    setSyncingManual(true);
    await pushLocalToCloud();
    setSyncingManual(false);
  };

  const handleSaveMetadata = (e) => {
    e.preventDefault();
    setMetadata(formMeta);
    addToast('Informasi profil wawancara berhasil disimpan!', 'success');
  };

  const handleUpdateCredentials = (e) => {
    e.preventDefault();
    setCredError('');
    const res = updateResearcherCredentials({
      currentPassword: credForm.currentPassword,
      newUsername: credForm.username,
      newDisplayName: credForm.displayName,
      newPassword: credForm.newPassword,
    });
    if (!res.ok) {
      setCredError(res.error);
    } else {
      setCredForm((prev) => ({ ...prev, currentPassword: '', newPassword: '' }));
    }
  };

  const handleExportBackup = () => {
    const file = exportToJSON({ questions, metadata, stats });
    addToast(`Backup JSON berhasil diunduh: ${file}`, 'success');
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        const ok = importInterviewData(parsed);
        if (ok && parsed.metadata) {
          setFormMeta((prev) => ({ ...prev, ...parsed.metadata }));
        }
      } catch {
        addToast('File JSON rusak atau format tidak dikenali.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleLogoutAndSwitch = () => {
    logoutResearcher();
    navigate('/');
  };

  return (
    <FadeContent className="mx-auto max-w-4xl space-y-6 pb-10">
      {/* 1. Supabase Real-Time Database Panel */}
      <section className="glass-card rounded-3xl p-6">
        <div className="flex flex-col gap-4 border-b border-[#E0F2FE] pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1B3A63]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#0D9488] text-white shadow-sm">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                Database Real-Time (Supabase)
              </h2>
              <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                Pantau jawaban Mas Aris/Mba Novi secara langsung (real-time) dari perangkat Anda.
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-xs font-extrabold sm:self-center ${
              syncStatus === 'live'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                : syncStatus === 'syncing' || syncStatus === 'connecting'
                ? 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300'
                : syncStatus === 'error'
                ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                : 'bg-slate-100 text-slate-700 dark:bg-[#182E4F] dark:text-[#CBD5E1]'
            }`}
          >
            {syncStatus === 'live' ? (
              <>
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <Wifi className="h-3.5 w-3.5" />
                Terhubung Real-Time
              </>
            ) : syncStatus === 'syncing' || syncStatus === 'connecting' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Menyinkronkan...
              </>
            ) : syncStatus === 'error' ? (
              <>
                <WifiOff className="h-3.5 w-3.5" />
                Gagal Terhubung
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5" />
                Mode Lokal (Belum Terhubung)
              </>
            )}
          </span>
        </div>

        {syncError && (
          <div className="mt-4 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200">
            {syncError}
          </div>
        )}

        {isFromEnv ? (
          <div className="mt-4 rounded-2xl border border-[#7DD3FC] bg-[#F0F9FF] p-4 text-xs font-semibold text-[#0369A1] dark:border-[#1E4270] dark:bg-[#10284A] dark:text-[#BAE6FD]">
            Konfigurasi Supabase aktif otomatis dari file <code>.env</code> / Environment Variables
            (<strong>{supabaseConfig.url}</strong>). Seluruh perangkat yang membuka website ini
            otomatis terhubung real-time ke database yang sama.
          </div>
        ) : (
          <form onSubmit={handleSaveSupabase} className="mt-4 space-y-4">
            <div className="rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-3.5 text-xs font-medium leading-relaxed text-[#0369A1] dark:border-[#1E4270] dark:bg-[#10284A] dark:text-[#BAE6FD]">
              <strong>Cara Hubungkan:</strong> Jalankan SQL di file <code>supabase/schema.sql</code>{' '}
              pada Supabase SQL Editor, lalu masukkan <strong>Project URL</strong> &{' '}
              <strong>Anon Key</strong> di bawah ini (atau simpan di file <code>.env</code> agar
              otomatis aktif di HP narasumber saat di-deploy).
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                  Supabase Project URL
                </label>
                <input
                  type="url"
                  value={dbForm.url}
                  onChange={(e) => setDbForm({ ...dbForm, url: e.target.value })}
                  placeholder="https://xxxxx.supabase.co"
                  className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                  Supabase Anon Public Key
                </label>
                <input
                  type="password"
                  value={dbForm.anonKey}
                  onChange={(e) => setDbForm({ ...dbForm, anonKey: e.target.value })}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                  className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              {supabaseConfig?.source === 'localStorage' && (
                <button
                  type="button"
                  onClick={handleDisconnectSupabase}
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-extrabold text-rose-700 hover:bg-rose-100"
                >
                  <Unplug className="h-3.5 w-3.5" />
                  Putuskan
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105"
              >
                <Database className="h-4 w-4" />
                Hubungkan Supabase
              </button>
            </div>
          </form>
        )}

        {/* Manual Sync Controls when connected */}
        {supabaseConfig?.url && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E0F2FE] pt-4 dark:border-[#1B3A63]">
            <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              {lastSyncedAt
                ? `Terakhir sinkron: ${new Date(lastSyncedAt).toLocaleString('id-ID')}`
                : 'Belum tersinkronisasi'}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={syncingManual}
                onClick={handleManualPull}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#BAE6FD] bg-white px-3.5 py-2 text-xs font-extrabold text-[#0369A1] transition hover:border-[#0284C7] disabled:opacity-50 dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#7DD3FC]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${syncingManual ? 'animate-spin' : ''}`} />
                Tarik Data Terbaru
              </button>
              <button
                type="button"
                disabled={syncingManual}
                onClick={handleManualPush}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#0F766E] disabled:opacity-50"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                Unggah Data Lokal ke Cloud
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. Admin Account Security */}
      <section className="glass-card rounded-3xl p-6">
        <div className="flex flex-col gap-4 border-b border-[#E0F2FE] pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1B3A63]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#06B6D4] text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
                Akun Admin Pembuat Pertanyaan (LocalStorage)
              </h2>
              <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                Aktif sebagai <strong>{researcherSession?.displayName}</strong> (@
                {researcherSession?.username})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogoutAndSwitch}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-rose-500"
          >
            <LogOut className="h-4 w-4" />
            Keluar ke Mode Narasumber
          </button>
        </div>

        <form onSubmit={handleUpdateCredentials} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Nama Tampilan Admin
              </label>
              <input
                type="text"
                value={credForm.displayName}
                onChange={(e) => setCredForm({ ...credForm, displayName: e.target.value })}
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Username Login
              </label>
              <input
                type="text"
                value={credForm.username}
                onChange={(e) => setCredForm({ ...credForm, username: e.target.value })}
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Password Saat Ini (Wajib)
              </label>
              <input
                type="password"
                required
                value={credForm.currentPassword}
                onChange={(e) => setCredForm({ ...credForm, currentPassword: e.target.value })}
                placeholder="Masukkan password saat ini"
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Password Baru (Opsional)
              </label>
              <input
                type="password"
                value={credForm.newPassword}
                onChange={(e) => setCredForm({ ...credForm, newPassword: e.target.value })}
                placeholder="Minimal 4 karakter"
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>
          </div>

          {credError && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-200">
              {credError}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105"
            >
              <KeyRound className="h-4 w-4" />
              Perbarui Kredensial Admin
            </button>
          </div>
        </form>
      </section>

      {/* 3. Interview Metadata */}
      <section className="glass-card rounded-3xl p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#2563EB] text-white">
            <UserCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
              Identitas Wawancara & Profil Laporan
            </h2>
            <p className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              Otomatis tercetak pada header laporan PDF, Word (.docx), dan Excel (.xlsx).
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveMetadata} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Nama Peneliti / Pewawancara
              </label>
              <input
                type="text"
                value={formMeta.interviewerName || ''}
                onChange={(e) => setFormMeta({ ...formMeta, interviewerName: e.target.value })}
                placeholder="Nama Mahasiswa Tugas Akhir"
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Nama Narasumber
              </label>
              <input
                type="text"
                value={formMeta.respondentName || ''}
                onChange={(e) => setFormMeta({ ...formMeta, respondentName: e.target.value })}
                placeholder="Mas Aris/Mba Novi"
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                Jabatan / Peran Narasumber
              </label>
              <input
                type="text"
                value={formMeta.respondentRole || ''}
                onChange={(e) => setFormMeta({ ...formMeta, respondentRole: e.target.value })}
                placeholder="Pemilik / Pengelola Toko Malik"
                className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                  Lokasi
                </label>
                <input
                  type="text"
                  value={formMeta.location || ''}
                  onChange={(e) => setFormMeta({ ...formMeta, location: e.target.value })}
                  className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={formMeta.interviewDate || ''}
                  onChange={(e) => setFormMeta({ ...formMeta, interviewDate: e.target.value })}
                  className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155] dark:text-[#CBD5E1]">
              Judul / Topik Tugas Akhir
            </label>
            <input
              type="text"
              value={formMeta.thesisTitle || ''}
              onChange={(e) => setFormMeta({ ...formMeta, thesisTitle: e.target.value })}
              className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#06B6D4] px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:brightness-105"
            >
              <Save className="h-4 w-4" />
              Simpan Identitas Laporan
            </button>
          </div>
        </form>
      </section>

      {/* 4. Theme & JSON Exchange */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="glass-card rounded-3xl p-6">
          <h3 className="text-base font-extrabold text-[#0F172A] dark:text-white">
            Tema Tampilan
          </h3>
          <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
            Ganti antara Mode Terang Biru Muda & Putih atau Mode Gelap Midnight Ocean.
          </p>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="mt-4 flex w-full items-center justify-between rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-3.5 text-sm font-extrabold text-[#0F172A] transition hover:border-[#0284C7] dark:border-[#1E4270] dark:bg-[#102647] dark:text-white"
          >
            <span className="flex items-center gap-2.5">
              {darkMode ? (
                <Moon className="h-5 w-5 text-[#38BDF8]" />
              ) : (
                <Sun className="h-5 w-5 text-[#0284C7]" />
              )}
              {darkMode ? 'Mode Gelap Aktif' : 'Mode Terang Biru Muda Aktif'}
            </span>
            <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#163661] dark:text-[#7DD3FC]">
              Ubah
            </span>
          </button>
        </section>

        <section className="glass-card rounded-3xl p-6">
          <h3 className="text-base font-extrabold text-[#0F172A] dark:text-white">
            Pertukaran Data JSON
          </h3>
          <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
            Impor atau ekspor cadangan JSON seluruh pertanyaan & jawaban.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0284C7] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0369A1]"
            >
              <Download className="h-4 w-4" />
              Ekspor JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#0284C7] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0369A1] transition hover:bg-[#F0F9FF] dark:border-[#38BDF8] dark:bg-[#102647] dark:text-[#7DD3FC]"
            >
              <Upload className="h-4 w-4" />
              Impor JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </section>
      </div>

      {/* 5. Reset Zone */}
      <section className="rounded-3xl border-2 border-rose-200 bg-rose-50/80 p-6 dark:border-rose-500/35 dark:bg-rose-950/25">
        <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-300">
          <ShieldAlert className="h-5 w-5" />
          <h3 className="text-base font-extrabold">Manajemen & Reset Data</h3>
        </div>
        <p className="mt-1 text-xs font-medium text-rose-800/80 dark:text-rose-200/80">
          Pastikan Anda telah mengunduh backup sebelum menghapus atau mereset data wawancara.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmResetAnswers(true)}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-rose-300 bg-white px-4 py-2.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-[#241422] dark:text-rose-200"
          >
            <Trash2 className="h-4 w-4" />
            Reset Seluruh Jawaban
          </button>

          <button
            type="button"
            onClick={() => setConfirmResetQuestions(true)}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#BAE6FD] bg-white px-4 py-2.5 text-xs font-extrabold text-[#0369A1] transition hover:bg-[#F0F9FF] dark:border-[#1E4270] dark:bg-[#102647] dark:text-[#7DD3FC]"
          >
            <RotateCcw className="h-4 w-4" />
            Pulihkan 78 Pertanyaan Bawaan
          </button>
        </div>
      </section>

      <ConfirmModal
        open={confirmResetAnswers}
        title="Reset Seluruh Jawaban Wawancara?"
        description="Semua jawaban, pilihan cepat, catatan tambahan, bookmark, dan tanda tindak lanjut akan dihapus dari browser dan database Supabase."
        confirmText="Ya, Reset Semua Jawaban"
        onConfirm={() => {
          resetAllAnswers();
          setConfirmResetAnswers(false);
        }}
        onCancel={() => setConfirmResetAnswers(false)}
      />

      <ConfirmModal
        open={confirmResetQuestions}
        title="Pulihkan 78 Pertanyaan Bawaan?"
        description="Daftar pertanyaan akan dikembalikan persis seperti 78 pertanyaan bawaan Toko Malik (di lokal maupun database Supabase)."
        confirmText="Ya, Pulihkan Bawaan"
        onConfirm={() => {
          resetDefaultQuestions();
          setConfirmResetQuestions(false);
        }}
        onCancel={() => setConfirmResetQuestions(false)}
      />
    </FadeContent>
  );
}
