import React from 'react';

interface LogoProps {
  className?: string;
  withText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10 w-10", withText = false }) => {
  return (
    <div className="flex items-center gap-2">
      <img src="/logo-z.png" alt="Zynocs Logo" className={className} />
      {withText && (
        <span className="text-2xl font-bold text-white tracking-tighter">
          Zynocs
        </span>
      )}
    </div>
  );
};