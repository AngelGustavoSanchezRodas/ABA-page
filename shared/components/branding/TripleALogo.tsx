import React from 'react';

interface TripleALogoProps {
  className?: string;
  showText?: boolean;
}

export const TripleALogo: React.FC<TripleALogoProps> = ({
  className = '',
  showText = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Isotipo AAA en degradado cálido coral -> melocotón */}
      <svg
        width="44"
        height="26"
        viewBox="0 0 88 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Primera A - Coral profundo */}
        <path
          d="M14.5 6H23.5L36 46H26.8L24.2 37H13.8L11.2 46H2L14.5 6ZM16 29.5H22L19 18.5L16 29.5Z"
          fill="#E11D48"
        />
        {/* Segunda A - Rosa cálido */}
        <path
          d="M39.5 6H48.5L61 46H51.8L49.2 37H38.8L36.2 46H27L39.5 6ZM41 29.5H47L44 18.5L41 29.5Z"
          fill="#FB7185"
        />
        {/* Tercera A - Melocotón vivo */}
        <path
          d="M64.5 6H73.5L86 46H76.8L74.2 37H63.8L61.2 46H52L64.5 6ZM66 29.5H72L69 18.5L66 29.5Z"
          fill="#FB923C"
        />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-tight text-stone-900">
            Triple A
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-stone-500">
            Estudio
          </span>
        </div>
      )}
    </div>
  );
};