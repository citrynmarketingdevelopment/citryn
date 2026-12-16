// Seconds for Motion; mirrored by the CSS duration tokens in globals.css.
export const motionTokens = {
  press: 0.12,
  hover: 0.2,
  change: 0.26,
  rest: 0.32,
  entrance: 0.42,
  stagger: 0.06,
  ease: [0.22, 1, 0.36, 1] as const,
};
