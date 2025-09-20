"use client";

import { motion, useAnimation } from "framer-motion";
import { useOutfits } from "../context/OutfitContext";
import { useState } from "react";

const outfits = [
  { id: "1", name: "Summer Dress", img: "https://placehold.co/600x800?text=Summer+Dress" },
  { id: "2", name: "Winter Jacket", img: "https://placehold.co/600x800?text=Winter+Jacket" },
  { id: "3", name: "Casual Tee", img: "https://placehold.co/600x800?text=Casual+Tee" },
];

export default function HomePage() {
  const { likeItem, dislikeItem } = useOutfits();
  const [cards, setCards] = useState(outfits);

  const handleSwipe = (direction: "left" | "right", outfit: any) => {
    if (direction === "right") {
      likeItem(outfit);
    } else {
      dislikeItem(outfit);
    }
    // remove top card
    setCards((prev) => prev.filter((c) => c.id !== outfit.id));
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4">Swipe Outfits</h2>
      <p className="text-gray-500 text-sm mb-6">Drag → Like | Drag ← Dislike</p>

      <div className="relative w-[300px] h-[420px]">
        {cards.map((outfit, index) => {
          const controls = useAnimation();

          return (
            <motion.div
              key={outfit.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_, info) => {
                if (info.offset.x > 100) {
                  // Swiped right
                  controls.start({ x: 500, opacity: 0, rotate: 20 });
                  handleSwipe("right", outfit);
                } else if (info.offset.x < -100) {
                  // Swiped left
                  controls.start({ x: -500, opacity: 0, rotate: -20 });
                  handleSwipe("left", outfit);
                } else {
                  // Snap back
                  controls.start({ x: 0, y: 0, rotate: 0 });
                }
              }}
              animate={controls}
              initial={{ scale: 1 }}
              whileTap={{ scale: 1.05 }}
              className="absolute w-full h-full bg-white shadow-xl rounded-2xl p-4 flex flex-col items-center cursor-grab"
              style={{ zIndex: cards.length - index }}
            >
              <img
                src={outfit.img}
                alt={outfit.name}
                className="w-full h-72 object-cover rounded-xl"
              />
              <p className="mt-2 font-semibold">{outfit.name}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
