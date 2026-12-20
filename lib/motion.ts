export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_OUT_CSS = "cubic-bezier(0.23, 1, 0.32, 1)";
export const EASE_IN_OUT_CSS = "cubic-bezier(0.77, 0, 0.175, 1)";

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 320,
  damping: 28,
  mass: 0.7,
} as const;

export const BEAT = {
  micro: 0.16,
  surface: 0.24,
  editorial: 0.52,
  signature: 0.76,
  counter: 0.9,
} as const;

export const DURATION = {
  popover: BEAT.micro,
  dropdown: 0.2,
  modal: BEAT.surface,
  reveal: BEAT.editorial,
  theme: 0.45,
} as const;

export const DURATION_MS = {
  modal: 240,
  theme: 450,
} as const;

export const STAGGER = {
  pill: 0.025,
  normal: 0.06,
  editorial: 0.09,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const revealTransform = (x = 0, y = 0, scale = 1) =>
  scale === 1
    ? `translate3d(${x}px, ${y}px, 0)`
    : `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
