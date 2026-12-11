import React from 'react';

const PARTICLES = [
  { size: 'w-28 h-28', pos: 'top-6 left-10', color: 'bg-[#7DD3FC]/40 dark:bg-[#38BDF8]/18', anim: 'animate-float-slow' },
  { size: 'w-36 h-36', pos: 'bottom-4 right-14', color: 'bg-[#67E8F9]/35 dark:bg-[#06B6D4]/15', anim: 'animate-float-delayed' },
  { size: 'w-16 h-16', pos: 'top-1/2 right-1/3', color: 'bg-[#93C5FD]/45 dark:bg-[#60A5FA]/15', anim: 'animate-float-slow' },
  { size: 'w-14 h-14', pos: 'bottom-12 left-1/4', color: 'bg-[#BAE6FD]/60 dark:bg-[#0284C7]/20', anim: 'animate-float-delayed' },
  { size: 'w-8 h-8', pos: 'top-12 right-1/4', color: 'bg-[#38BDF8]/45 dark:bg-[#22D3EE]/25', anim: 'animate-float-slow' },
];

export default function FloatingParticles({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className={`absolute rounded-full blur-2xl ${p.size} ${p.pos} ${p.color} ${p.anim}`}
        />
      ))}
    </div>
  );
}
