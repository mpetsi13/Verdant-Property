export type LanguageCode = "EN" | "FR" | "DE";
export type SearchMode = "buy" | "rent";

interface SearchCopy {
  headline: Record<SearchMode, string>;
  placeholder: string;
  searchButton: string;
}

export const SEARCH_HERO_COPY: Record<LanguageCode, SearchCopy> = {
  EN: {
    headline: {
      buy: "UK Property For Sale",
      rent: "UK Property To Rent",
    },
    placeholder: "Enter postcode, city, town or station...",
    searchButton: "Search",
  },
  FR: {
    headline: {
      buy: "Immobilier au Royaume-Uni à Vendre",
      rent: "Immobilier au Royaume-Uni à Louer",
    },
    placeholder: "Saisissez un code postal, une ville...",
    searchButton: "RECHERCHER",
  },
  DE: {
    headline: {
      buy: "Immobilien in Großbritannien zum Verkauf",
      rent: "Immobilien in Großbritannien zur Miete",
    },
    placeholder: "Postleitzahl, Stadt eingeben...",
    searchButton: "SUCHEN",
  },
};

export const SEARCH_HUB_COPY: Record<
  LanguageCode,
  { placeholder: string; searchButton: string }
> = {
  EN: {
    placeholder: "Enter postcode or location...",
    searchButton: "Search",
  },
  FR: {
    placeholder: "Saisissez un code postal, une ville...",
    searchButton: "RECHERCHER",
  },
  DE: {
    placeholder: "Postleitzahl, Stadt eingeben...",
    searchButton: "SUCHEN",
  },
};
