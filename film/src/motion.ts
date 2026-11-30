import {Easing, interpolate} from "remotion";

export function ease(time: number, start: number, end: number, from = 0, to = 1) {
  return interpolate(time, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.22, 1),
  });
}

export function focusShot(time: number, start: number, release: number) {
  return ease(time, start, start + 0.85) * (1 - ease(time, release, release + 0.95));
}
