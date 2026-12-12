function CategoryCard({ category, isSelected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(category)}
      className={`bg-white rounded-lg p-2 w-[160px] shadow-md border-2 ${
        isSelected ? "border-[#702D3D]" : "border-transparent"
      }`}
    >
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-32 object-cover rounded-lg"
      />

      <h2 className="text-center font-bold text-[#702D3D] p-2">
        {category.name}
      </h2>

    </button>
  );
}

export default CategoryCard;