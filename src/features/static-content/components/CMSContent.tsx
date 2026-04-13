"use client";

import React from "react";
import { useStaticContent } from "../hooks/useContent";
import { StaticContent } from "../models/content.schema";
import DOMPurify from "isomorphic-dompurify";

interface CMSContentProps {
  field: keyof StaticContent;
  className?: string;
}

export function CMSContent({ field, className = "" }: CMSContentProps) {
  const { data: content, isLoading } = useStaticContent([field]);
  const htmlContent = content?.[field] || "";

  if (isLoading) {
    return (
      <div className={`space-y-6 animate-pulse ${className}`}>
        <div className="h-10 bg-muted/20 w-1/3 rounded" />
        <div className="h-4 bg-muted/10 w-full rounded" />
        <div className="h-4 bg-muted/10 w-full rounded" />
        <div className="h-4 bg-muted/10 w-3/4 rounded" />
      </div>
    );
  }

  if (!htmlContent) return null;

  return (
    <div
      className={`prose prose-lg max-w-none 
      prose-headings:text-[#2D264B] prose-headings:font-black 
      prose-p:text-(--text-d3) prose-p:leading-relaxed 
      prose-li:text-(--text-d3) prose-strong:text-(--text-d1) 
      ${className}`}
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(htmlContent),
      }}
    />
  );
}
