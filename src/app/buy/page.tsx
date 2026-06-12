import type { Metadata } from "next";
import SearchHero from "@/components/search/SearchHero";
import HomeFloor from "@/components/home/HomeFloor";

export const metadata: Metadata = {
  title: "UK Property For Sale | Verdant Property",
  description:
    "Search thousands of homes for sale across the UK. Find your perfect property with Verdant — clear, simple, and made for you.",
};

export default function BuyPage() {
  return (
    <>
      <SearchHero mode="buy" />
      <HomeFloor mode="buy" />
    </>
  );
}
