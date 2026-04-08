"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

interface CourseVideoPlayerProps {
  /** Bunny.net embed URL (HLS iframe). If null, shows a preview poster instead. */
  videoUrl?: string | null;
  /** Poster image shown before the video loads */
  poster?: string;
  /** Thumbnail cover shown when videoUrl is null (locked content) */
  thumbnail?: string;
}

export function CourseVideoPlayer({
  videoUrl,
  poster,
  thumbnail,
}: CourseVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const coverImage =
    thumbnail ||
    poster ||
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop";

  // If we have a real videoUrl and the user clicked play → show the iframe
  if (videoUrl && isPlaying) {
    return (
      <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl">
        <iframe
          src={videoUrl}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          title="Course Video"
        />
      </div>
    );
  }

  // Poster / Locked state — show thumbnail with play button
  return (
    <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden group shadow-2xl">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${coverImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          {videoUrl ? (
            // Clickable play button — video available
            <button
              onClick={() => setIsPlaying(true)}
              className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-(--primary) transition-all duration-300 hover:scale-110 group/btn"
              aria-label="Play video"
            >
              <Play className="w-10 h-10 text-white fill-white ml-2 transition-transform group-hover/btn:scale-110" />
            </button>
          ) : (
            // Locked — no video URL
            <div className="flex flex-col items-center gap-3 text-white/80">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30">
                <Play className="w-10 h-10 text-white/50 fill-white/50 ml-2" />
              </div>
              <span className="text-sm font-bold tracking-wide uppercase opacity-70">
                Enroll to watch
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
