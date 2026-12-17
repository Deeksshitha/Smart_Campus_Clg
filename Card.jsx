import React from 'react';

export default function Card({ children, className = '', variant = 'glass', onClick, style }) {
  const cardClass = variant === 'glass' ? 'glass-card' : 'solid-card';
  return (
    <div
      className={`${cardClass} ${className}`}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
    >
      {children}
    </div>
  );
}
