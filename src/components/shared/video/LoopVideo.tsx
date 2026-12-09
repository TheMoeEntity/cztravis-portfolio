"use client";

import { useEffect, useRef, useState } from "react";

import { MediaFrame } from "@/components/ui/MediaFrame";
import { LOOP_VISIBLE_THRESHOLD } from "@/constants/video";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { LoopVideoProps } from "@/types/video";

/**
 * A short muted loop over its still frame (motion breakdowns).
 *
 * - Plays only while at least half of it is on screen, and pauses when it
 *   leaves: a page of loops never decodes video nobody is looking at.
 * - preload="none": nothing downloads until it first scrolls into view.
 * - muted + playsInline: the two conditions browsers (iOS included) set for
 *   video to play without a click.
 * - With "reduce motion" switched on, the video isn't rendered at all and
 *   the still frame stays. (Without a still frame it shows the clip's first
 *   frame, paused.)
 */
export function LoopVideo({ url, mimeType, poster, label }: LoopVideoProps) {
  const reducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const showStillOnly = reducedMotion && Boolean(poster);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: LOOP_VISIBLE_THRESHOLD },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative">
        <MediaFrame
          image={poster}
          ratio="1:1"
          sizes="(min-width: 1440px) 421px, (min-width: 768px) 30vw, 100vw"
        />
        {!showStillOnly && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload={reducedMotion ? "metadata" : "none"}
            aria-hidden="true"
            onPlaying={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
              isPlaying || reducedMotion ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={url} type={mimeType ?? undefined} />
          </video>
        )}
      </div>
      <figcaption className="text-label text-ink-muted uppercase">{label}</figcaption>
    </figure>
  );
}
