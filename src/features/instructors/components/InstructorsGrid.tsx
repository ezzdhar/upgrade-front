"use client";

import React, { useState } from "react";
import { InstructorCard } from "@/features/landing/components/InstructorCard";
import { Pagination } from "@/components/ui/pagination";
import { useTranslation } from "@/core/i18n/hooks";

export function InstructorsGrid() {
  const { t } = useTranslation("home");
  const [currentPage, setCurrentPage] = useState(1);

  interface InstructorData {
    id: number;
    name: string;
    role: string;
    specialty: string;
    rating: string;
    students: string;
    courses: string;
  }

  const allInstructors = t("instructors.data", {
    returnObjects: true,
  }) as InstructorData[];

  // Mocking more data for pagination demonstration
  const instructors = [
    ...allInstructors,
    ...allInstructors,
    ...allInstructors,
  ].map((ins, idx) => ({
    ...ins,
    id: idx + 1,
  }));

  const itemsPerPage = 8;
  const totalPages = Math.ceil(instructors.length / itemsPerPage);

  const currentItems = instructors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="flex-1 space-y-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {currentItems.map((instructor) => (
          <InstructorCard key={instructor.id} {...instructor} />
        ))}
      </div>

      <div className="pt-8">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
