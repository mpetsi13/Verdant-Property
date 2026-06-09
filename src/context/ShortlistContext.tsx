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
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [shortlist, setShortlist] = useState<Set<string>>(new Set());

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

  const value = useMemo(
    () => ({
      shortlist,
      count: shortlist.size,
      isShortlisted,
      toggleShortlist,
    }),
    [shortlist, isShortlisted, toggleShortlist]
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
