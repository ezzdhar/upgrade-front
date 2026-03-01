"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface BlogCardProps {
  id: string | number;
  title: string;
  excerpt: string;
  date: string;
  thumbnail: string;
  className?: string;
}

export function BlogCard({
  id,
  title,
  excerpt,
  date,
  thumbnail,
  className,
}: BlogCardProps) {
  const { t } = useTranslation("blogs");

  return (
    <Link
      href={`/blogs/${id}`}
      className={cn(
        "group flex flex-col bg-white rounded-[32px] border border-(--border) overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
        className,
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 flex flex-col gap-4">
        <span className="text-sm font-bold text-(--text-muted)">{date}</span>
        <h3 className="text-xl md:text-2xl font-black text-(--text-d1) leading-tight line-clamp-2 min-h-[3.5rem] group-hover:text-(--primary) transition-colors">
          {title}
        </h3>
        <p className="text-base text-(--text-d3) line-clamp-3 leading-relaxed opacity-80">
          {excerpt}
        </p>
      </div>
    </Link>
  );
}
