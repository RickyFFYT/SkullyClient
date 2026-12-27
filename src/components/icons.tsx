import type { CSSProperties } from "react";
import { withBase } from "@/lib/paths";

export const STAR_POINTS =
  "89,0 37.87906083296276,15.690020726968681 69.19657490344365,59.275767123929086 15.690020726968683,37.87906083296276 5.449678256205722e-15,89 -15.69002072696868,37.87906083296276 -62.932503525602726,62.93250352560273 -37.87906083296276,15.690020726968685 -89,1.0899356512411444e-14 -37.87906083296276,-15.690020726968676 -62.93250352560274,-62.932503525602726 -15.690020726968704,-37.87906083296275 -1.6349034768617164e-14,-89 15.69002072696869,-37.87906083296275 62.93250352560271,-62.93250352560274 37.87906083296275,-15.690020726968706";

/** CSS mask that draws the Malice 8-point star in the current text colour. */
export const markMaskStyle: CSSProperties = {
  WebkitMaskImage: `url(${withBase("/brand/malice-mark-solid.svg")})`,
  maskImage: `url(${withBase("/brand/malice-mark-solid.svg")})`,
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

export function MarkGlyph({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-110 -110 220 220" fill="currentColor" className={className}>
      <polygon points={STAR_POINTS} />
    </svg>
  );
}
