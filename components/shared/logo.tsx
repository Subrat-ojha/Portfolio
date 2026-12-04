import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./logo.module.css";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

const PIXELS = [
  "11111",
  "10000",
  "10000",
  "11111",
  "00001",
  "00001",
  "11111",
];

const COLORS = [
  "var(--footer-earth-deep)",
  "var(--footer-earth-ocean)",
  "var(--footer-earth-light)",
  "var(--footer-earth-cloud)",
];

export function Logo({ size = 20, className, ...props }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", styles.logo, className)}
      {...props}
    >
      {PIXELS.flatMap((row, y) =>
        row.split("").map((cell, x) => {
          if (cell !== "1") return null;
          const shade =
            x === 0 ? 1 : y === 0 || y === 6 ? 2 : x === 4 ? 0 : 1;
          return (
            <rect
              key={`${x}-${y}`}
              x={10 + x * 4}
              y={6 + y * 4}
              width="4"
              height="4"
              fill={`rgb(${COLORS[shade]})`}
            />
          );
        }),
      )}
    </svg>
  );
}
