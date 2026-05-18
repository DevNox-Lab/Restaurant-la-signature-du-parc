import { useState } from "react";

export default function ImageWithFallback({
  src,
  alt,
  className = "",
  fallbackLabel = "Image",
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center gradient-gold ${className}`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <div className="text-center px-4">
          <div className="text-4xl mb-2 opacity-60">✦</div>
          <span className="text-sm font-medium text-charcoal/70 font-heading">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 gradient-gold animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        loading="lazy"
      />
    </div>
  );
}
