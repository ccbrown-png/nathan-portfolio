"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  className?: string;
};

/**
 * Autoplaying, muted, looping hero video with a pause control.
 * Visitors who prefer reduced motion get the poster frame and a play button instead.
 */
export function HeroVideo({ src, poster, label, width, height, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        className={className}
        src={src}
        poster={poster}
        width={width}
        height={height}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-0 right-0 bg-signal px-3 py-1.5 font-display text-sm font-medium text-ink transition-colors duration-100 hover:bg-night-ink focus-visible:outline-signal"
      >
        {playing ? "Pause video" : "Play video"}
      </button>
    </div>
  );
}
