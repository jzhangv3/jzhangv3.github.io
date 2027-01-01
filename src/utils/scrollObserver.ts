type IntersectionCallback = (entry: IntersectionObserverEntry) => void;

const observerPools = new Map<
  string,
  WeakMap<object, { observer: IntersectionObserver; targets: WeakMap<Element, Set<IntersectionCallback>> }>
>();

const VIEWPORT_KEY = {};

/**
 * Resolves the scrollable <main> ancestor, or null when the viewport is the scroll root.
 */
export function getScrollRoot(element: Element): Element | null {
  const main = element.closest('main');
  if (!main) return null;

  const { overflowY } = getComputedStyle(main);
  return (overflowY === 'auto' || overflowY === 'scroll') && main.scrollHeight > main.clientHeight ? main : null;
}

/**
 * Observes an element using a pooled IntersectionObserver keyed by root and options.
 * Returns a cleanup function to unobserve the target.
 */
export function observeIntersection(
  target: Element,
  callback: IntersectionCallback,
  options: Omit<IntersectionObserverInit, 'root'> & { root?: Element | null } = {}
): () => void {
  const root = options.root !== undefined ? options.root : getScrollRoot(target);
  const rootKey = root ?? VIEWPORT_KEY;
  const optionsKey = `${options.rootMargin ?? '0px'}|${Array.isArray(options.threshold) ? options.threshold.join(',') : (options.threshold ?? 0)}`;

  let poolByRoot = observerPools.get(optionsKey);
  if (!poolByRoot) {
    poolByRoot = new WeakMap();
    observerPools.set(optionsKey, poolByRoot);
  }

  let entryRecord = poolByRoot.get(rootKey);
  if (!entryRecord) {
    const targets = new WeakMap<Element, Set<IntersectionCallback>>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const callbacks = targets.get(entry.target);
          if (callbacks) {
            for (const cb of callbacks) cb(entry);
          }
        }
      },
      { ...options, root }
    );
    entryRecord = { observer, targets };
    poolByRoot.set(rootKey, entryRecord);
  }

  let callbacks = entryRecord.targets.get(target);
  if (!callbacks) {
    callbacks = new Set();
    entryRecord.targets.set(target, callbacks);
    entryRecord.observer.observe(target);
  }
  callbacks.add(callback);

  return () => {
    const currentCallbacks = entryRecord!.targets.get(target);
    if (!currentCallbacks) return;

    currentCallbacks.delete(callback);
    if (currentCallbacks.size === 0) {
      entryRecord!.targets.delete(target);
      entryRecord!.observer.unobserve(target);
    }
  };
}
