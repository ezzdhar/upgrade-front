"use client";

import React from "react";
import Image from "next/image";

import { CMSContent } from "@/features/static-content/components/CMSContent";

export function PrivacyContent() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Main Text Content (70%) */}
          <div className="flex-1 max-w-4xl">
            <CMSContent field="privacy_policy" />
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
