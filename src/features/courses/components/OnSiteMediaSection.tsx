"use client";

import React from "react";
import { cn } from "@/core/lib/utils";

interface OnSiteMediaSectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
  darkTitle?: boolean;
}

export function OnSiteMediaSection({
  title,
  description,
  children,
  className,
  darkTitle = false,
}: OnSiteMediaSectionProps) {
  return (
    <section className={cn("py-20", className)}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <h2
            className={cn(
              "text-3xl md:text-5xl font-black",
              darkTitle ? "text-(--text-d1)" : "text-(--text-d1)",
            )}
          >
            {title}
          </h2>
          <p className="text-lg text-(--text-muted) font-medium">
            {description}
          </p>
        </div>

        <div className="w-full max-w-6xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl border border-(--border)">
          {children}
        </div>
      </div>
    </section>
  );
}
