"use client";

import React from "react";
import { CMSContent } from "@/features/static-content/components/CMSContent";

export function TermsContent() {
  return (
    <div className="w-full">
      <CMSContent field="terms_and_conditions" />
    </div>
  );
}
