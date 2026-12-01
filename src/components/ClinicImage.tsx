import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ClinicImage({ src, alt, title, className = '' }: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F7FA] via-[#E2F1F7] to-[#D4ECEA] text-[#0A2A43] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center text-[#0E9A8B] mb-3 shadow-xs">
          <ImageIcon className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-heading font-semibold text-sm text-[#0A2A43]">
          {title || 'Elim Dental Clinic'}
        </p>
        <p className="text-xs text-[#0A2A43]/70 mt-1 max-w-[24ch]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
