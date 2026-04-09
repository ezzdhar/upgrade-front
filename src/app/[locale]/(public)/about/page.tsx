"use client";

import React from "react";
import { AboutHero } from "@/features/landing/components/AboutHero";
import { AboutCareers } from "@/features/landing/components/AboutCareers";
import { AboutMission } from "@/features/landing/components/AboutMission";
import { useStaticContent } from "@/features/static-content/hooks/useContent";
import DOMPurify from "isomorphic-dompurify";

export default function AboutPage() {
  const { data: content, isLoading } = useStaticContent(["about_us"]);
  const aboutHtml = content?.about_us || "";

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <AboutHero />

      {/* CMS Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="max-w-4xl space-y-6 animate-pulse">
              <div className="h-10 bg-muted/20 w-1/3 rounded" />
              <div className="h-4 bg-muted/10 w-full rounded" />
              <div className="h-4 bg-muted/10 w-full rounded" />
            </div>
          ) : (
            <div
              className="prose prose-lg max-w-none prose-headings:text-[#2D264B] prose-headings:font-black prose-p:text-(--text-d3) prose-p:leading-relaxed prose-li:text-(--text-d3) prose-strong:text-(--text-d1)"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(aboutHtml),
              }}
            />
          )}
        </div>
      </section>

      {/* Static Sections (Optional/Complementary) */}
      <AboutMission />
      <AboutCareers />
    </main>
  );
}
