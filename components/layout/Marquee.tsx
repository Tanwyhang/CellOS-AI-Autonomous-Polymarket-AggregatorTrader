"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  vertical?: boolean;
  repeat?: number;
  speed?: number;
  fade?: boolean;
  fadeWidth?: string; // e.g., "5%" or "50px"
  gap?: string; // e.g., "1rem" or "20px"
}

export default function MarqueeComponent({
  className,
  reverse,
  pauseOnHover = true,
  children,
  vertical = false,
  repeat = 3,
  speed = 40,
  fade = false,
  fadeWidth = "10%", // Default faint fade
  gap = "1rem",
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden p-2 [--gap:var(--marquee-gap)]",
        {
          "[mask-image:linear-gradient(to_right,transparent,black_var(--fade-width),black_calc(100%-var(--fade-width)),transparent)]":
            fade,
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className
      )}
      style={
        {
          "--marquee-gap": gap,
          "--fade-width": fadeWidth,
        } as React.CSSProperties
      }
      {...props}
    >
      <Marquee
        direction={vertical ? "up" : "left"}
        speed={speed}
        pauseOnHover={pauseOnHover}
        className={cn("flex flex-1 items-center gap-[--gap]")}
        autoFill
      >
        {children}
      </Marquee>
    </div>
  );
}
