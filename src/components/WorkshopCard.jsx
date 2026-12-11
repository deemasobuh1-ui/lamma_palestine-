function WorkshopCard({ workshop }) {
  return (
    <div className="bg-white rounded-lg p-5 w-[280px] shadow-md">
      <img
        src={workshop.image}
        alt={workshop.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4" dir="rtl">

        <p className="text-[#78805B]">
          {workshop.type}
        </p>

        <h2 className="text-xl font-bold text-[#702D3D]">
          {workshop.name}
        </h2>

        <p className="mt-2">
          المدينة: {workshop.city}
        </p>

        <p>
          التاريخ: {workshop.date}
        </p>

        <p>
          المدة: {workshop.duration}
        </p>

        <button className="bg-[#702D3D] text-white w-full p-2 mt-4 rounded-lg">
          عرض التفاصيل
        </button>

      </div>

    </div>
  );
}

export default WorkshopCard;