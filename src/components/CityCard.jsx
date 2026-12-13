function CityCard({ city, isSelected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(city)}
      className={`w-[160px] p-2 rounded-t-full rounded-b-lg ${
        isSelected
          ? "bg-[#702D3D] text-white"
          : "bg-[#E6D4BD] text-[#49372F]"
      }`}
    >

      <img
        src={city.image}
        alt={city.name}
        className="w-full h-40 object-cover rounded-t-full"
      />

      <h2 className="text-center font-bold p-3">
        {city.name}
      </h2>

    </button>
  );
}

export default CityCard;