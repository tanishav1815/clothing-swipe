"use client";

import { createContext, useContext, useState } from "react";

type Outfit = {
  id: string;
  name: string;
  img: string;
};

type OutfitContextType = {
  liked: Outfit[];
  disliked: Outfit[];
  likeItem: (item: Outfit) => void;
  dislikeItem: (item: Outfit) => void;
  removeFromLiked: (id: string) => void;
  removeFromDisliked: (id: string) => void;
};

const OutfitContext = createContext<OutfitContextType | null>(null);

export function OutfitProvider({ children }: { children: React.ReactNode }) {
  const [liked, setLiked] = useState<Outfit[]>([]);
  const [disliked, setDisliked] = useState<Outfit[]>([]);

  const likeItem = (item: Outfit) => {
    setLiked((prev) => [...prev.filter((x) => x.id !== item.id), item]);
    setDisliked((prev) => prev.filter((x) => x.id !== item.id));
  };

  const dislikeItem = (item: Outfit) => {
    setDisliked((prev) => [...prev.filter((x) => x.id !== item.id), item]);
    setLiked((prev) => prev.filter((x) => x.id !== item.id));
  };

  const removeFromLiked = (id: string) => {
    setLiked((prev) => prev.filter((x) => x.id !== id));
  };

  const removeFromDisliked = (id: string) => {
    setDisliked((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <OutfitContext.Provider
      value={{ liked, disliked, likeItem, dislikeItem, removeFromLiked, removeFromDisliked }}
    >
      {children}
    </OutfitContext.Provider>
  );
}

export const useOutfits = () => {
  const ctx = useContext(OutfitContext);
  if (!ctx) throw new Error("useOutfits must be inside OutfitProvider");
  return ctx;
};
