import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

function isSafeImageSrc(src: string): boolean {
  const trimmed = src.trim();
  if (
    (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
    (trimmed.startsWith('./') && !trimmed.includes('..'))
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !isSafeImageSrc(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#171B20] border border-[#2A323D] p-6 text-center ${className}`}
      >
        <ImageOff className="h-6 w-6 text-[#9BB8CE] mb-3" aria-hidden="true" />
        <p className="font-display text-sm font-medium text-[#ECEAE4]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 font-mono text-xs text-[#97A3B0]">{fallbackSubtitle}</p>
        )}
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
