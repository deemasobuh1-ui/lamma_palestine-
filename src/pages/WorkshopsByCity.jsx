
import cities from "../data/cities.js";
import categories from "../data/categories.js";
import useWorkshopFilter from "../hooks/useWorkshopFilter.js";

import CityCard from "../components/CityCard.jsx";
import WorkshopGrid from "../components/WorkshopGrid.jsx";
import EmptyResults from "../components/EmptyResults.jsx";
function WorkshopsByCity() {
 const {
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  filteredWorkshops
} = useWorkshopFilter(cities[0].name, "all");
function handleCitySelect(city) {
  setSelectedCity(city.name);
  setSelectedType("all");
}

function handleTypeChange(event) {
  setSelectedType(event.target.value);
}

  return (
    <div dir="rtl">

      <h1 className="text-center text-3xl font-bold text-[#702D3D] p-5">
        الورشات حسب المدينة
      </h1>

      <p className="text-center">
        اختر مدينتك واكتشف الحرف الفلسطينية
      </p>

      <div className="flex flex-wrap justify-center gap-5 p-5">

        {cities.map((city) => (
          <CityCard
            key={city.id}
            city={city}
            isSelected={selectedCity.id === city.name}
            onSelect={handleCitySelect}
          />
        ))}

      </div>

      <div className="bg-white rounded-lg m-5 p-5 text-center">

        <label>نوع الحرفة: </label>
        <select
          value={selectedType}
          onChange={handleTypeChange}
          className="border rounded-lg p-2"
        >

          <option value="all">جميع الأنواع</option>

          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}

        </select>

        <button
          onClick={() => setSelectedType("all")}
          className="bg-[#702D3D] text-white rounded-lg p-2 m-2"
        >
          إعادة تعيين
        </button>

      </div>

      <h2 className="text-center text-2xl font-bold text-[#702D3D]">
        ورشات {selectedCity}
      </h2>

      <p className="text-center p-2">
        عدد الورشات: {filteredWorkshops.length}
      </p>

      {filteredWorkshops.length === 0 ? (
        <EmptyResults />
      ) : (
        <WorkshopGrid workshops={filteredWorkshops} />
      )}

    </div>
  );
}

export default WorkshopsByCity;