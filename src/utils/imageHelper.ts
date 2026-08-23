import React from 'react';

export const DEFAULT_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85';

export function getSafeImageUrl(url?: string): string {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return DEFAULT_FALLBACK_IMAGE;
  }
  // Convert any legacy development /src/assets/ path to /images/
  if (url.startsWith('/src/assets/images/')) {
    return url.replace('/src/assets/images/', '/images/');
  }
  return url;
}

export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  fallback: string = DEFAULT_FALLBACK_IMAGE
) {
  const target = event.currentTarget;
  if (target.src !== fallback) {
    target.src = fallback;
  }
}
