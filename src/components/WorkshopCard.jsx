import { useNavigate } from "react-router-dom";
function WorkshopCard({ workshop }) {
    const navigate = useNavigate();
  return (
    <div className="bg-[#F3E6D5] rounded-xl w-[260px] border border-[#D9C6AA]" dir="rtl">

      <img src={workshop.image} alt={workshop.name}
        className="w-full h-48 object-cover rounded-t-xl"
      />

      <div className="p-4">

        <p className="text-sm text-[#78805B]">
          {workshop.type}
        </p>

        <h2 className="font-bold text-lg text-[#49372F] mt-2">
          {workshop.name}
        </h2>

        <p className="mt-2 text-sm">
          📍 {workshop.city}
        </p>

        <p className="mt-2 text-sm">
          📅 {workshop.date}
        </p>

        <p className="mt-2 text-sm">
          🕒 {workshop.duration}
        </p>

        <button
           onClick={() => navigate("/booking", {
             state: {
             workshop: {
                ...workshop,
                title: workshop.name
               }
           }
       })}
         className="bg-[#702D3D] text-white rounded-full w-full p-2 mt-4"
>
         عرض التفاصيل
        </button>

      </div>
    </div>
  );
}

export default WorkshopCard;