import { clampZoom, zoomFromPinch } from '../src/game/zoom';

describe('zoom', () => {
  it('clamps controls and pinch output', () => {
    expect(clampZoom(0)).toBe(0.6);
    expect(clampZoom(9)).toBe(2.1);
    expect(zoomFromPinch(1, 100)).toBe(0.6);
    expect(zoomFromPinch(1, 0.01)).toBe(2.1);
  });
});
