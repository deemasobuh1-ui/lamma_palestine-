import { useState } from "react";
import workshops from "../data/workshops.js";

function useWorkshopFilter(initialCity, initialType) {

  const [selectedCity, setSelectedCity] = useState(initialCity);

  const [selectedType, setSelectedType] = useState(initialType);
  const filteredWorkshops = workshops.filter((workshop) =>
    (selectedCity === "all" || workshop.city === selectedCity) &&(selectedType === "all" || workshop.type === selectedType)
  );
  function handleReset() {
    setSelectedCity(initialCity);
    setSelectedType(initialType);
  }
  return {
    selectedCity,
    setSelectedCity,
    selectedType,
    setSelectedType,
    filteredWorkshops,
    handleReset
  };
}

export default useWorkshopFilter;