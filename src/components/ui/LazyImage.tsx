import React, { useEffect, useRef, useState } from 'react';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

const FALLBACK =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80';

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc = FALLBACK,
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const triedFallback = useRef(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
    triedFallback.current = false;
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  return (
    <img
      {...props}
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!triedFallback.current && currentSrc !== fallbackSrc) {
          triedFallback.current = true;
          setLoaded(false);
          setCurrentSrc(fallbackSrc);
          return;
        }
        setLoaded(true);
      }}
      className={`img-lazy ${loaded ? 'loaded' : ''} ${className}`}
    />
  );
};
