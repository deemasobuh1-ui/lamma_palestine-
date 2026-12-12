function WorkshopCard({ workshop }) {
  return (
    <div className="bg-white rounded-lg p-5 w-[280px] shadow-md" dir="rtl">

      <img
        src={workshop.image}
        alt={workshop.name}
        className="w-full h-48 object-cover rounded-lg"
      />

      <p className="text-[#78805B] text-sm font-bold mt-2">
        {workshop.type}
      </p>

      <h2 className="text-xl font-bold text-[#702D3D] mt-2">
        {workshop.name}
      </h2>

      <p className="mt-2">
        📍 {workshop.city}
      </p>

      <p className="mt-2">
        📅 {workshop.date}
      </p>

      <p className="mt-2">
        🕒 {workshop.duration}
      </p>

      <button className="bg-[#702D3D] text-white w-full rounded-lg p-3 mt-4">
        عرض التفاصيل
      </button>

    </div>
  );
}

export default WorkshopCard;