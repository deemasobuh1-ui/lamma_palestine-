import { useState } from "react";
import cities from "../data/cities.js";
import categories from "../data/categories.js";
import workshops from "../data/workshops.js";

import CategoryCard from "../components/CategoryCard.jsx";
import WorkshopGrid from "../components/WorkshopGrid.jsx";
import EmptyResults from "../components/EmptyResults.jsx";

function WorkshopsByType() {

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedCity, setSelectedCity] = useState("all");

  function handleCategorySelect(category) {
    setSelectedCategory(category);
    setSelectedCity("all");
  }

  function handleCityChange(event) {
    setSelectedCity(event.target.value);
  }

  const filteredWorkshops = workshops.filter((workshop) =>
    workshop.type === selectedCategory.name &&
    (selectedCity === "all" || workshop.city === selectedCity)
  );

  return (
    <div dir="rtl">

      <h1 className="text-center text-3xl font-bold text-[#702D3D] p-5">
        الورشات حسب النوع
      </h1>

      <p className="text-center">
        اختر نوع الحرفة واكتشف الورشات المتاحة
      </p>

      <div className="flex flex-wrap justify-center gap-5 p-5">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            isSelected={selectedCategory.id === category.id}
            onSelect={handleCategorySelect}
          />
        ))}

      </div>

      <div className="bg-white rounded-lg m-5 p-5 text-center">

        <label>المدينة: </label>

        <select
          value={selectedCity}
          onChange={handleCityChange}
          className="border rounded-lg p-2"
        >

          <option value="all">جميع المدن</option>

          {cities.map((city) => (
            <option key={city.id} value={city.name}>
              {city.name}
            </option>
          ))}

        </select>

        <button
          onClick={() => setSelectedCity("all")}
          className="bg-[#702D3D] text-white rounded-lg p-2 m-2"
        >
          إعادة تعيين
        </button>

      </div>

      <h2 className="text-center text-2xl font-bold text-[#702D3D]">
        ورشات {selectedCategory.name}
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

export default WorkshopsByType;