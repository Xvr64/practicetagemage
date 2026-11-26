/**
 * Pure, unit-testable gesture controllers for the free-mode exercise feed.
 *
 * Design guarantees:
 * 1. One deliberate gesture = at most one exercise transition.
 * 2. Trackpad momentum/inertia tails are absorbed until silence + cooldown,
 *    preventing double or triple jumps.
 * 3. Overflowing content (long passages, spatial figures, corrections) scrolls
 *    naturally; reaching the bottom during a scroll never auto-advances —
 *    only a NEW deliberate gesture after resting at the bottom advances.
 * 4. Touch swipes starting on an answer button suppress accidental clicks once
 *    pointer movement exceeds touch slop.
 */

export interface WheelInput {
  deltaY: number;
  deltaX: number;
  deltaMode: number;
  nowMs: number;
  atBottom: boolean;
  canScrollDown: boolean;
}

export interface WheelOutput {
  action: "none" | "advance";
  preventDefault: boolean;
  /** 0..1 visual overscroll pull indicator when already at bottom */
  pullProgress: number;
}

export const WHEEL_ADVANCE_THRESHOLD = 75;
export const WHEEL_SILENCE_GAP_MS = 220;
export const WHEEL_POST_ADVANCE_COOLDOWN_MS = 520;

export class WheelGestureController {
  private lockedUntilSilent = false;
  private scrollingToBottomLock = false;
  private cooldownUntil = 0;
  private lastEventAt = -Infinity;
  private lastAbsDeltaY = 0;
  private accumulatedDown = 0;

  reset(): void {
    this.lockedUntilSilent = false;
    this.scrollingToBottomLock = false;
    this.cooldownUntil = 0;
    this.lastEventAt = -Infinity;
    this.lastAbsDeltaY = 0;
    this.accumulatedDown = 0;
  }

  /** Lock briefly after a programmatic advance (e.g. clicking "Suivant"). */
  lockAfterAdvance(nowMs: number): void {
    this.lockedUntilSilent = true;
    this.cooldownUntil = nowMs + WHEEL_POST_ADVANCE_COOLDOWN_MS;
    this.accumulatedDown = 0;
    this.lastEventAt = nowMs;
  }

  processWheel(input: WheelInput): WheelOutput {
    const { deltaX, deltaMode, nowMs, atBottom, canScrollDown } = input;
    const rawY = input.deltaY;
    const dy =
      deltaMode === 1 ? rawY * 32 : deltaMode === 2 ? rawY * 400 : rawY;
    const dx =
      deltaMode === 1 ? deltaX * 32 : deltaMode === 2 ? deltaX * 400 : deltaX;

    // Ignore horizontal-dominant gestures or zero events
    if (Math.abs(dy) < 0.5 || Math.abs(dx) > Math.abs(dy) * 1.15) {
      return { action: "none", preventDefault: false, pullProgress: 0 };
    }

    const gap = nowMs - this.lastEventAt;
    const absY = Math.abs(dy);

    // Clear scroll-to-bottom lock only after a deliberate pause in wheel events
    if (this.scrollingToBottomLock && gap >= WHEEL_SILENCE_GAP_MS) {
      this.scrollingToBottomLock = false;
    }

    // Handle post-advance inertia lock
    if (this.lockedUntilSilent) {
      const stillInCooldown = nowMs < this.cooldownUntil;
      const continuousStream = gap < WHEEL_SILENCE_GAP_MS;
      // Even slightly past 220ms, tiny decaying ticks belong to the same momentum tail
      const decayingTail = gap < 340 && absY <= this.lastAbsDeltaY + 6 && absY < 24;

      if (stillInCooldown || continuousStream || decayingTail) {
        this.lastEventAt = nowMs;
        this.lastAbsDeltaY = absY;
        // Absorb ALL residual inertia from the previous gesture so it never scrolls the newly arrived card
        return {
          action: "none",
          preventDefault: dy > 0,
          pullProgress: 0,
        };
      }
      this.lockedUntilSilent = false;
    }

    this.lastEventAt = nowMs;
    this.lastAbsDeltaY = absY;

    // Upward scroll: always allow native scroll, reset downward accumulation
    if (dy < 0) {
      this.accumulatedDown = 0;
      return { action: "none", preventDefault: false, pullProgress: 0 };
    }

    // Content still has room to scroll down: let browser scroll naturally and mark lock
    if (canScrollDown && !atBottom) {
      this.scrollingToBottomLock = true;
      this.accumulatedDown = 0;
      return { action: "none", preventDefault: false, pullProgress: 0 };
    }

    // Already at bottom, but reached bottom during the SAME scroll gesture:
    // let the user finish reading without advancing!
    if (this.scrollingToBottomLock) {
      return { action: "none", preventDefault: false, pullProgress: 0 };
    }

    // Fresh gesture while resting at bottom: accumulate toward deliberate advance
    if (gap >= 180) {
      this.accumulatedDown = 0;
    }
    this.accumulatedDown += dy;

    if (this.accumulatedDown >= WHEEL_ADVANCE_THRESHOLD) {
      this.lockedUntilSilent = true;
      this.cooldownUntil = nowMs + WHEEL_POST_ADVANCE_COOLDOWN_MS;
      this.accumulatedDown = 0;
      return { action: "advance", preventDefault: true, pullProgress: 1 };
    }

    return {
      action: "none",
      preventDefault: true,
      pullProgress: Math.min(1, this.accumulatedDown / WHEEL_ADVANCE_THRESHOLD),
    };
  }
}

export interface TouchMoveResult {
  isDragging: boolean;
  /** Upward visual pull offset in pixels (0..64) */
  pullOffset: number;
  readyToAdvance: boolean;
  preventDefault: boolean;
  suppressClick: boolean;
}

export interface TouchEndResult {
  action: "none" | "advance";
  suppressClick: boolean;
}

export const TOUCH_DRAG_SLOP = 10;
export const TOUCH_ADVANCE_DISTANCE = 72;
export const TOUCH_FLICK_DISTANCE = 42;
export const TOUCH_FLICK_VELOCITY = 0.45; // px/ms

export class TouchGestureController {
  private active = false;
  private startX = 0;
  private startY = 0;
  private startTime = 0;
  private lastY = 0;
  private lastTime = 0;
  private startedAtBottom = false;
  private pullingUp = false;
  private movedPastSlop = false;
  private cooldownUntil = 0;

  reset(): void {
    this.active = false;
    this.pullingUp = false;
    this.movedPastSlop = false;
  }

  onStart(params: { x: number; y: number; nowMs: number; atBottom: boolean }): void {
    this.active = true;
    this.startX = params.x;
    this.startY = params.y;
    this.lastY = params.y;
    this.startTime = params.nowMs;
    this.lastTime = params.nowMs;
    this.startedAtBottom = params.atBottom;
    this.pullingUp = false;
    this.movedPastSlop = false;
  }

  onMove(params: {
    x: number;
    y: number;
    nowMs: number;
    touchCount: number;
  }): TouchMoveResult {
    if (!this.active || params.touchCount > 1) {
      this.reset();
      return {
        isDragging: false,
        pullOffset: 0,
        readyToAdvance: false,
        preventDefault: false,
        suppressClick: false,
      };
    }

    const dx = params.x - this.startX;
    const dy = params.y - this.startY;
    const upDist = -dy;

    if (Math.abs(dx) > TOUCH_DRAG_SLOP || Math.abs(dy) > TOUCH_DRAG_SLOP) {
      this.movedPastSlop = true;
    }

    this.lastY = params.y;
    this.lastTime = params.nowMs;

    // Only engage pull-to-advance if touch STARTED while already at bottom
    if (
      !this.startedAtBottom ||
      params.nowMs < this.cooldownUntil ||
      upDist <= TOUCH_DRAG_SLOP
    ) {
      if (this.pullingUp && upDist <= 0) {
        this.pullingUp = false;
      }
      return {
        isDragging: this.movedPastSlop,
        pullOffset: 0,
        readyToAdvance: false,
        preventDefault: false,
        suppressClick: this.movedPastSlop,
      };
    }

    // Require predominantly vertical upward gesture
    if (!this.pullingUp && upDist > Math.abs(dx) * 1.25) {
      this.pullingUp = true;
    }

    if (!this.pullingUp) {
      return {
        isDragging: this.movedPastSlop,
        pullOffset: 0,
        readyToAdvance: false,
        preventDefault: false,
        suppressClick: this.movedPastSlop,
      };
    }

    // Soft rubber-band resistance up to 64px
    const pullOffset = Math.min(64, Math.round(Math.pow(upDist, 0.85) * 1.15));
    const readyToAdvance = upDist >= TOUCH_ADVANCE_DISTANCE;

    return {
      isDragging: true,
      pullOffset,
      readyToAdvance,
      preventDefault: true,
      suppressClick: true,
    };
  }

  onEnd(params: { nowMs: number }): TouchEndResult {
    const suppressClick = this.movedPastSlop;
    if (!this.active) {
      return { action: "none", suppressClick: false };
    }

    const upDist = this.startY - this.lastY;
    const elapsed = Math.max(1, (params.nowMs || this.lastTime) - this.startTime);
    const velocity = upDist / elapsed;

    const shouldAdvance =
      this.pullingUp &&
      this.startedAtBottom &&
      params.nowMs >= this.cooldownUntil &&
      (upDist >= TOUCH_ADVANCE_DISTANCE ||
        (upDist >= TOUCH_FLICK_DISTANCE && velocity >= TOUCH_FLICK_VELOCITY));

    this.reset();
    if (shouldAdvance) {
      this.cooldownUntil = params.nowMs + 380;
      return { action: "advance", suppressClick: true };
    }

    return { action: "none", suppressClick };
  }
}
