// Tracks whether the first-load preloader has finished, so other animations can wait for it.
let done = false;
const listeners = new Set<() => void>();

export const isIntroDone = () => done;

export function onIntroDone(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function completeIntro() {
  if (done) return;
  done = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}
