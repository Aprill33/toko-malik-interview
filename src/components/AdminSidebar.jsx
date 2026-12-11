import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ListChecks,
  MessageSquareText,
  Bookmark,
  FileBarChart2,
  Settings,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useInterview } from '../context/InterviewContext';

/**
 * Admin-only Collapsible Mini Icon-Rail Sidebar (Desktop lg+)
 * - Collapsed by default (shows only TM logo & icons, w-[76px])
 * - Smoothly expands on hover or click-to-pin (w-[244px])
 * - Narasumber never sees this sidebar (keeps top navbar)
 * - Mobile uses the floating React Bits Bottom Dock
 */
export default function AdminSidebar() {
  const navigate = useNavigate();
  const { stats, logoutResearcher, researcherSession } = useInterview();

  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);

  const expanded = pinned || hovered;

  const adminNav = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { to: '/questions', label: 'Kelola Soal', icon: ListChecks, badge: stats.total },
    { to: '/interview', label: 'Wawancara', icon: MessageSquareText, badge: null },
    {
      to: '/bookmarks',
      label: 'Bookmark',
      icon: Bookmark,
      badge: stats.bookmarked + stats.followUp || null,
    },
    { to: '/summary', label: 'Ringkasan & Ekspor', icon: FileBarChart2, badge: `${stats.percentage}%` },
    { to: '/settings', label: 'Pengaturan', icon: Settings, badge: null },
  ];

  const handleLogout = () => {
    logoutResearcher();
    navigate('/');
  };

  return (
    <motion.aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ width: expanded ? 248 : 76 }}
      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
      className="no-print sticky top-0 z-40 hidden h-screen shrink-0 flex-col justify-between overflow-hidden border-r-2 border-[#0284C7]/60 bg-[#0B1E3D] py-4 text-white shadow-xl shadow-sky-950/35 lg:flex"
    >
      {/* Top: Brand Logo + Toggle Pin */}
      <div className="space-y-6 px-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-w-0 items-center gap-3 text-left"
            title="Toko Malik Admin"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#2563EB] text-sm font-extrabold text-white shadow-md shadow-sky-500/30">
              TM
            </div>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.16 }}
                  className="min-w-0"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-extrabold text-white">Toko Malik</span>
                    <span className="rounded bg-[#38BDF8] px-1.5 py-0.5 text-[9px] font-extrabold text-[#082F49]">
                      ADMIN
                    </span>
                  </div>
                  <div className="truncate text-[11px] font-medium text-[#BAE6FD]">
                    {researcherSession?.displayName || 'Peneliti'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {expanded && (
            <button
              type="button"
              onClick={() => setPinned((p) => !p)}
              title={pinned ? 'Ciutkan otomatis' : 'Kunci sidebar terbuka'}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#1E3F6B] bg-[#102A52] text-[#BAE6FD] transition hover:bg-[#193B6E] hover:text-white"
            >
              {pinned ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Menu Items */}
        <nav aria-label="Navigasi Sidebar Admin" className="space-y-1.5">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                title={!expanded ? item.label : undefined}
                className={({ isActive }) =>
                  `group relative flex items-center rounded-2xl px-3 py-3 text-xs font-bold transition-all ${
                    expanded ? 'justify-between gap-3' : 'justify-center'
                  } ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0284C7] to-[#06B6D4] text-white shadow-md shadow-sky-500/25'
                      : 'text-[#BAE6FD] hover:bg-[#15325E] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon
                        className={`h-5 w-5 shrink-0 transition-transform group-hover:scale-105 ${
                          isActive ? 'text-white' : 'text-[#7DD3FC]'
                        }`}
                      />
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.span
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -6 }}
                            transition={{ duration: 0.14 }}
                            className="truncate whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Expanded badge pill */}
                    {expanded && item.badge !== null && item.badge !== undefined && (
                      <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold text-white">
                        {item.badge}
                      </span>
                    )}

                    {/* Compact dot badge when collapsed */}
                    {!expanded && item.badge !== null && item.badge !== undefined && item.to === '/bookmarks' && (
                      <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#38BDF8]" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Mini Progress (when expanded) + Logout Button */}
      <div className="space-y-3 px-3">
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="rounded-2xl border border-[#1E3F6B] bg-[#102A52] p-3"
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
                <span className="text-[#BAE6FD]">Progres</span>
                <span className="text-white">
                  {stats.answered}/{stats.total} ({stats.percentage}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#081933]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#06B6D4] transition-all duration-300"
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={handleLogout}
          title={!expanded ? 'Keluar ke Mode Narasumber' : undefined}
          className={`flex w-full items-center rounded-2xl bg-rose-600/90 px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-500 ${
            expanded ? 'justify-center gap-2' : 'justify-center'
          }`}
        >
          <LogOut className="h-4.5 w-4.5 shrink-0" />
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="whitespace-nowrap"
              >
                Keluar Admin
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
