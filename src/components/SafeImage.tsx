import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132E52] to-[#0284C7]/80 text-white p-6 text-center ${aspectClassName} ${className}`}
      >
        <Building2 className="w-8 h-8 text-white/75 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-white/85 max-w-[24ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`object-cover ${aspectClassName} ${className}`}
    />
  );
}
