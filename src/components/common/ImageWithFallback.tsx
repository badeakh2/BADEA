import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

type ImageWithFallbackProps = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export default function ImageWithFallback({ src, alt, className = '', ...rest }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex items-center justify-center bg-navy-100 text-navy-400 ${className}`}>
        <ImageOff size={28} aria-hidden="true" />
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} {...rest} />;
}
