import { Film } from 'lucide-react';
import { useState } from 'react';

interface MoviePosterProps {
  src: string;
  alt: string;
  title: string;
  fallbackGradient: string;
  className?: string;
}

export function MoviePoster({
  src,
  alt,
  title,
  fallbackGradient,
  className = '',
}: MoviePosterProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-8 h-8 text-primary/80 mb-2" aria-hidden="true" />
        <span className="font-headline text-sm font-bold text-on-surface text-balance leading-tight">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
