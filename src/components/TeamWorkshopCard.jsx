import { useState } from "react";

function WorkshopCard({ workshop, onViewDetails }) {
  const [isFavorite, setIsFavorite] = useState(true);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow">
      <div className="relative">
        <img src={workshop.image} alt={workshop.title} className="w-full h-48 object-cover" />
        <span className="absolute top-3 right-3 bg-[#702D3D] text-white text-xs px-3 py-1 rounded-full">
          {workshop.category}
        </span>
        <button
          className="absolute top-3 left-3 bg-white w-8 h-8 rounded-full text-[#702D3D] text-lg"
          onClick={() => setIsFavorite(!isFavorite)}>
          {isFavorite ? "ÔÖÑ´©Å" : "ÔÖí"}
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg">{workshop.title}</h3>
          <span className="text-sm">Ôÿà {workshop.rating}</span>
        </div>

        <p className="text-sm mt-2">Ïº┘ä┘à┘âÏº┘å: {workshop.city}</p>
        <p className="text-sm">Ïº┘ä┘à┘êÏ╣Ï»: {workshop.date}</p>
        <p className="text-sm">Ïº┘ä┘àÏ»Ï®: {workshop.hours} Ï│ÏºÏ╣ÏºÏ¬</p>

        <div className="flex justify-between items-center border-t border-[#D9C6AA] mt-4 pt-3">
          <span className="text-sm">Ïº┘ä┘à┘éÏºÏ╣Ï» Ïº┘ä┘àÏ¬Ï¿┘é┘èÏ®: {workshop.seats}</span>
          <span className="font-bold text-[#702D3D]">{workshop.price} Ôé¬</span>
        </div>

        <button
          className="main-btn w-full mt-4"
          onClick={() => onViewDetails(workshop)}>
          Ï╣Ï▒ÏÂ Ïº┘äÏ¬┘üÏºÏÁ┘è┘ä
        </button>
      </div>
    </div>
  );
}
export default WorkshopCard;
