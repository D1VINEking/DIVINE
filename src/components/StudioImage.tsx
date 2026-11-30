import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
}

export function StudioImage({ src, alt, title, className = '' }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#F4E9EE] dark:bg-[#2A1722] text-[#7A1C46] dark:text-[#F49AC0] p-6 select-none ${className}`}
      >
        <div className="w-10 h-10 rounded-lg border border-[#E6CFD9] dark:border-[#4B293B] bg-white/80 dark:bg-[#1E1018] flex items-center justify-center mb-3">
          <Sparkles className="w-5 h-5" aria-hidden="true" />
        </div>
        {title && (
          <p className="font-display text-lg font-semibold text-[#25131C] dark:text-[#FAF0F4] text-center">
            {title}
          </p>
        )}
        <p className="text-xs text-[#6B4B59] dark:text-[#CBA9B9] text-center mt-1">
          Layo Nails Lookbook
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`block w-full h-full object-cover object-[center_35%] ${className}`}
    />
  );
}
