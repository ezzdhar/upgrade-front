"use client";

import React, { useState } from "react";
import {
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  Settings,
  Maximize,
} from "lucide-react";

interface CourseVideoPlayerProps {
  poster?: string;
  videoUrl?: string;
}

export function CourseVideoPlayer({ poster }: CourseVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden group shadow-2xl">
      {/* Placeholder / Poster Image */}
      {!isPlaying && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${poster || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop"})`,
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(true)}
              className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-(--primary) transition-all duration-300 hover:scale-110 group/btn"
            >
              <Play className="w-10 h-10 text-white fill-white ml-2 transition-transform group-hover/btn:scale-110" />
            </button>
          </div>
        </div>
      )}

      {/* Video Mock Controls (since we don't have a real video source yet) */}
      <div className="absolute bottom-0 inset-x-0 p-6 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Progress Bar */}
        <div className="relative w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-1/3 bg-(--primary)" />
          <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-(--primary) shadow-md" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="text-white hover:text-(--primary) transition-colors">
              <Play className="w-6 h-6 fill-current" />
            </button>
            <button className="text-white hover:text-(--primary) transition-colors">
              <RotateCcw className="w-6 h-6" />
            </button>
            <button className="text-white hover:text-(--primary) transition-colors">
              <RotateCw className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3">
              <Volume2 className="w-6 h-6 text-white" />
              <div className="w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-white" />
              </div>
            </div>
            <span className="text-white font-medium text-sm">
              12:00 / 59:00
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 px-2 py-0.5 border border-white/40 rounded text-[10px] font-bold text-white uppercase tracking-tighter">
              HD
            </div>
            <button className="text-white hover:text-(--primary) transition-colors">
              <Settings className="w-6 h-6" />
            </button>
            <button className="text-white hover:text-(--primary) transition-colors">
              <Maximize className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
