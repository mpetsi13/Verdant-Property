import Hero from "@/components/home/Hero";
import PopularSearches from "@/components/home/PopularSearches";
import HomeFloor from "@/components/home/HomeFloor";

export default function Home() {
  return (
    <>
      <Hero />
      
      <PopularSearches />

      <section
        id="about"
        className="bg-transparent px-6 py-20 lg:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 h-px w-16 bg-[#9C8466]" />
          <h2 className="font-serif text-3xl text-[#0f1115]">
            About Verdant Property
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#0f1115]/80 font-light">
            Verdant Property specialises in the acquisition and presentation of
            premium residential real estate across the United Kingdom. Our approach
            is defined by editorial restraint, meticulous curation, and an
            unwavering commitment to representing exceptional homes with the
            sophistication they merit.
          </p>
        </div>
      </section>

      <HomeFloor />
    </>
  );
}
