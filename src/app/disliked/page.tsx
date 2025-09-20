"use client";

import { useOutfits } from "../context/OutfitContext";

export default function DislikedPage() {
  const { disliked, removeFromDisliked } = useOutfits();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Disliked Outfits</h2>
      {disliked.length === 0 ? (
        <p>No disliked outfits yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {disliked.map((item) => (
            <div key={item.id} className="bg-white p-3 rounded shadow">
              <img src={item.img} alt={item.name} className="h-48 w-full object-cover rounded" />
              <div className="flex justify-between mt-2">
                <span>{item.name}</span>
                <button
                  onClick={() => removeFromDisliked(item.id)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
