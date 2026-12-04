"use client";

import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";

const CHARS =
  '.,·-─~+:;=*π""┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*';
const DURATION = 600;
const SPREAD = 0.3;
const WAVE_THRESHOLD = 3;
const CHAR_MULT = 3;
const ANIM_STEP = 40;
const WAVE_BUFFER = 5;

type Wave = { startPos: number; startTime: number };

export function GlitchText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const visualRef = useRef<HTMLSpanElement>(null);
  const wavesRef = useRef<Wave[]>([]);
  const frameRef = useRef<number | null>(null);
  const widthRef = useRef<number | null>(null);
  const lastWaveRef = useRef(0);

  const stop = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    wavesRef.current = [];
    if (visualRef.current) visualRef.current.textContent = text;
    if (rootRef.current && widthRef.current !== null) {
      rootRef.current.style.width = "";
      widthRef.current = null;
    }
  }, [text]);

  useEffect(() => {
    stop();
    return stop;
  }, [stop]);

  const animate = useCallback(() => {
    const node = visualRef.current;
    if (!node) return;
    const now = Date.now();
    wavesRef.current = wavesRef.current.filter(
      (wave) => now - wave.startTime < DURATION,
    );

    if (wavesRef.current.length === 0) {
      stop();
      return;
    }

    const chars = text.split("");
    node.textContent = chars
      .map((char, index) => {
        if (char === " ") return " ";
        let result = char;
        for (const wave of wavesRef.current) {
          const progress = Math.min((now - wave.startTime) / DURATION, 1);
          const distance = Math.abs(index - wave.startPos);
          const maxDistance = Math.max(
            wave.startPos,
            chars.length - wave.startPos - 1,
          );
          const radius =
            (progress * (maxDistance + WAVE_BUFFER)) / SPREAD;
          const intensity = Math.max(0, radius - distance);
          if (intensity > 0 && intensity <= WAVE_THRESHOLD) {
            const charIndex =
              (distance * CHAR_MULT + Math.floor((now - wave.startTime) / ANIM_STEP)) %
              CHARS.length;
            result = CHARS[charIndex];
          }
        }
        return result;
      })
      .join("");

    frameRef.current = requestAnimationFrame(animate);
  }, [stop, text]);

  const startWave = useCallback(
    (clientX?: number) => {
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      if (widthRef.current === null) {
        widthRef.current = rect.width;
        root.style.width = `${rect.width}px`;
      }
      const x =
        clientX === undefined ? rect.width / 2 : clientX - rect.left;
      const length = text.length;
      const position = Math.max(
        0,
        Math.min(Math.round((x / rect.width) * length), length - 1),
      );
      wavesRef.current.push({ startPos: position, startTime: Date.now() });
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(animate);
      }
    },
    [animate, text.length],
  );

  const onPointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const now = Date.now();
    if (now - lastWaveRef.current > 120) {
      lastWaveRef.current = now;
      startWave(event.clientX);
    }
  };

  return (
    <span
      ref={rootRef}
      className={className}
      aria-label={text}
      onPointerEnter={(event) => {
        lastWaveRef.current = Date.now();
        startWave(event.clientX);
      }}
      onPointerMove={onPointerMove}
      onFocus={() => startWave()}
      onBlur={stop}
    >
      <span ref={visualRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
