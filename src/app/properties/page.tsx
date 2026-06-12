import { Suspense } from "react";
import PropertyDirectory from "@/components/directory/PropertyDirectory";

export const metadata = {
  title: "Property Portfolio | Verdant Property",
  description:
    "Browse our curated portfolio of exceptional homes across London and the Home Counties.",
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F2EE] pt-32 text-center text-[10px] text-[#0f1115]/50 uppercase tracking-widest font-semibold">
          Loading Curated Portfolio...
        </div>
      }
    >
      <PropertyDirectory />
    </Suspense>
  );
}
