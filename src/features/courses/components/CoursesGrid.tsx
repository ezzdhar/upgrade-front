"use client";

import React from "react";
import { CourseCard } from "@/features/landing/components/CourseCard";

const MOCK_COURSES = [
  {
    id: 1,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "https://i.pravatar.cc/150?u=nasser",
    studentsCount: "500",
    rating: "5.0",
  },
  {
    id: 2,
    title: "Architectural Design Principles",
    description:
      "Master the art of space planning, aesthetics, and functional design.",
    thumbnail:
      "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Ahmed Ali",
    instructorAvatar: "https://i.pravatar.cc/150?u=ahmed",
    studentsCount: "320",
    rating: "4.8",
  },
  {
    id: 3,
    title: "Electrical Power Systems",
    description:
      "Understand power generation, distribution, and smart grid technologies.",
    thumbnail:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Sara Hassan",
    instructorAvatar: "https://i.pravatar.cc/150?u=sara",
    studentsCount: "440",
    rating: "4.9",
  },
  {
    id: 4,
    title: "Mechanical Systems & Dynamics",
    description:
      "Deep dive into thermodynamics, mechanics, and machine design.",
    thumbnail:
      "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Khaled Waleed",
    instructorAvatar: "https://i.pravatar.cc/150?u=khaled",
    studentsCount: "150",
    rating: "4.7",
  },
  {
    id: 5,
    title: "Digital Communications",
    description:
      "Explore signal processing, wireless networks, and networking protocols.",
    thumbnail:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Laila Ibrahim",
    instructorAvatar: "https://i.pravatar.cc/150?u=laila",
    studentsCount: "430",
    rating: "4.9",
  },
  {
    id: 6,
    title: "Mechatronics & Robotics",
    description:
      "Combine electronics and mechanics for advanced robotic systems.",
    thumbnail:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1470",
    instructorName: "Omar Tarek",
    instructorAvatar: "https://i.pravatar.cc/150?u=omar",
    studentsCount: "870",
    rating: "5.0",
  },
];

export function CoursesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_COURSES.map((course) => (
        <CourseCard
          key={course.id}
          title={course.title}
          description={course.description}
          thumbnail={course.thumbnail}
          instructorName={course.instructorName}
          instructorAvatar={course.instructorAvatar}
          studentsCount={course.studentsCount}
          rating={course.rating}
        />
      ))}
    </div>
  );
}
