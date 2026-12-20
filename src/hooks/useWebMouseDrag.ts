import { type RefObject, useCallback, useEffect, useRef } from 'react';

import { type Geometry, goToTarget, type NavigationTarget, stepTarget } from '../utils/geometry';

/** Movement, in pixels, before a press becomes a drag rather than a click. */
const DRAG_START_PX = 5;
/** Share of a page a slow drag must cover to turn the page. */
const PAGE_TURN_FRACTION = 0.2;
/** A release faster than this, in px/ms, turns the page whatever the distance. */
const FLICK_VELOCITY = 0.4;
/** Fallback for browsers without `scrollend`, to restore snapping after a release. */
const SNAP_RESTORE_MS = 700;

/** What a scroller ref resolves to on react-native-web. */
interface WebScrollerInstance {
  getScrollableNode?: () => unknown;
}

/*
 * The slices of the DOM this hook touches. The library compiles against React
 * Native's types, which carry no DOM lib, so they are spelled out here rather
 * than pulled in for one web-only file.
 */
interface WebEvent {
  type: string;
  timeStamp: number;
  preventDefault: () => void;
  stopPropagation: () => void;
}
interface WebPointerEvent extends WebEvent {
  pointerId: number;
  pointerType: string;
  button: number;
  clientX: number;
}
type Listener = (event: never) => void;
interface WebElement {
  scrollLeft: number;
  style: { scrollSnapType: string; cursor: string; userSelect: string };
  addEventListener: (type: string, listener: Listener, capture?: boolean) => void;
  removeEventListener: (type: string, listener: Listener, capture?: boolean) => void;
  setPointerCapture?: (pointerId: number) => void;
  releasePointerCapture?: (pointerId: number) => void;
}

const isWebElement = (value: unknown): value is WebElement =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as WebElement).addEventListener === 'function' &&
  typeof (value as WebElement).scrollLeft === 'number' &&
  typeof (value as WebElement).style === 'object';

/** Inputs to {@link useWebMouseDrag}. */
export interface UseWebMouseDragOptions {
  /** Only the web scroll engine needs this; native and card tracks pass `false`. */
  enabled: boolean;
  geometry: Geometry;
  /** Live view of the current page. */
  pageRef: RefObject<number>;
  /** Whether a drag past either end continues onto the other. */
  wraps: boolean;
  rtl: boolean;
  /** A mouse drag has started moving the track. */
  onDragStart: () => void;
  /** The drag is over; move to `target`. */
  onRelease: (target: NavigationTarget) => void;
}

/**
 * Mouse swiping for the scroll track on react-native-web.
 *
 * A browser scrolls an overflow container by touch, wheel and trackpad, but
 * never by dragging inside it with a mouse — so on desktop a swipe did
 * nothing. This drives `scrollLeft` from the pointer while the button is held,
 * with CSS snapping switched off so it cannot fight the drag, then hands the
 * release to the carousel as a page move: a drag past a fifth of a page, or a
 * quick flick, turns the page in the direction of travel.
 *
 * Touch and pen are left to the browser, which already scrolls natively.
 *
 * @returns A ref callback to pass the scroller instance to.
 */
export function useWebMouseDrag({
  enabled,
  geometry,
  pageRef,
  wraps,
  rtl,
  onDragStart,
  onRelease,
}: UseWebMouseDragOptions): (instance: unknown) => void {
  const node = useRef<WebElement | null>(null);
  const optionsRef = useRef({ geometry, pageRef, wraps, rtl, onDragStart, onRelease });
  useEffect(() => {
    optionsRef.current = { geometry, pageRef, wraps, rtl, onDragStart, onRelease };
  });
  const detachRef = useRef<(() => void) | null>(null);

  const attach = useCallback(
    (element: WebElement | null) => {
      detachRef.current?.();
      detachRef.current = null;
      node.current = element;
      if (!element || !enabled) {
        return;
      }

      let pointerId: number | null = null;
      let dragging = false;
      let startX = 0;
      let startScroll = 0;
      let startPage = 0;
      let lastX = 0;
      let lastTime = 0;
      let velocity = 0;
      let suppressClick = false;
      let restoreTimer: ReturnType<typeof setTimeout> | undefined;

      const restoreSnap = () => {
        clearTimeout(restoreTimer);
        element.style.scrollSnapType = '';
        element.removeEventListener('scrollend', restoreSnap);
      };

      const onPointerDown = (event: WebPointerEvent) => {
        suppressClick = false;
        if (event.pointerType !== 'mouse' || event.button !== 0 || pointerId !== null) {
          return;
        }
        ({ pointerId } = event);
        dragging = false;
        startX = event.clientX;
        startScroll = element.scrollLeft;
        startPage = optionsRef.current.pageRef.current;
        lastX = event.clientX;
        lastTime = event.timeStamp;
        velocity = 0;
      };

      const onPointerMove = (event: WebPointerEvent) => {
        if (event.pointerId !== pointerId) {
          return;
        }
        const dx = event.clientX - startX;
        if (!dragging) {
          if (Math.abs(dx) < DRAG_START_PX) {
            return;
          }
          dragging = true;
          restoreSnap();
          // Snapping would yank the track back to a page on every frame.
          element.style.scrollSnapType = 'none';
          element.style.cursor = 'grabbing';
          element.style.userSelect = 'none';
          element.setPointerCapture?.(event.pointerId);
          optionsRef.current.onDragStart();
        }
        event.preventDefault();
        const elapsed = event.timeStamp - lastTime;
        if (elapsed > 0) {
          velocity = (event.clientX - lastX) / elapsed;
        }
        lastX = event.clientX;
        lastTime = event.timeStamp;
        // `scrollLeft` is physical in both directions, so dragging the content
        // left always reveals what sits to its right — RTL included.
        element.scrollLeft = startScroll - dx;
      };

      const finish = (event: WebPointerEvent) => {
        if (event.pointerId !== pointerId) {
          return;
        }
        pointerId = null;
        if (!dragging) {
          return;
        }
        dragging = false;
        suppressClick = true;
        element.style.cursor = '';
        element.style.userSelect = '';
        element.releasePointerCapture?.(event.pointerId);

        const { geometry: layout, wraps: loops, rtl: mirrored } = optionsRef.current;
        const dx = event.clientX - startX;
        // A pause before letting go is not a flick.
        const recentVelocity = event.timeStamp - lastTime > 100 ? 0 : velocity;
        const far = Math.abs(dx) > layout.pageStride * PAGE_TURN_FRACTION;
        const fast = Math.abs(recentVelocity) > FLICK_VELOCITY;
        let delta = 0;
        if (event.type === 'pointerup' && (far || fast)) {
          const towardsLeft = (fast ? recentVelocity : dx) < 0;
          // Pulling content left moves forward in LTR, backward in RTL.
          delta = towardsLeft !== Boolean(mirrored) ? 1 : -1;
        }
        const target =
          (delta !== 0 && stepTarget(startPage, delta, layout, loops)) ||
          goToTarget(startPage, layout);

        // Snapping comes back once the move lands on its snap point; turning it
        // on mid-animation makes the browser re-snap and cut the move short.
        element.addEventListener('scrollend', restoreSnap);
        restoreTimer = setTimeout(restoreSnap, SNAP_RESTORE_MS);
        optionsRef.current.onRelease(target);
      };

      // A drag that ends over a link or button inside a slide must not click it.
      const onClick = (event: WebEvent) => {
        if (suppressClick) {
          suppressClick = false;
          event.preventDefault();
          event.stopPropagation();
        }
      };
      // Dragging an image or a text selection would start the browser's own
      // drag-and-drop and cancel the pointer stream.
      const onNativeDragStart = (event: WebEvent) => {
        if (pointerId !== null) {
          event.preventDefault();
        }
      };

      element.addEventListener('pointerdown', onPointerDown);
      element.addEventListener('pointermove', onPointerMove);
      element.addEventListener('pointerup', finish);
      element.addEventListener('pointercancel', finish);
      element.addEventListener('click', onClick, true);
      element.addEventListener('dragstart', onNativeDragStart);

      detachRef.current = () => {
        restoreSnap();
        element.style.cursor = '';
        element.style.userSelect = '';
        element.removeEventListener('pointerdown', onPointerDown);
        element.removeEventListener('pointermove', onPointerMove);
        element.removeEventListener('pointerup', finish);
        element.removeEventListener('pointercancel', finish);
        element.removeEventListener('click', onClick, true);
        element.removeEventListener('dragstart', onNativeDragStart);
      };
    },
    [enabled],
  );

  useEffect(() => () => detachRef.current?.(), []);

  return useCallback(
    (instance: unknown) => {
      const scroller = instance as WebScrollerInstance | null;
      const scrollable = scroller?.getScrollableNode?.() ?? scroller;
      const element = isWebElement(scrollable) ? scrollable : null;
      if (element !== node.current || element === null) {
        attach(element);
      }
    },
    [attach],
  );
}
