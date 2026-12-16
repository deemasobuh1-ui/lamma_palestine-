import { useState } from "react";

function WorkshopCard({ workshop, onViewDetails, onFavoriteChange }) {
  let [isFavorite, setIsFavorite] = useState(workshop.isFavorite);
  let [isUpdatingFavorite, setIsUpdatingFavorite] = useState(false);

  async function handleFavoriteToggle() {
    if (isUpdatingFavorite) return;

    setIsUpdatingFavorite(true);
    try {
      let response = await fetch(`https://6b0e67039c7de9cee4062b80.mockapi.io/workshops/${workshop.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFavorite: !isFavorite }),
      });

      if (!response.ok) return;

      let updatedWorkshop = await response.json();
      setIsFavorite(updatedWorkshop.isFavorite);
      onFavoriteChange?.(updatedWorkshop);
    } catch {
      return;
    } finally {
      setIsUpdatingFavorite(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow">
      <div className="relative">
        <img src={workshop.image} alt={workshop.title} className="w-full h-48 object-cover" />
        <span className="absolute top-3 right-3 bg-[#702D3D] text-white text-xs px-3 py-1 rounded-full">
          {workshop.category}
        </span>
        <button
          className="absolute top-3 left-3 bg-white w-8 h-8 rounded-full text-[#702D3D] text-lg"
          onClick={handleFavoriteToggle} disabled={isUpdatingFavorite}>
          {isFavorite ? "♥️" : "♡"}
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">{workshop.title}</h3>
          <span className="text-sm">★ {workshop.rating}</span>
        </div>

        <p className="text-sm mt-2">المكان: {workshop.city}</p>
        <p className="text-sm">الموعد: {workshop.date}</p>
        <p className="text-sm">المدة: {workshop.hours} ساعات</p>

        <div className="flex justify-between items-center border-t border-[#D9C6AA] mt-4 pt-3">
          <span className="text-sm">المقاعد المتبقية: {workshop.seats}</span>
          <span className="font-bold text-[#702D3D]">{workshop.price} ₪</span>
        </div>

        <button
          className="main-btn w-full mt-4"
          onClick={() => onViewDetails(workshop)}>
          عرض التفاصيل
        </button>
      </div>
    </div>
  );
}
export default WorkshopCard;