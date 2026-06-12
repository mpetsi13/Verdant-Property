import Image from "next/image";
import Link from "next/link";
import { formatPrice, formatSqft } from "@/lib/format";
import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  columns?: 2 | 3 | 4;
}

const imageSizes: Record<2 | 3 | 4, string> = {
  2: "(max-width: 768px) 100vw, 50vw",
  3: "(max-width: 768px) 100vw, 33vw",
  4: "(max-width: 768px) 50vw, 25vw",
};

export default function PropertyCard({
  property,
  columns = 3,
}: PropertyCardProps) {
  return (
    <article className="group">
      <Link href="#contact" className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            sizes={imageSizes[columns]}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
        <div className="pt-5">
          <p className="text-xs uppercase tracking-[0.15em] text-slate-600">
            {formatPrice(property.price)}
          </p>
          <h3 className="mt-2 font-serif text-lg text-slate-900 lg:text-xl">
            {property.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {property.beds} beds &bull; {property.baths} baths &bull;{" "}
            {formatSqft(property.saft)}
          </p>
        </div>
      </Link>
    </article>
  );
}
