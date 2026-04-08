"use client";

import React from "react";
import Image from "next/image";
import { useStaticContent } from "@/features/static-content/hooks/useContent";
import DOMPurify from "isomorphic-dompurify";

export function PrivacyContent() {
  const { data: content, isLoading } = useStaticContent(["privacy_policy"]);

  const privacyHtml = content?.privacy_policy || "";

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-white animate-pulse">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-6 max-w-4xl">
            <div className="h-10 bg-muted/20 w-1/3 rounded" />
            <div className="h-4 bg-muted/10 w-full rounded" />
            <div className="h-4 bg-muted/10 w-full rounded" />
            <div className="h-4 bg-muted/10 w-3/4 rounded" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Main Text Content (70%) */}
          <div className="flex-1 max-w-4xl">
            {/* CMS Content */}
            <div 
              className="prose prose-lg max-w-none prose-headings:text-[#2D264B] prose-headings:font-black prose-p:text-(--text-d3) prose-p:leading-relaxed prose-li:text-(--text-d3) prose-strong:text-(--text-d1)"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(privacyHtml) }}
            />
          </div>

          {/* Illustration Section */}
          <div className="w-full lg:w-[400px] shrink-0 sticky top-24">
            <div className="relative aspect-square w-full">
              <Image
                src="/images/policy.svg"
                alt="Policy Illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
