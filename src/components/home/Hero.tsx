import Image from "next/image";
import SearchHub from "@/components/home/SearchHub";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh]">
      <Image
        src={HERO_IMAGE}
        alt="Luxury residence exterior"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-end px-6 pb-16 lg:px-8 lg:pb-24">
        <div className="max-w-2xl border border-white/10 bg-slate-950/30 p-8 backdrop-blur-md">
          <h1 className="font-serif text-4xl leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl">
            Find Your Next Beautiful Home.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">
            We help you find, buy, or rent the best houses in the United
            Kingdom. Simple, clean, and made for you.
          </p>
        </div>
        <div className="mt-10 flex w-full justify-center lg:mt-12">
          <SearchHub />
        </div>
      </div>
    </section>
  );
}
