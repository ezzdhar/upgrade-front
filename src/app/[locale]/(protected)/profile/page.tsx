"use client";

import { UserProfileHero } from "@/features/profile/components/UserProfileHero";
import { MyCoursesGrid } from "@/features/profile/components/MyCoursesGrid";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* User Hero Section */}
      <UserProfileHero />

      {/* My Courses Grid */}
      <MyCoursesGrid />
    </main>
  );
}
