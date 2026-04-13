"use client";

import React, { useState, useEffect } from "react";
import { TermsHero } from "@/features/legal/components/TermsHero";
import { TermsSidebar } from "@/features/legal/components/TermsSidebar";
import { TermsContent } from "@/features/legal/components/TermsContent";

export default function TermsPage() {
  const [activeId, setActiveId] = useState("introduction");

  useEffect(() => {
    const sections = [
      "introduction",
      "useOfPlatform",
      "courseEnrollment",
      "paymentsRefunds",
      "certificates",
      "intellectualProperty",
      "userConduct",
      "privacy",
      "limitationLiability",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveId(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <TermsHero />

      {/* Main Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Sidebar (30%) */}
            <aside className="hidden not-last:w-full lg:w-[350px] shrink-0">
              <TermsSidebar activeId={activeId} />
            </aside>

            {/* Content (70%) */}
            <div className="flex-1">
              <TermsContent />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
