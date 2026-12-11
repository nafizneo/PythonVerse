import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

export function MediaImage({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-gradient-to-br from-[#0F172A] via-[#131B2E] to-[#1E293B] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Cpu className="w-8 h-8 text-[#3B82F6] mb-2" />
        <span className="text-xs font-medium text-[#CBD5E1] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-[#0C0E14] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out hover:scale-[1.015]"
      />
    </div>
  );
}
