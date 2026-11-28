import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  titleFallback = 'Iron Gym Abbottabad',
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[var(--bg-surface)] text-[var(--accent-gold)] p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 mb-2 opacity-85" aria-hidden="true" />
        <span className="text-sm font-medium text-[var(--text-primary)] tracking-tight">
          {titleFallback}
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
      className={className}
    />
  );
}
