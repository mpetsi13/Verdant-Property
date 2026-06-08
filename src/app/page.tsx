import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import PropertyGrid from "@/components/home/PropertyGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={
          <section className="bg-[#fdfdfc] px-6 py-28 lg:px-8 lg:py-36">
            <div className="mx-auto max-w-7xl">
              <p className="text-slate-600">Loading properties...</p>
            </div>
          </section>
        }
      >
        <PropertyGrid />
      </Suspense>

      <section
        id="about"
        className="bg-[#fdfdfc] px-6 py-20 lg:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 h-px w-16 bg-gold" />
          <h2 className="font-serif text-3xl text-slate-900">
            About Verdant Property
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            Verdant Property specialises in the acquisition and presentation of
            premium residential real estate across the United Kingdom. Our approach
            is defined by editorial restraint, meticulous curation, and an
            unwavering commitment to representing exceptional homes with the
            sophistication they merit.
          </p>
        </div>
      </section>
    </>
  );
}
