import { useState } from "react";

export function resolveImageUrl(url) {
  if (!url) return null;

  const value = String(url).trim();
  if (!value) return null;

  if (/^https?:\/\//i.test(value) || value.startsWith("data:")) {
    return value;
  }

  const normalizedPath = value.startsWith("/") ? value : `/${value}`;
  return import.meta.env.VITE_BACKEND_URL + `${encodeURI(normalizedPath)}`;
}

export default function SafeImage({ src, alt, className = "", fallbackClassName = "", fallbackText = "No image", onError, ...props }) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveImageUrl(src);

  const handleError = (event) => {
    setHasError(true);
    if (typeof onError === "function") {
      onError(event);
    }
  };

  if (!resolvedSrc || hasError) {
    return <div className={fallbackClassName || "flex h-full w-full items-center justify-center bg-gray-200 text-sm text-gray-500"}>{fallbackText}</div>;
  }

  return <img src={resolvedSrc} alt={alt} className={className} onError={handleError} {...props} />;
}
