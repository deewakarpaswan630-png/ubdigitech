import { useState } from 'react';
import { Eye } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-[#F1F5F9] to-[#E2E8F0] text-[#475569] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Eye className="w-8 h-8 text-[#0B4F9E] mb-2 opacity-80" strokeWidth={1.5} />
        <span className="text-sm font-medium text-[#0F172A]">{fallbackTitle || alt}</span>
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
      loading="lazy"
    />
  );
}
