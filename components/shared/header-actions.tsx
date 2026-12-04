"use client";

import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { bannerClientConfig } from "@/config/site-client";
import { navigationConfig } from "@/config/navigation";
import { Moon, Sun } from "@/components/shared/site-icons";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import styles from "./site-header.module.css";

export function HeaderActions() {
  const { setTheme, resolvedTheme } = useTheme();
  const themeAudioRef = useRef<HTMLAudioElement>(null);

  const playThemeAudio = () => {
    if (themeAudioRef.current) {
      themeAudioRef.current.currentTime = 0;
      themeAudioRef.current.play().catch(() => {});
    }
  };

  const toggleTheme = useCallback(() => {
    playThemeAudio();
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [resolvedTheme, setTheme]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      if (
        e.key.toLowerCase() === bannerClientConfig.themeShortcut.toLowerCase()
      ) {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [toggleTheme]);

  useEffect(() => {
    const themeAudio = themeAudioRef.current;
    return () => {
      themeAudio?.pause();
    };
  }, []);

  return (
    <>
      <div
        className={`${styles.headerReveal} no-js-visible pointer-events-auto flex shrink-0 items-center`}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href={bannerClientConfig.openSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={navigationConfig.githubLabel}
              className={`group ${styles.githubLink} outline-none`}
            >
              <span className={styles.githubFace}>
                <FaGithub className="size-[16.2px]" />
              </span>
            </Link>
          </TooltipTrigger>
          <TooltipContent>
            <p>{bannerClientConfig.openSourceTooltip}</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={bannerClientConfig.themeToggleLabel}
              className={`${styles.utility} cursor-pointer`}
              onClick={toggleTheme}
            >
              <span className={styles.utilityFace}>
                <Sun className="size-[14.4px] rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0 motion-reduce:transition-none" />
                <Moon className="absolute size-[14.4px] rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100 motion-reduce:transition-none" />
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>
              {bannerClientConfig.themeTooltip}{" "}
              <Kbd>{bannerClientConfig.themeShortcut}</Kbd>
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <audio
        ref={themeAudioRef}
        src={bannerClientConfig.switchAudioSrc}
        preload="none"
      />
    </>
  );
}
