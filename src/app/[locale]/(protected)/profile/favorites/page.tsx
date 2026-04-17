"use client";

import { UserProfileHero } from "@/features/profile/components/UserProfileHero";
import { FavoritesGrid } from "@/features/profile/components/FavoritesGrid";

export default function FavoritesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* User Hero Section */}
      <UserProfileHero />

      {/* Favorites Grid */}
      <FavoritesGrid />
    </main>
  );
}
