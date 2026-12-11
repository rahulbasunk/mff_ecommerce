import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackText = 'MFF',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  // If source is missing or broken, render editorial monochrome placeholder
  if (!src || hasError) {
    return (
      <div className={`flex flex-col items-center justify-center bg-off-white text-mid-grey select-none p-4 text-center border border-light-grey/60 ${className}`}>
        <div className="font-display font-bold text-sm tracking-widest text-black/60 mb-1">
          MFF
        </div>
        <div className="text-[10px] tracking-wider uppercase text-mid-grey truncate max-w-full">
          {alt || fallbackText}
        </div>
        <div className="text-[8px] tracking-[0.2em] text-dark-grey/40 uppercase mt-1">
          Madras Roots
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      {...props}
    />
  );
};

export default SafeImage;
