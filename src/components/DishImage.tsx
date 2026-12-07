import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  dishName: string;
  nativeDishName: string;
  className?: string;
}

export function DishImage({
  src,
  alt,
  dishName,
  nativeDishName,
  className = '',
}: DishImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200/70 to-emerald-50 text-slate-700 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-8 h-8 text-emerald-700 mb-3" aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-slate-900">{dishName}</p>
        <p className="text-sm text-slate-600 mt-1">{nativeDishName}</p>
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
}
