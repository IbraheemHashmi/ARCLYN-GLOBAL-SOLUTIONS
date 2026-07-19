import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      {/* We can add Trust stats and CTA sections here later if requested */}
    </>
  );
}
