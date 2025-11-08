import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines and merges class names safely for TailwindCSS.
 * Also includes your easing functions for animations.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 🎞 Animation helpers
export function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}
