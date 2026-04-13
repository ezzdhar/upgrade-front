"use client";

import React from "react";
import { CheckCircle2, GraduationCap } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useParams } from "next/navigation";
import { useInstructorDetails } from "../hooks/useInstructors";

export function InstructorBio() {
  const { t } = useTranslation("instructors");
  const { id } = useParams<{ id: string }>();
  const { data: instructor, isLoading } = useInstructorDetails(id);

  const expertise = [
    "User interviews",
    "Persona creation",
    "Usability testing",
    "Journey mapping",
  ];

  const education = [
    {
      title: "Bachelor of Design (B.Des) in Graphic & Interaction Design",
      institution: "Cairo Design Institute",
      date: "2016–2020",
    },
    {
      title: "UX Design Professional Certificate",
      institution: "Google UX Design Program",
      date: "2021",
    },
  ];

  if (isLoading) return null;
  if (!instructor) return null;

  return (
    <section className="py-6 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white border border-(--border) rounded-[32px] p-8 md:p-12 shadow-xl">
          {/* Biography */}
          <div className="">
            <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-8">
              {t("profile.bio")}
            </h2>
            <div className="space-y-4 text-base md:text-lg text-[#666666] leading-relaxed">
              {/* Commented out as not present in backend for this instructor */}
              {/* <p>Biography content goes here...</p> */}
              <p className="italic opacity-60">
                {t("profile.noBio")}
              </p>
            </div>
          </div>

          {/* Commented out Expertise & Education Grid - Not in Backend */}
          {/* 
          <hr className="border-(--border) my-12" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
            ...
          </div> 
          */}
        </div>
      </div>
    </section>
  );
}
