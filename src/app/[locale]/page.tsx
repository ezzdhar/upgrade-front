import { HeroSection } from "@/features/landing/HeroSection";
import { RecommendedCourses } from "@/features/landing/components/RecommendedCourses";
import { PopularInstructors } from "@/features/landing/components/PopularInstructors";
import { LearningGrid } from "@/features/landing/components/LearningGrid";
import { BecomeInstructor } from "@/features/landing/components/BecomeInstructor";
import { PartnersSection } from "@/features/landing/components/PartnersSection";
import { MembershipCTA } from "@/features/landing/components/MembershipCTA";
import { InstructorTestimonials } from "@/features/landing/components/InstructorTestimonials";
import { ToolsSection } from "@/features/landing/components/ToolsSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <RecommendedCourses
        sectionName="recommended.title"
        sectionDescription="recommended.subtitle"
        filters={{ is_popular: true }}
      />
      <ToolsSection />
      <PopularInstructors />
      <RecommendedCourses
        sectionName="recommended.title"
        sectionDescription="recommended.subtitle"
        filters={{ is_trending: true }}
      />
      <InstructorTestimonials />
      <LearningGrid />
      <BecomeInstructor />
      <PartnersSection />
      <MembershipCTA />
    </main>
  );
}
