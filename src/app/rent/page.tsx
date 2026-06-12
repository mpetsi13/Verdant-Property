import type { Metadata } from "next";
import SearchHero from "@/components/search/SearchHero";
import HomeFloor from "@/components/home/HomeFloor";

export const metadata: Metadata = {
  title: "UK Property To Rent | Verdant Property",
  description:
    "Find your perfect rental home across the UK. Browse houses, flats, and more with Verdant — clear, simple, and made for you.",
};

export default function RentPage() {
  return (
    <>
      <SearchHero mode="rent" />
      <HomeFloor mode="rent" />
    </>
  );
}
