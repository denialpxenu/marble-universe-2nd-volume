export const TAP_MOVE_LIMIT = 12;
export const TAP_TIME_LIMIT_MS = 450;

export type TapState = {
  startX: number;
  startY: number;
  startedAt: number;
  moved: boolean;
  multiTouch: boolean;
  intercepted: boolean;
};

type Start = { x: number; y: number; time: number; intercepted: boolean };
type Point = { x: number; y: number };

export const beginTap = ({ x, y, time, intercepted }: Start): TapState => ({
  startX: x,
  startY: y,
  startedAt: time,
  moved: false,
  multiTouch: false,
  intercepted,
});

export const moveTap = (state: TapState, point: Point): TapState => ({
  ...state,
  moved:
    state.moved ||
    Math.hypot(point.x - state.startX, point.y - state.startY) > TAP_MOVE_LIMIT,
});

export const addPointer = (state: TapState): TapState => ({ ...state, multiTouch: true });

export const finishTap = (state: TapState, end: Point & { time: number }): boolean =>
  !state.intercepted &&
  !state.multiTouch &&
  !moveTap(state, end).moved &&
  end.time - state.startedAt <= TAP_TIME_LIMIT_MS;
