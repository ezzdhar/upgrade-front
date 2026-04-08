"use client";

import React from "react";
import { useStaticContent } from "@/features/static-content/hooks/useContent";
import DOMPurify from "isomorphic-dompurify";

export function TermsContent() {
  const { data: content, isLoading } = useStaticContent(["terms_and_conditions"]);

  const termsHtml = content?.terms_and_conditions || "";

  if (isLoading) {
    return (
      <div className="w-full space-y-8 animate-pulse">
        <div className="space-y-4">
          <div className="h-8 bg-muted/20 w-1/4 rounded" />
          <div className="h-4 bg-muted/10 w-full rounded" />
          <div className="h-4 bg-muted/10 w-full rounded" />
          <div className="h-4 bg-muted/10 w-2/3 rounded" />
        </div>
        <div className="space-y-4">
          <div className="h-8 bg-muted/20 w-1/3 rounded" />
          <div className="h-4 bg-muted/10 w-full rounded" />
          <div className="h-4 bg-muted/10 w-3/4 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div 
        className="prose prose-lg max-w-none prose-headings:text-[#2D264B] prose-headings:font-black prose-p:text-(--text-d3) prose-p:leading-relaxed prose-li:text-(--text-d3) prose-strong:text-(--text-d1)"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(termsHtml) }}
      />
    </div>
  );
}
