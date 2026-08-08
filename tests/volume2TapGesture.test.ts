import { beginTap, moveTap, addPointer, finishTap } from '../src/game/tapGesture';

describe('full-screen tap eligibility', () => {
  it('accepts a short stationary single touch on gameplay', () => {
    const start = beginTap({ x: 10, y: 10, time: 100, intercepted: false });
    expect(finishTap(start, { x: 13, y: 12, time: 220 })).toBe(true);
  });

  it.each([
    ['UI interception', beginTap({ x: 0, y: 0, time: 0, intercepted: true })],
    ['multi-touch/pinch', addPointer(beginTap({ x: 0, y: 0, time: 0, intercepted: false }))],
    ['movement', moveTap(beginTap({ x: 0, y: 0, time: 0, intercepted: false }), { x: 30, y: 0 })],
  ])('rejects %s', (_label, state) => {
    expect(finishTap(state, { x: 0, y: 0, time: 100 })).toBe(false);
  });
});
