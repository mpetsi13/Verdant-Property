"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface ShortlistContextValue {
  shortlist: Set<string>;
  count: number;
  isShortlisted: (id: string) => boolean;
  toggleShortlist: (id: string) => void;
  recentlyViewed: string[];
  addToRecentlyViewed: (id: string) => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [shortlist, setShortlist] = useState<Set<string>>(new Set());
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  const toggleShortlist = useCallback((id: string) => {
    setShortlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isShortlisted = useCallback(
    (id: string) => shortlist.has(id),
    [shortlist]
  );

  const addToRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((itemId) => itemId !== id);
      return [id, ...filtered].slice(0, 10);
    });
  }, []);

  const value = useMemo(
    () => ({
      shortlist,
      count: shortlist.size,
      isShortlisted,
      toggleShortlist,
      recentlyViewed,
      addToRecentlyViewed,
    }),
    [shortlist, isShortlisted, toggleShortlist, recentlyViewed, addToRecentlyViewed]
  );

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error("useShortlist must be used within ShortlistProvider");
  }
  return context;
}
