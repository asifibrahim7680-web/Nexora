import React from 'react';
import { COMMUNITY_INFO } from '../content/communityData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  onNavigate?: (path: string) => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  onNavigate,
}) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#15172A]';

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('/');
    }
  };

  return (
    <a
      href="/"
      onClick={handleClick}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D4AFF]"
      aria-label={`${COMMUNITY_INFO.name} Home`}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="32" height="32" rx="9" fill="#6D4AFF" />
        <path
          d="M11 25V11L25 25V11"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="11" r="2.2" fill="#FF795C" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="25" cy="25" r="2.2" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1" />
      </svg>
      <span className={`font-display text-[18px] font-bold tracking-tight ${textColor}`}>
        {COMMUNITY_INFO.name}
      </span>
    </a>
  );
};
