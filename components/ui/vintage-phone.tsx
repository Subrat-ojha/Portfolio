import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./vintage-phone.module.css";

export interface VintagePhoneProps
  extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Rendered width and height in pixels. Defaults to 56. */
  size?: number | string;
  /** Play the gentle ring every few seconds. Defaults to true. */
  animated?: boolean;
  /** Play a ring now. Useful for a button or row hover state. */
  ringing?: boolean;
  /** Accessible name. Omit for a purely decorative illustration. */
  title?: string;
}

/**
 * A little rotary phone with a coral cord and a heart charm.
 *
 * Drop it beside a phone number, or wrap the number in a link with
 * `data-phone-hover` to make the phone ring when the row is hovered.
 */
export function VintagePhone({
  size = 56,
  animated = true,
  ringing = false,
  title,
  className,
  ...props
}: VintagePhoneProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 96"
      width={size}
      height={size}
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn(
        styles.root,
        animated && styles.animated,
        ringing && styles.ringing,
        className,
      )}
      {...props}
    >
      {title ? <title>{title}</title> : null}

      <ellipse
        cx="61"
        cy="86"
        rx="25"
        ry="3.2"
        fill="var(--phone-ink)"
        opacity=".14"
      />

      {/* Cord and heart charm */}
      <path
        d="M37.5 71.5C33 75 30 70.5 26 73C23 74.9 22 76.5 20.3 78.8"
        stroke="var(--phone-coral)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M20 89.5C17.5 86.8 12.5 84.5 12.5 80.2C12.5 77.4 15.7 75.8 18 77.6C18.8 78.2 19.5 79 20 79.8C20.5 79 21.2 78.2 22 77.6C24.3 75.8 27.5 77.4 27.5 80.2C27.5 84.5 22.5 86.8 20 89.5Z"
        fill="var(--phone-coral)"
        stroke="var(--phone-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle
        cx="20.3"
        cy="78.4"
        r="1.6"
        fill="var(--phone-gold)"
        stroke="var(--phone-ink)"
        strokeWidth="1.2"
      />

      <g className={styles.ringer}>
        {/* Cradle */}
        <path
          d="M32 45.5h7v10h-7zM82 45.5h7v10h-7z"
          fill="var(--phone-body-deep)"
          stroke="var(--phone-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Base */}
        <path
          d="M35.5 78h49.2c2.5 0 4.4 2.1 4 4.6l-.2 1.3c-.3 1.9-1.8 3.1-3.7 3.1H39.2c-1.9 0-3.4-1.2-3.7-3.1l-.2-1.3c-.4-2.5 1.5-4.6 4-4.6Z"
          fill="var(--phone-body-deep)"
          stroke="var(--phone-ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Body */}
        <path
          d="M40.5 52.5c0-2.4 2.1-4.3 4.6-4.3h29.8c2.5 0 4.6 1.9 4.6 4.3l3.9 22c.5 3-1.8 5.5-4.8 5.5H41.4c-3 0-5.3-2.5-4.8-5.5Z"
          fill="var(--phone-body)"
          stroke="var(--phone-ink)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M45.5 54.6c.2-1.6 1.6-2.7 3.2-2.7h23.6c1.6 0 3 1.1 3.2 2.7"
          stroke="#f8fcf5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".6"
        />
        <path
          d="M43.2 76.8c10.8 1.2 22.9 1.2 34.6 0"
          stroke="var(--phone-ink)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity=".18"
        />

        {/* Rotary dial */}
        <circle
          cx="60.5"
          cy="64.5"
          r="12.6"
          fill="var(--phone-cream)"
          stroke="var(--phone-ink)"
          strokeWidth="2.5"
        />
        <circle cx="60.5" cy="64.5" r="10.4" fill="#f9eedb" />
        <circle
          cx="60.5"
          cy="64.5"
          r="10.4"
          stroke="var(--phone-ink)"
          strokeWidth=".9"
          opacity=".16"
        />
        <path
          d="M52.8 57.4a10.6 10.6 0 0 1 5.2-2.8"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".95"
        />
        <g fill="var(--phone-ink)" opacity=".52">
          <circle cx="60.5" cy="57" r="1.45" />
          <circle cx="65.6" cy="58.3" r="1.45" />
          <circle cx="69.1" cy="62" r="1.45" />
          <circle cx="70.1" cy="66.6" r="1.45" />
          <circle cx="68.1" cy="71" r="1.45" />
          <circle cx="64.3" cy="73.5" r="1.45" />
          <circle cx="59.6" cy="73.8" r="1.45" />
          <circle cx="55.5" cy="71.5" r="1.45" />
          <circle cx="53" cy="67.3" r="1.45" />
          <circle cx="53.6" cy="61.3" r="1.45" />
        </g>
        <circle
          cx="60.5"
          cy="64.5"
          r="4.1"
          fill="var(--phone-gold)"
          stroke="var(--phone-ink)"
          strokeWidth="1.3"
        />
        <path
          d="M60.5 66.6c-1-1.1-2.5-1.6-2.5-2.9a1.5 1.5 0 0 1 2.5-.9 1.5 1.5 0 0 1 2.5.9c0 1.3-1.5 1.8-2.5 2.9Z"
          fill="var(--phone-coral)"
        />

        {/* Handset */}
        <path
          d="M34 31.5c5.2 0 8.3 2.7 9.2 5.5h34.6c.9-2.8 4-5.5 9.2-5.5 5 0 8.5 4 7.5 9.5-.7 4.5-4 7.5-8.5 7.5-4.8 0-7.9-3.2-8.8-6.5H43.8c-.9 3.3-4 6.5-8.8 6.5-4.5 0-7.8-3-8.5-7.5-1-5.5 2.5-9.5 7.5-9.5Z"
          fill="var(--phone-handset)"
          stroke="var(--phone-ink)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M37 33.7c3.6.2 6 2.2 6.9 4.6"
          stroke="#f8fcf5"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".7"
        />
        <circle
          cx="33.2"
          cy="40.3"
          r="4"
          fill="var(--phone-body-deep)"
          stroke="var(--phone-ink)"
          strokeWidth="1.6"
        />
        <circle
          cx="86.8"
          cy="40.3"
          r="4"
          fill="var(--phone-body-deep)"
          stroke="var(--phone-ink)"
          strokeWidth="1.6"
        />
        <circle cx="31.9" cy="39" r="1.15" fill="#f8fcf5" opacity=".85" />
        <circle cx="85.5" cy="39" r="1.15" fill="#f8fcf5" opacity=".85" />

        {/* Ring waves */}
        <path
          className={styles.wave}
          d="M89.5 24.8c3 3.6 3 8.9 0 12.5"
          stroke="var(--phone-gold)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className={styles.wave}
          d="M92.8 20.8c4.7 5.7 4.7 13.8 0 19.5"
          stroke="var(--phone-gold)"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity=".6"
        />

        {/* Twinkle */}
        <path
          className={styles.sparkle}
          d="M18.5 29.5l1.1 2.6 2.6 1.1-2.6 1.1-1.1 2.6-1.1-2.6-2.6-1.1 2.6-1.1Z"
          fill="var(--phone-gold)"
        />
      </g>
    </svg>
  );
}
