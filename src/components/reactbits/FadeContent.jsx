import React from 'react';
import { motion } from 'framer-motion';

export default function FadeContent({
  children,
  className = '',
  delay = 0,
  duration = 0.42,
  yOffset = 12,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
