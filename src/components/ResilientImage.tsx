import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F7F6FF] via-white to-[#EEF8F6] text-[#4E526E] p-6 ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E3F4] flex items-center justify-center text-[#7867FF]">
          <Layers className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-label text-xs font-medium text-center text-[#4E526E] max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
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
};
