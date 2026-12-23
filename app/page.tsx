import type { Metadata } from "next";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { CinematicHero } from "@/components/home/CinematicHero";
import { IntroStatement } from "@/components/home/IntroStatement";
import { Awards } from "@/components/home/Awards";
import { DepartmentShowcase } from "@/components/home/DepartmentShowcase";
import { MotherAndChild } from "@/components/home/MotherAndChild";
import { NicuSpotlight } from "@/components/home/NicuSpotlight";
import { FeaturedSpecialists } from "@/components/home/FeaturedSpecialists";
import { Infrastructure } from "@/components/home/Infrastructure";
import { WhyChoose } from "@/components/home/WhyChoose";
import { CareAroundTheClock } from "@/components/home/CareAroundTheClock";
import { Testimonials } from "@/components/home/Testimonials";
import { GalleryFilmstrip } from "@/components/home/GalleryFilmstrip";
import { AppointmentSection } from "@/components/home/AppointmentSection";
import { LocationBlock } from "@/components/shared/LocationBlock";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Skyline Healthcare | Maternity & Children’s Hospital in Kolathur, Chennai",
  },
  description: `${site.description} Obstetrics, paediatrics, neonatology, surgery and more.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <IntroAnimation />
      <CinematicHero />
      <IntroStatement />
      <Awards />
      <DepartmentShowcase />
      <MotherAndChild />
      <NicuSpotlight />
      <FeaturedSpecialists />
      <Infrastructure />
      <WhyChoose />
      <CareAroundTheClock />
      <Testimonials />
      <GalleryFilmstrip />
      <AppointmentSection />
      <LocationBlock />
    </>
  );
}
