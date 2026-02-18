import HeroSection from "@/components/HeroSection";
import AboutSectionEnhanced from "@/components/AboutSectionEnhanced";
import ImpactPillarsEnhanced from "@/components/ImpactPillarsEnhanced";
import CTASection from "@/components/CTASection";
import StatisticsSectionEnhanced from "@/components/StatisticsSectionEnhanced";
import TestimonialsSectionEnhanced from "@/components/TestimonialsSectionEnhanced";
import TeamSectionEnhanced from "@/components/TeamSectionEnhanced";
import NewsletterSection from "@/components/NewsletterSection";

export default function Home() {
  const heroImage = "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/IuhRcHnLtVPXyepW.png";
  const healthcareImage = "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/OACQiWYNOAPwKuwI.png";
  const fintechImage = "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/YgrMQhYdDvQdwsok.png";
  const agricultureImage = "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/cQSfORPIGaAuUgDa.png";
  const educationImage = "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/BzjDAWSILodwpOUs.png";

  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroImage}
        headline="Solving real problems, not creating digital noise."
        subheadline="To catalyze economic prosperity across Africa by engineering resilient, empathetic, and localized technology that empowers every individual—from the rural farmer to the urban micro-entrepreneur—to thrive in a digital-first world."
        ctaText="Learn More About Our Impact"
        ctaLink="#impact"
      />

      {/* About Section */}
      <AboutSectionEnhanced />

      {/* Impact Pillars */}
      <ImpactPillarsEnhanced
        healthcareImage={healthcareImage}
        fintechImage={fintechImage}
        agricultureImage={agricultureImage}
        educationImage={educationImage}
      />

      {/* CTA Section */}
      <CTASection />

      {/* Statistics Section */}
      <StatisticsSectionEnhanced />

      {/* Testimonials Section */}
      <TestimonialsSectionEnhanced />

      {/* Team Section */}
      <TeamSectionEnhanced />

      {/* Newsletter Section */}
      <NewsletterSection />
    </div>
  );
}
