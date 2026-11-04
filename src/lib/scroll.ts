import type Lenis from "lenis";

// Shared handle to the smooth-scroll instance so overlays (e.g. the mobile menu) can freeze the page.
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export function lockScroll() {
  document.documentElement.classList.add("scroll-locked");
  lenis?.stop();
}

export function unlockScroll() {
  document.documentElement.classList.remove("scroll-locked");
  lenis?.start();
}
