"use client";

import { useRef, useState } from "react";

import { Container } from "@/components/layout/Container";
import { ChapterList } from "@/components/shared/video/ChapterList";
import { VideoPlayer } from "@/components/shared/video/VideoPlayer";
import type { EpisodePlayerProps } from "@/features/notes/types";
import { activeChapterKey } from "@/lib/utils/playerUtils";
import type { VideoPlayerHandle } from "@/types/video";

/**
 * The episode's player and its chapters, which need to talk to each other:
 * a chapter seeks the player, and the player's time marks the current
 * chapter. Only this part runs in the browser; the guest column and the
 * notes arrive already rendered from the server, as `aside` and `children`.
 */
export function EpisodePlayer({
  source,
  poster,
  title,
  chapters,
  aside,
  children,
}: EpisodePlayerProps) {
  const playerRef = useRef<VideoPlayerHandle>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <>
      <Container>
        <VideoPlayer
          ref={playerRef}
          source={source}
          poster={poster}
          title={title}
          preload
          onTimeChange={(seconds) => setActiveKey(activeChapterKey(chapters, seconds))}
        />
      </Container>
      <Container className="grid gap-8 py-30 md:grid-cols-[520fr_728fr] md:gap-16">
        <div>{aside}</div>
        <div className="flex flex-col gap-16">
          <ChapterList
            chapters={chapters}
            activeKey={activeKey}
            onSelect={(seconds) => playerRef.current?.seekTo(seconds)}
          />
          {children}
        </div>
      </Container>
    </>
  );
}
