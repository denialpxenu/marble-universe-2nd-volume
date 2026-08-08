export const MIN_ZOOM = 0.6;
export const MAX_ZOOM = 2.1;

export const clampZoom = (zoom: number): number =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));

export const zoomFromPinch = (zoomAtStart: number, scale: number): number => {
  if (Number.isNaN(scale) || scale <= 0) return clampZoom(zoomAtStart);
  return clampZoom(zoomAtStart / scale);
};
