import { useState } from 'react';
import { IronGymMonogram } from './BrandMarkAndIcons';

interface ResilientImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  titleFallback?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  width,
  height,
  loading = 'lazy',
  titleFallback = 'Iron Gym Abbottabad',
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#161820] text-[#F4F4F5] p-6 text-center ${className}`}
      >
        <IronGymMonogram size="lg" />
        <span className="mt-3 text-sm font-medium tracking-tight">{titleFallback}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
