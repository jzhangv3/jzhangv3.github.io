export interface CursorPoint {
  x: number;
  y: number;
  target: Node | null;
  source: 'mouse' | 'touch';
}

export interface CursorModifier {
  onMove?: (event: CursorPoint) => void;
  onDown?: (event: CursorPoint) => void;
  onScroll?: (x: number, y: number, target: Node | null) => void;
  onLeave?: () => void;
}

const modifiers = new Set<CursorModifier>();
let lastX = -1;
let lastY = -1;
let lastSource: 'mouse' | 'touch' = 'mouse';
let scrollRaf = 0;
let listenersAttached = false;

function broadcast(hook: 'onMove' | 'onDown', target: Node | null) {
  const event: CursorPoint = { x: lastX, y: lastY, target, source: lastSource };
  for (const mod of modifiers) {
    mod[hook]?.(event);
  }
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return;
  lastX = e.clientX;
  lastY = e.clientY;
  lastSource = 'mouse';
  broadcast('onMove', e.target as Node | null);
}

function onPointerDown(e: PointerEvent) {
  lastX = e.clientX;
  lastY = e.clientY;
  lastSource = e.pointerType === 'mouse' ? 'mouse' : 'touch';
  broadcast('onDown', e.target as Node | null);
}

function onTouchMove(e: TouchEvent) {
  const touch = e.touches.item(0);
  if (!touch) return;
  lastX = touch.clientX;
  lastY = touch.clientY;
  lastSource = 'touch';
  broadcast('onMove', e.target as Node | null);
}

function onScroll() {
  if (scrollRaf !== 0 || lastX < 0 || lastSource !== 'mouse') return;

  let hasScrollListener = false;
  for (const mod of modifiers) {
    if (mod.onScroll) {
      hasScrollListener = true;
      break;
    }
  }
  if (!hasScrollListener) return;

  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0;
    const hit = document.elementFromPoint(lastX, lastY);
    for (const mod of modifiers) {
      mod.onScroll?.(lastX, lastY, hit);
    }
  });
}

function onLeave() {
  lastX = -1;
  lastY = -1;
  for (const mod of modifiers) {
    mod.onLeave?.();
  }
}

function toggleListeners(attach: boolean) {
  if (listenersAttached === attach) return;
  listenersAttached = attach;

  const method = attach ? 'addEventListener' : 'removeEventListener';
  window[method]('pointermove', onPointerMove as EventListener, { passive: true });
  window[method]('pointerdown', onPointerDown as EventListener, { passive: true });
  document[method]('touchmove', onTouchMove as EventListener, { passive: true });
  window[method]('scroll', onScroll, { passive: true, capture: true });
  document[method]('mouseleave', onLeave);

  if (!attach && scrollRaf !== 0) {
    cancelAnimationFrame(scrollRaf);
    scrollRaf = 0;
  }
}

export function registerCursorModifier(modifier: CursorModifier) {
  modifiers.add(modifier);
  toggleListeners(true);

  return () => {
    modifiers.delete(modifier);
    if (modifiers.size === 0) toggleListeners(false);
  };
}
