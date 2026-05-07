import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Programs } from "@/components/site/Programs";
import { WhyKlynqo } from "@/components/site/WhyKlynqo";
import { FutureBanner } from "@/components/site/FutureBanner";
import { LearningExperience } from "@/components/site/LearningExperience";
import { Testimonials } from "@/components/site/Testimonials";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Klynqo — Learning That Lifts | AI, Coding & Robotics for Kids" },
      { name: "description", content: "Empower young minds with AI, coding, robotics and innovation. Premium future-skills programs for students aged 8–18. Book a free demo." },
      { property: "og:title", content: "Klynqo — Learning That Lifts" },
      { property: "og:description", content: "Premium AI, coding and robotics programs for young learners aged 8–18." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Programs />
      <WhyKlynqo />
      <FutureBanner />
      <LearningExperience />
      <Testimonials />
      <CTASection />
    </>
  );
}
