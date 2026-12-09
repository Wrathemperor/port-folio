import React from 'react';
import { Mail } from 'lucide-react';

interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
  icon?: boolean;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'Contact Me',
  href = '#contact',
  className = '',
  icon = true,
}) => {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:px-9 sm:py-4 rounded-full font-semibold text-white tracking-wide text-sm sm:text-base uppercase transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] outline outline-2 outline-white/20 hover:outline-white/60 outline-offset-2 shadow-[inset_0px_1px_1px_rgba(255,255,255,0.4),0_10px_25px_rgba(147,51,234,0.3)] bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#F97316] hover:from-[#8B5CF6] hover:via-[#A855F7] hover:to-[#FB923C] ${className}`}
    >
      {icon && (
        <Mail className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6 text-white/90" />
      )}
      <span>{label}</span>
      <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
    </a>
  );
};
