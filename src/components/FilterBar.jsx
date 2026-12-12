import cities from "../data/cities.js";
import categories from "../data/categories.js";

function FilterBar({ selectedCity,selectedType,onCityChange,onTypeChange, onReset}) {
  return (
    <div className="bg-white rounded-lg p-5 m-5" dir="rtl">

      <div className="flex flex-wrap justify-center gap-5">

        <div>
          <label>المدينة: </label>

          <select
            value={selectedCity}
            onChange={(event) => onCityChange(event.target.value)}
            className="border rounded-lg p-2"
          >
            <option value="all">جميع المدن</option>

            {cities.map((city) => (
              <option key={city.id} value={city.name}>
                {city.name}
              </option>
            ))}

          </select>
        </div>

        <div>
          <label>نوع الحرفة: </label>

          <select
            value={selectedType}
            onChange={(event) => onTypeChange(event.target.value)}
            className="border rounded-lg p-2"
          >
            <option value="all">جميع الأنواع</option>

            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}

          </select>
        </div>

        <button
          onClick={onReset}
          className="bg-[#702D3D] text-white rounded-lg p-2"
        >
          إعادة تعيين
        </button>

      </div>

    </div>
  );
}

export default FilterBar;