import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Cari pertanyaan atau kata kunci...',
  className = '',
  onKeyDown,
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full rounded-2xl border-2 border-[#BAE6FD] bg-white py-2.5 pl-10 pr-9 text-sm font-medium text-[#0F172A] placeholder-[#64748B] shadow-2xs outline-none transition-all duration-200 focus:border-[#0284C7] focus:ring-4 focus:ring-[#38BDF8]/20 dark:border-[#1E4270] dark:bg-[#0D1E36] dark:text-white dark:placeholder-[#94A3B8] dark:focus:border-[#38BDF8]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Hapus pencarian"
          className="absolute right-2.5 rounded-full p-1 text-[#475569] transition-colors hover:bg-[#E0F2FE] hover:text-[#0369A1] dark:text-[#94A3B8] dark:hover:bg-[#173257]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
