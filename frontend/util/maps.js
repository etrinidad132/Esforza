// The Google script only loads when GOOGLE_MAPS_KEY is set.
export const mapsReady = () => Boolean(window.google?.maps?.Map);

// Thumbnails are saved without a key, so the key can change at any time.
export const thumbnailUrl = (url) =>
  window.mapsKey ? `${url}&key=${window.mapsKey}` : null;
