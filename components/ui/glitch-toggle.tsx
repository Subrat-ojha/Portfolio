"use client";

import { useId } from "react";

const BARS = Array.from({ length: 12 }, (_, index) => index);

export function GlitchToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className="inline-flex cursor-pointer select-none items-center gap-2.5"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative block h-9 w-[84px] overflow-hidden rounded-md border border-line bg-[#181a29] ring-offset-background transition-shadow peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
      >
        <span
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #181a29 0 2px, #202436 2px 4px)",
          }}
        />
        <span className="absolute left-1.5 top-1.5 flex flex-col gap-[2px]">
          {BARS.map((bar) => (
            <span
              key={bar}
              className={`block h-[2px] w-6 bg-gold transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                checked ? "translate-x-[48px]" : ""
              }`}
              style={{ transitionDelay: `${bar * 18}ms` }}
            />
          ))}
        </span>
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
    </label>
  );
}
