import {useState} from 'react';
import {Feather} from 'lucide-react';

interface StorybookImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StorybookImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: StorybookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3EFE2] via-[#EBF2E4] to-[#E5ECDC] p-6 text-center text-[#3D4B3E] ${className}`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFFEFA]/80 shadow-sm">
          <Feather className="h-7 w-7 text-[#C2592B]" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-[#243025]">
          {fallbackTitle ?? alt}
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
      className={className}
    />
  );
}
