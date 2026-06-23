import Hero from "@/components/home/Hero";
import PopularSearches from "@/components/home/PopularSearches";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import HomeFloor from "@/components/home/HomeFloor";
import AboutSection from "@/components/home/AboutSection";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <PopularSearches />
      <AboutSection />
      <HomeFloor />
    </>
  );
}
