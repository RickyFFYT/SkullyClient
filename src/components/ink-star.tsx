"use client";

import { useEffect, useRef } from "react";
import { withBase } from "@/lib/paths";
import { STAR_POINTS } from "@/components/icons";

const BASE = STAR_POINTS.split(" ").map(
  (pair) => pair.split(",").map(Number) as [number, number],
);

/**
 * Ink Lab path box: the Malice 8-point star with node handles.
 * Moving the pointer over the artwork nudges one outer point and the cursor.
 */
export function InkStar({ sticker }: { sticker: string }) {
  const eyeRef = useRef<HTMLDivElement>(null);
  const polyRef = useRef<SVGPolygonElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const cursorRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const eye = eyeRef.current;
    const poly = polyRef.current;
    const group = groupRef.current;
    const cursor = cursorRef.current;
    if (!eye || !poly || !group || !cursor) return;

    const nodes = Array.from(group.children) as SVGRectElement[];
    let dx = 0;
    let dy = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let scheduled = false;
    let alive = true;

    const draw = () => {
      scheduled = false;
      x += (dx - x) * 0.17;
      y += (dy - y) * 0.17;
      const points: string[] = [];
      for (let i = 0; i < BASE.length; i++) {
        const px = BASE[i][0] + (i === 2 ? x : 0);
        const py = BASE[i][1] + (i === 2 ? y : 0);
        nodes[i]?.setAttribute("transform", `translate(${px - 3} ${py - 3})`);
        points.push(`${px},${py}`);
      }
      poly.setAttribute("points", points.join(" "));
      cursor.style.transform = `translate(${x * 1.4}%,${y * 1.1}%)`;
      if (alive && (Math.abs(dx - x) > 0.02 || Math.abs(dy - y) > 0.02)) schedule();
    };

    const schedule = () => {
      if (!scheduled && alive) {
        scheduled = true;
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = eye.getBoundingClientRect();
      dx = ((event.clientX - rect.left) / rect.width - 0.5) * 24;
      dy = ((event.clientY - rect.top) / rect.height - 0.5) * 24;
      schedule();
    };
    const onLeave = () => {
      dx = 0;
      dy = 0;
      schedule();
    };

    eye.addEventListener("pointermove", onMove);
    eye.addEventListener("pointerleave", onLeave);
    eye.addEventListener("pointercancel", onLeave);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      eye.removeEventListener("pointermove", onMove);
      eye.removeEventListener("pointerleave", onLeave);
      eye.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <div
      className="eye"
      ref={eyeRef}
      style={{ backgroundImage: `url(${withBase("/images/ink-eye.webp")})` }}
    >
      <div className="pathbox">
        <div>● ● ●　 Vector Path</div>
        <b aria-hidden="true">
          ➤
          <br />
          ✎
          <br />
          Ｔ
          <br />
          □
          <br />○
        </b>
        <svg viewBox="-110 -110 220 220" aria-label="Malice eight-point star">
          <polygon
            ref={polyRef}
            fill="#050507"
            stroke="#f5eddd"
            strokeWidth="2"
            strokeLinejoin="miter"
            points={STAR_POINTS}
          />
          <g ref={groupRef}>
            {BASE.map(([px, py], index) => (
              <rect
                key={index}
                width="6"
                height="6"
                fill="#fff"
                stroke="#111"
                transform={`translate(${px - 3} ${py - 3})`}
              />
            ))}
          </g>
        </svg>
        <svg className="cutout" viewBox="0 0 100 120" aria-hidden="true" ref={cursorRef}>
          <path
            d="M3 3L94 54 54 60 83 102 62 116 34 71 6 99Z"
            fill="#f8efde"
            stroke="#111"
            strokeWidth="3"
          />
        </svg>
      </div>
      <em>{sticker}</em>
    </div>
  );
}
