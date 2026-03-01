"use client";

import React from "react";
import { UserProfileHero } from "@/features/profile/components/UserProfileHero";
import { UserBiography } from "@/features/profile/components/UserBiography";
import { MyCoursesGrid } from "@/features/profile/components/MyCoursesGrid";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* User Hero Section */}
      <UserProfileHero />

      {/* User Bio Section */}
      <UserBiography />

      {/* My Courses Grid */}
      <MyCoursesGrid />
    </main>
  );
}
