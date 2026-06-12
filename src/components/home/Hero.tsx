import AccreditationBadges from "@/components/home/AccreditationBadges";
import SearchHub from "@/components/home/SearchHub";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh]">
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: "url('/images/image_36.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
<<<<<<< HEAD
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-7xl flex-col justify-end gap-10 px-6 pb-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8 lg:pb-0">
        <div className="lg:max-w-xl lg:shrink-0">
          <div className="rounded-xl border border-white/10 bg-black/30 p-8 backdrop-blur-md">
            <h1 className="font-serif text-4xl leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl">
              Find Your Next Beautiful Home.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">
              We help you find, buy, or rent the best houses in the United
              Kingdom. Simple, clean, and made for you.
            </p>
            <AccreditationBadges />
          </div>
        </div>
        <div className="w-full lg:shrink-0 lg:self-center">
=======
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
      <div className="relative mx-auto flex min-h-[90vh] flex-col justify-end px-6 pb-16 gap-10 lg:flex-row lg:items-center lg:justify-between w-full max-w-7xl lg:px-8 lg:pb-24 lg:gap-12">
        <div className="max-w-2xl lg:max-w-xl border border-white/10 bg-slate-950/30 p-8 backdrop-blur-md">
          <h1 className="font-serif text-4xl leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl">
            Find Your Next Beautiful Home.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">
            We help you find, buy, or rent the best houses in the United
            Kingdom. Simple, clean, and made for you.
          </p>
        </div>
        <div className="mt-10 lg:mt-0 w-full lg:max-w-2xl lg:flex-1">
>>>>>>> 063a14cf3a0615c0d4a2ad3f344db7884cf826dc
          <SearchHub />
          <p
            className="mt-5 text-center text-[10px] font-light uppercase tracking-[0.2em]"
            style={{ color: "#FFFFFF" }}
          >
            Verdant Property &mdash; Curated homes across the United Kingdom
          </p>
        </div>
      </div>
    </section>
  );
}
