import React from 'react';

interface FinovaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

export const FinovaLogo: React.FC<FinovaLogoProps> = ({ size = 'md', inverted = false }) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 42 : 34;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={inverted ? '#10B981' : '#0B1F3A'}
        />
        <path
          d="M11 26.5L17.5 13.5H29L25.8 19.8H19.6L17.6 23.6H23.2L20 26.5H11Z"
          fill={inverted ? '#0B1F3A' : '#FFFFFF'}
        />
        <circle cx="28" cy="25.5" r="3.2" fill={inverted ? '#FFFFFF' : '#10B981'} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-navy-900'
          }`}
        >
          Fin<span className="text-emerald-500">ova</span>
        </span>
      </div>
    </div>
  );
};
