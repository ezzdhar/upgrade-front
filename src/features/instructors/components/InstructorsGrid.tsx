"use client";

import React, { useState } from "react";
import { InstructorCard } from "@/features/landing/components/InstructorCard";
import { Pagination } from "@/components/ui/pagination";
import { useInstructors } from "../hooks/useInstructors";
import { useInstructorFilters } from "../hooks/useInstructorFilters";

export function InstructorsGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const { getParam } = useInstructorFilters();

  const { data, isLoading } = useInstructors({
    page: currentPage,
    per_page: itemsPerPage,
    // search: getParam("search") || undefined,
    // sort: getParam("sort") || undefined,
  });

  const instructors = data?.instructors || [];
  const totalPages = data?.paginate?.last_page || 1;

  if (isLoading) {
    return (
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[...Array(8)].map((_, idx) => (
          <div
            key={idx}
            className="h-[420px] rounded-2xl bg-gray-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {instructors.map((instructor) => (
          <InstructorCard
            key={instructor.id}
            id={instructor.id}
            name={instructor.name}
            title={instructor.title}
            image={instructor.image}
            rating={instructor.ratings || 0}
            students={instructor.enrollments_count || 0}
            courses={instructor.courses_count || 0}
          />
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
