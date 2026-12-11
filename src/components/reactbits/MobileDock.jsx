import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  PenLine,
  ClipboardCheck,
  LayoutDashboard,
  ListChecks,
  MessageSquareText,
  Bookmark,
  FileBarChart2,
  Settings,
} from 'lucide-react';
import { useInterview } from '../../context/InterviewContext';

/**
 * Fresh Sky-Blue Floating Mobile Dock (React Bits spring animation, clean crisp white icons — no white glow)
 */
export default function MobileDock() {
  const location = useLocation();
  const { stats, isResearcher } = useInterview();

  const items = isResearcher
    ? [
        { to: '/', label: 'Home', icon: LayoutDashboard },
        { to: '/questions', label: 'Soal', icon: ListChecks },
        { to: '/interview', label: 'Jawab', icon: MessageSquareText },
        {
          to: '/bookmarks',
          label: 'Tandai',
          icon: Bookmark,
          badge: stats.bookmarked + stats.followUp || null,
        },
        { to: '/summary', label: 'Ekspor', icon: FileBarChart2 },
        { to: '/settings', label: 'Atur', icon: Settings },
      ]
    : [
        { to: '/', label: 'Beranda', icon: Home },
        { to: '/interview', label: 'Jawab', icon: PenLine },
        {
          to: '/summary',
          label: 'Jawaban Saya',
          icon: ClipboardCheck,
          badge: stats.answered > 0 ? stats.answered : null,
        },
      ];

  const isRouteActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <div
      className={`no-print pointer-events-none fixed inset-x-0 bottom-0 z-50 ${
        isResearcher ? 'lg:hidden' : 'md:hidden'
      }`}
    >
      {/* Soft fade backdrop behind dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#EBF6FF]/95 via-[#F2F9FF]/60 to-transparent dark:from-[#061121]/95 dark:via-[#071324]/60" />

      <motion.nav
        aria-label="Navigasi Bawah Mobile"
        initial={{ y: 70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="relative flex justify-center px-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 sm:px-4"
      >
        <div
          className={`pointer-events-auto relative flex w-full items-center justify-around rounded-full border border-white/45 backdrop-blur-xl ${
            isResearcher
              ? 'max-w-md gap-0.5 bg-gradient-to-r from-[#0284C7]/96 via-[#0EA5E9]/96 to-[#0891B2]/96 px-1.5 py-2 shadow-[0_12px_28px_-8px_rgba(2,132,199,0.42)] sm:gap-1 sm:px-3 sm:py-2.5'
              : 'max-w-sm gap-1 bg-gradient-to-r from-[#1FA2E6]/96 via-[#32B5F4]/96 to-[#22C1DC]/96 px-3 py-2 shadow-[0_12px_28px_-8px_rgba(14,165,233,0.4)] sm:py-2.5'
          }`}
        >
          {items.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="relative flex flex-1 flex-col items-center justify-center py-0.5 outline-none"
              >
                {/* Clean Animated Icon (no white aura/glow) */}
                <motion.div
                  whileTap={{ scale: 0.85 }}
                  animate={{
                    y: active ? -2 : 0,
                    scale: active ? 1.12 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  className={`relative z-10 flex items-center justify-center transition-colors ${
                    active ? 'text-white' : 'text-white/70'
                  }`}
                >
                  <Icon
                    className={`${isResearcher ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-5 w-5'} ${
                      active ? 'stroke-[2.5]' : 'stroke-[2]'
                    }`}
                  />
                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-extrabold ${
                        active
                          ? 'bg-white text-[#0284C7]'
                          : 'bg-[#0369A1] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </motion.div>

                {/* Crisp White Label */}
                <motion.span
                  animate={{
                    opacity: active ? 1 : 0.78,
                  }}
                  className={`relative z-10 mt-1 max-w-full truncate tracking-tight text-white ${
                    isResearcher ? 'text-[9.5px] sm:text-[10.5px]' : 'text-[10.5px]'
                  } ${active ? 'font-extrabold' : 'font-semibold'}`}
                >
                  {item.label}
                </motion.span>

                {/* Clean Matte Sliding Indicator Bar (no glow) */}
                <div className="relative mt-1 h-[3px] w-5">
                  {active && (
                    <motion.div
                      layoutId={isResearcher ? 'adminDockBar' : 'userDockBar'}
                      transition={{ type: 'spring', stiffness: 430, damping: 28 }}
                      className="h-[3px] w-full rounded-full bg-white"
                    />
                  )}
                </div>
              </NavLink>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}
