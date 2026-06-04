import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CoursesOffered } from "@/components/sections/CoursesOffered";
import { SubjectTuitions } from "@/components/sections/SubjectTuitions";
import { TeachingApproach } from "@/components/sections/TeachingApproach";
import { WeeklyTestsSection } from "@/components/sections/WeeklyTestsSection";
import { DailyAssignmentsSection } from "@/components/sections/DailyAssignmentsSection";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <CoursesOffered />
        <SubjectTuitions />
        <TeachingApproach />
        <WeeklyTestsSection />
        <DailyAssignmentsSection />
        <StatisticsSection />
        <TestimonialsSection />
        <LocationsSection />
        <EnquiryForm />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
