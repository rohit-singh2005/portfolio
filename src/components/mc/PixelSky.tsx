"use client";
import { useEffect, useRef } from "react";
import { hash } from "./pixel";

const CELL = 10; // px per "pixel" of the sky
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => (v + 0.5) / 16));

const THEMES = {
  dark: {
    stops: ["#2a0f3a", "#5a1a47", "#9a2a45", "#d63a3a", "#ef6a4a", "#ffa98a"],
    cloud: "rgba(255,170,150,0.30)", cloudShade: "rgba(224,96,122,0.30)",
    orb: ["#f6f0e0", "#d9d2bd", "#bfb8a3"], stars: true,
  },
  light: {
    stops: ["#58b2f4", "#7fc4f7", "#a9d8fa", "#d2eafc", "#fff0cd", "#ffd6a0"],
    cloud: "rgba(255,255,255,0.95)", cloudShade: "rgba(205,226,243,0.95)",
    orb: ["#fff3a8", "#ffd23f", "#f4a300"], stars: false,
  },
} as const;

const CLOUD = ["....XXXX....", "..XXXXXXXX..", ".XXXXXXXXXXX", "XXXXXXXXXXXXX"];

function paint(sky: HTMLCanvasElement, clouds: HTMLCanvasElement, w: number, h: number, dark: boolean) {
  const t = dark ? THEMES.dark : THEMES.light;
  const cols = Math.max(8, Math.ceil(w / CELL)), rows = Math.max(8, Math.ceil(h / CELL));

  // --- dithered vertical gradient ---
  sky.width = cols; sky.height = rows;
  const c = sky.getContext("2d")!;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const p = (y / (rows - 1)) * (t.stops.length - 1);
      const i = Math.min(t.stops.length - 2, Math.floor(p));
      c.fillStyle = p - i > BAYER[y % 4][x % 4] ? t.stops[i + 1] : t.stops[i];
      c.fillRect(x, y, 1, 1);
    }
  }
  // sun / moon: a chunky square with a lighter core
  const ox = Math.floor(cols * 0.78), oy = Math.floor(rows * 0.14), os = 6;
  for (let y = 0; y < os; y++) for (let x = 0; x < os; x++) {
    const edge = x === 0 || y === 0 || x === os - 1 || y === os - 1;
    c.fillStyle = edge ? t.orb[2] : x > 1 && y > 1 && x < os - 2 && y < os - 2 ? t.orb[0] : t.orb[1];
    c.fillRect(ox + x, oy + y, 1, 1);
  }
  // stars at night
  if (t.stars) {
    for (let k = 0; k < Math.floor(cols / 3); k++) {
      const x = Math.floor(hash(k * 3 + 1) * cols), y = Math.floor(hash(k * 7 + 2) * rows * 0.45);
      if (x >= ox - 1 && x <= ox + os && y >= oy - 1 && y <= oy + os) continue;
      c.fillStyle = hash(k + 9) > 0.7 ? "#ffffff" : "#ffd9c9";
      c.fillRect(x, y, 1, 1);
    }
  }

  // --- drifting pixel clouds (drawn twice so the loop is seamless) ---
  clouds.width = cols * 2; clouds.height = rows;
  const d = clouds.getContext("2d")!;
  for (let k = 0; k < 7; k++) {
    const s = hash(k * 5 + 11) > 0.55 ? 2 : 1;
    const cx = Math.floor(hash(k * 13 + 4) * (cols - CLOUD[0].length * s)), cy = Math.floor(rows * (0.06 + hash(k * 17 + 6) * 0.5));
    for (const off of [0, cols]) {
      CLOUD.forEach((row, ry) => [...row].forEach((ch, rx) => {
        if (ch !== "X") return;
        d.fillStyle = ry === CLOUD.length - 1 ? t.cloudShade : t.cloud;
        d.fillRect(off + cx + rx * s, cy + ry * s, s, s);
      }));
    }
  }
}

/** Hero background: dithered pixel gradient, pixel sun/moon and drifting pixel clouds. Follows light/dark mode. */
export default function PixelSky() {
  const wrap = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const clouds = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const draw = () => {
      if (!wrap.current || !sky.current || !clouds.current) return;
      const { width, height } = wrap.current.getBoundingClientRect();
      paint(sky.current, clouds.current, width, height, document.documentElement.classList.contains("dark"));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(wrap.current!);
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { ro.disconnect(); mo.disconnect(); };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0 overflow-hidden" aria-hidden>
      <canvas ref={sky} className="absolute inset-0 h-full w-full" style={{ imageRendering: "pixelated" }} />
      <canvas ref={clouds} className="cloud-drift absolute left-0 top-0 h-full" style={{ width: "200%", imageRendering: "pixelated" }} />
    </div>
  );
}
