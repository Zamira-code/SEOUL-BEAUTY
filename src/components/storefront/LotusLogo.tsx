import React from 'react';

export function LotusLogo({
  variant = 'beauty',
  className = 'w-8 h-8',
}: {
  variant?: 'beauty' | 'crm';
  className?: string;
}) {
  const strokeColor = variant === 'beauty' ? '#C2185B' : '#A879F5';
  const fillColor = variant === 'beauty' ? 'rgba(194, 24, 91, 0.08)' : 'rgba(168, 121, 245, 0.12)';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 6C24.2 12.2 25.5 19 20 27C14.5 19 15.8 12.2 20 6Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20 27C11.5 25.5 7 19.5 6.5 12C12.5 13.2 17 18.2 20 27Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20 27C28.5 25.5 33 19.5 33.5 12C27.5 13.2 23 18.2 20 27Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 29.5C16.5 32.5 23.5 32.5 29 29.5"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
