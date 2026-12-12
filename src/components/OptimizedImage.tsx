import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Academic Portfolio Visual',
  priority = false,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A2240] via-[#004E8A] to-[#0066B2] p-6 text-center text-white ${className}`}
      >
        <BookOpen className="mb-3 h-8 w-8 opacity-80" aria-hidden="true" />
        <p className="font-serif text-base font-medium tracking-wide text-white/95">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-90'
        } ${imgClassName}`}
      />
    </div>
  );
}
