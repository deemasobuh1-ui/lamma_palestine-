import { useState } from "react";
import workshops from "../data/workshops.js";
import FilterBar from "../components/FilterBar.jsx";
import WorkshopGrid from "../components/WorkshopGrid.jsx";

function WorkshopsContainer() {

  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  function handleCityChange(city) {
    setSelectedCity(city);
  }

  function handleTypeChange(type) {
    setSelectedType(type);
  }

  function handleReset() {
    setSelectedCity("all");
    setSelectedType("all");
  }

  const filteredWorkshops = workshops.filter((workshop) =>
    (selectedCity === "all" || workshop.city === selectedCity) &&
    (selectedType === "all" || workshop.type === selectedType)
  );

  return (
    <div dir="rtl">

      <h1 className="text-center text-3xl font-bold text-[#702D3D] p-5">
        جميع الورشات
      </h1>

      <FilterBar
        selectedCity={selectedCity}
        selectedType={selectedType}
        onCityChange={handleCityChange}
        onTypeChange={handleTypeChange}
        onReset={handleReset}
      />

      <p className="text-center p-2">
        عدد الورشات: {filteredWorkshops.length}
      </p>

      {filteredWorkshops.length === 0 ? (
        <p className="text-center p-5 text-[#702D3D]">
          لا توجد ورشات مطابقة لاختياراتك
        </p>
      ) : (
        <WorkshopGrid workshops={filteredWorkshops} />
      )}

    </div>
  );
}

export default WorkshopsContainer;