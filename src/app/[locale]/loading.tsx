"use client";

import React from "react";

export default function Loading() {
  return (
    <main className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF9F6]">
      <div className="relative flex flex-col items-center gap-6 motion-safe:animate-pulse">
        <img
          src="/logo.svg"
          alt="Upgrade Logo"
          className="w-48 md:w-60 h-auto"
        />
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-(--primary) animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--primary) animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--primary) animate-bounce"></span>
        </div>
      </div>
    </main>
  );
}
