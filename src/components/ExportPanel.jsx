import React, { useState } from 'react';
import { FileText, FileSpreadsheet, FileType2, FileJson, Printer, Loader2 } from 'lucide-react';
import { useInterview } from '../context/InterviewContext';
import { exportToJSON } from '../utils/exportJSON';

export default function ExportPanel({ compact = false }) {
  const { questions, categories, metadata, stats, addToast } = useInterview();
  const [busyFormat, setBusyFormat] = useState(null);

  const handleExport = async (format) => {
    setBusyFormat(format);
    try {
      const payload = { questions, categories, metadata, stats };
      if (format === 'pdf') {
        const { exportToPDF } = await import('../utils/exportPDF');
        const file = exportToPDF(payload);
        addToast(`File PDF berhasil diunduh: ${file}`, 'success');
      } else if (format === 'excel') {
        const { exportToExcel } = await import('../utils/exportExcel');
        const file = await exportToExcel(payload);
        addToast(`File Excel (.xlsx) berhasil diunduh: ${file}`, 'success');
      } else if (format === 'word') {
        const { exportToWord } = await import('../utils/exportWord');
        const file = await exportToWord(payload);
        addToast(`Dokumen Word (.docx) berhasil diunduh: ${file}`, 'success');
      } else if (format === 'json') {
        const file = exportToJSON(payload);
        addToast(`Data JSON berhasil diunduh: ${file}`, 'success');
      } else if (format === 'print') {
        window.print();
      }
    } catch (err) {
      console.error('Export error:', err);
      addToast('Terjadi kendala saat membuat file ekspor. Silakan coba lagi.', 'error');
    } finally {
      setBusyFormat(null);
    }
  };

  const buttons = [
    {
      id: 'pdf',
      label: 'Unduh PDF',
      sub: 'jsPDF + AutoTable',
      icon: FileText,
      style: 'border-sky-500 bg-[#0284C7] text-white hover:bg-[#0369A1]',
      iconBox: 'bg-white/20 text-white',
    },
    {
      id: 'word',
      label: 'Unduh Word (.docx)',
      sub: 'Dokumen Microsoft Word',
      icon: FileType2,
      style: 'border-blue-500 bg-[#2563EB] text-white hover:bg-[#1D4ED8]',
      iconBox: 'bg-white/20 text-white',
    },
    {
      id: 'excel',
      label: 'Unduh Excel (.xlsx)',
      sub: 'ExcelJS Tabel Berwarna',
      icon: FileSpreadsheet,
      style: 'border-teal-500 bg-[#0D9488] text-white hover:bg-[#0F766E]',
      iconBox: 'bg-white/20 text-white',
    },
    {
      id: 'json',
      label: 'Unduh JSON',
      sub: 'Backup & Tukar Data',
      icon: FileJson,
      style: 'border-cyan-500 bg-[#0891B2] text-white hover:bg-[#0E7490]',
      iconBox: 'bg-white/20 text-white',
    },
    {
      id: 'print',
      label: 'Cetak Laporan',
      sub: 'Print Layout',
      icon: Printer,
      style: 'border-slate-700 bg-[#0F172A] text-white hover:bg-[#1E293B]',
      iconBox: 'bg-white/20 text-white',
    },
  ];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {buttons.map((btn) => {
          const Icon = btn.icon;
          const isBusy = busyFormat === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              disabled={Boolean(busyFormat)}
              onClick={() => handleExport(btn.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold shadow-xs transition-all duration-200 active:scale-[0.98] disabled:opacity-60 ${btn.style}`}
            >
              {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
              {btn.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {buttons.map((btn) => {
        const Icon = btn.icon;
        const isBusy = busyFormat === btn.id;
        return (
          <button
            key={btn.id}
            type="button"
            disabled={Boolean(busyFormat)}
            onClick={() => handleExport(btn.id)}
            className={`group flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] disabled:opacity-60 ${btn.style}`}
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${btn.iconBox}`}>
              {isBusy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Icon className="h-5 w-5" />}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold">{btn.label}</div>
              <div className="truncate text-[11px] font-medium opacity-90">{btn.sub}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
