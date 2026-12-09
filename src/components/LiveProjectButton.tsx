import React from 'react';
import { ExternalLink } from 'lucide-react';

export interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  className?: string;
  target?: string;
  rel?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label = 'Live Project',
  href = '#',
  className = '',
  target,
  rel,
}) => {
  const isPlaceholder = href === '#' || href === '';

  return (
    <a
      href={href}
      target={target ?? (isPlaceholder ? undefined : '_blank')}
      rel={rel ?? (isPlaceholder ? undefined : 'noopener noreferrer')}
      onClick={(e) => {
        if (isPlaceholder) {
          e.preventDefault();
        }
      }}
      className={`group inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-medium tracking-wider uppercase border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/15 hover:border-white transition-all duration-300 backdrop-blur-sm ${className}`}
      title={isPlaceholder ? 'Live project link placeholder' : label}
    >
      <span>{label}</span>
      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
};

export default LiveProjectButton;
