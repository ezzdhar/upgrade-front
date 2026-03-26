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
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white border border-(--border) rounded-3xl p-8 md:p-12 shadow-sm">
          {/* Biography */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-(--text-d1) mb-6">
              {t("profile.bio")}
            </h2>
            <div className="space-y-4 text-base md:text-lg text-(--text-d3) leading-relaxed">
              <p>
                Do you want to learn the fundamentals of AI agents to boost your
                career?
              </p>
              <p>
                Ready to master AI agents—and position yourself at the forefront
                of the next big shift in the digital world?
              </p>
              <p>Here&apos;s what you will accomplish by taking this course:</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  Understand the business value of AI agents and agentic AI.
                </li>
                <li>
                  Build powerful AI agent systems that achieve your business
                  goals.
                </li>
                <li>
                  Lead the adoption of this transformative AI technology in your
                  company.
                </li>
              </ol>
              <p>
                Today, AI agents are the most exciting trend in the business
                world. The notion of virtual employees...
              </p>
            </div>
          </div>

          <hr className="border-(--border) mb-12" />

          {/* Expertise & Education Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
            {/* Expertise */}
            <div>
              <h2 className="text-xl md:text-2xl font-black text-(--text-d1) mb-8">
                {t("profile.expertise")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {expertise.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F9F7FF] border border-(--border) shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-(--primary)" />
                    </div>
                    <span className="text-base font-medium text-(--text-d2)">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xl md:text-2xl font-black text-(--text-d1) mb-8">
                {t("profile.education")}
              </h2>
              <div className="space-y-8">
                {education.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F9F7FF] border border-(--border) shrink-0 translate-y-1">
                      <GraduationCap className="w-5 h-5 text-(--primary)" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-base font-bold text-(--text-d1) leading-tight mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm font-medium text-(--text-d3)">
                        {item.institution} —{" "}
                        <span className="italic">{item.date}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
