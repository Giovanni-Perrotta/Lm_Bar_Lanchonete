import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

function FoodImage({ src, alt, className = '', eager = false }: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#EAB308]/25 to-[#181818]/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-10 w-10 text-[#EAB308]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default FoodImage;
