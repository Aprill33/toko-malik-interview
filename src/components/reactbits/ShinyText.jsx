import React from 'react';

export default function ShinyText({ text, children, className = '' }) {
  return (
    <span className={`shiny-text font-semibold ${className}`}>
      {children || text}
    </span>
  );
}
